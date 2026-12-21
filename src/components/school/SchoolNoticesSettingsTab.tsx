import React, { useState } from 'react';
import { Plus, Printer, Trash2, Copy, Check, Save, X } from 'lucide-react';
import {
  NoticeAudience,
  NoticeEntryType,
  SCHOOL_CLASSES,
  SchoolNoticeDoc,
  SchoolSettingsDoc,
  getTodayIso,
} from '../../types/schoolTypes';
import { printNoticeCircular } from '../../utils/schoolExports';
import { safeCopyToClipboard } from '../../utils/clipboard';

interface SchoolNoticesTabProps {
  settings: SchoolSettingsDoc;
  notices: SchoolNoticeDoc[];
  onSaveNotice: (n: Omit<SchoolNoticeDoc, 'id' | 'ownerUid' | 'ownerEmail'>, existingId?: string) => Promise<void>;
  onDeleteNotice: (id: string) => Promise<void>;
}

export const SchoolNoticesTab: React.FC<SchoolNoticesTabProps> = ({
  settings,
  notices,
  onSaveNotice,
  onDeleteNotice,
}) => {
  const [filterType, setFilterType] = useState<'All' | NoticeEntryType>('All');
  const [showModal, setShowModal] = useState(false);
  const [copiedId, setCopiedId] = useState<string>('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<SchoolNoticeDoc, 'id' | 'ownerUid' | 'ownerEmail'>>({
    entryType: 'Notice',
    title: '',
    body: '',
    className: 'All Classes',
    audience: 'Parents',
    eventDate: getTodayIso(),
  });

  const filtered = notices
    .filter((n) => filterType === 'All' || n.entryType === filterType)
    .sort((a, b) => b.eventDate.localeCompare(a.eventDate));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    await onSaveNotice(form);
    setShowModal(false);
    setForm({
      entryType: 'Notice',
      title: '',
      body: '',
      className: 'All Classes',
      audience: 'Parents',
      eventDate: getTodayIso(),
    });
  };

  const handleCopyForWhatsApp = async (n: SchoolNoticeDoc) => {
    const text = `*${settings.schoolName}*\n${n.entryType.toUpperCase()} — ${n.title}\nFor: ${n.audience} (${n.className}) | Date: ${n.eventDate}\n\n${n.body}\n\nPrincipal: ${settings.principalName}\nPh: ${settings.phone}`;
    const ok = await safeCopyToClipboard(text);
    if (ok) {
      setCopiedId(n.id);
      setTimeout(() => setCopiedId(''), 2000);
    }
  };

  return (
    <div className="space-y-5">
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Notices, Events &amp; Homework Diary</h2>
          <p className="text-xs text-slate-500">
            Post school circulars, parent-teacher alerts, events, and daily class diary notes.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="bg-slate-100 p-1 rounded-xl inline-flex items-center gap-1">
            {(['All', 'Notice', 'Homework', 'Event'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setFilterType(t)}
                className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                  filterType === t
                    ? 'bg-white text-slate-900 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setShowModal(true)}
            className="min-h-[38px] px-4 py-1.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <Plus className="w-4 h-4 text-amber-300" />
            <span>New Entry</span>
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center text-xs text-slate-500">
          No notices or homework diary entries posted yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((n) => (
            <article
              key={n.id}
              className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="text-[11px] font-medium text-slate-500 tabular-nums">
                  {n.entryType} · {n.audience} · {n.className} · {n.eventDate}
                </div>
                <h3 className="text-sm font-bold text-slate-900">{n.title}</h3>
                <p className="text-xs text-slate-700 leading-relaxed whitespace-pre-line">{n.body}</p>
              </div>
              <div className="flex items-center justify-end gap-1.5 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => handleCopyForWhatsApp(n)}
                  className="min-h-[32px] px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  {copiedId === n.id ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedId === n.id ? 'Copied' : 'Copy Text'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => printNoticeCircular(n, settings)}
                  className="min-h-[32px] px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print</span>
                </button>
                {confirmDeleteId === n.id ? (
                  <button
                    type="button"
                    onClick={async () => {
                      await onDeleteNotice(n.id);
                      setConfirmDeleteId(null);
                    }}
                    className="min-h-[32px] px-2.5 py-1 rounded-lg bg-rose-700 text-white text-[11px] font-bold cursor-pointer"
                  >
                    Confirm
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(n.id)}
                    className="p-1.5 rounded-lg hover:bg-rose-50 text-rose-700 cursor-pointer"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {showModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 flex items-center justify-center p-4"
          onClick={() => setShowModal(false)}
        >
          <form
            onSubmit={handleSubmit}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-lg w-full p-5 space-y-4 border border-slate-200 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Create Notice / Homework / Event</h3>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <label className="space-y-1">
                <span className="font-semibold text-slate-700">Type</span>
                <select
                  value={form.entryType}
                  onChange={(e) => setForm({ ...form, entryType: e.target.value as NoticeEntryType })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                >
                  <option value="Notice">Notice / Circular</option>
                  <option value="Homework">Homework Diary</option>
                  <option value="Event">Event</option>
                </select>
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-700">Audience</span>
                <select
                  value={form.audience}
                  onChange={(e) => setForm({ ...form, audience: e.target.value as NoticeAudience })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                >
                  <option value="All">All</option>
                  <option value="Parents">Parents</option>
                  <option value="Teachers">Teachers</option>
                  <option value="Students">Students</option>
                </select>
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-700">Class</span>
                <select
                  value={form.className}
                  onChange={(e) => setForm({ ...form, className: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                >
                  <option value="All Classes">All Classes</option>
                  {SCHOOL_CLASSES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-700">Date</span>
                <input
                  type="date"
                  value={form.eventDate}
                  onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl font-mono"
                />
              </label>
              <label className="col-span-2 space-y-1">
                <span className="font-semibold text-slate-700">Title *</span>
                <input
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                />
              </label>
              <label className="col-span-2 space-y-1">
                <span className="font-semibold text-slate-700">Details / Message</span>
                <textarea
                  rows={4}
                  value={form.body}
                  onChange={(e) => setForm({ ...form, body: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                />
              </label>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="min-h-[38px] px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="min-h-[38px] px-5 py-2 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-white text-xs font-bold cursor-pointer"
              >
                Publish
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

interface SchoolSettingsTabProps {
  settings: SchoolSettingsDoc;
  onSaveSettings: (s: Omit<SchoolSettingsDoc, 'id' | 'ownerUid' | 'ownerEmail'>) => Promise<void>;
}

export const SchoolSettingsTab: React.FC<SchoolSettingsTabProps> = ({
  settings,
  onSaveSettings,
}) => {
  const [form, setForm] = useState<Omit<SchoolSettingsDoc, 'id' | 'ownerUid' | 'ownerEmail'>>({
    schoolName: settings.schoolName,
    campusAddress: settings.campusAddress,
    phone: settings.phone,
    email: settings.email,
    principalName: settings.principalName,
    academicSession: settings.academicSession,
    feeDueDay: settings.feeDueDay,
    motto: settings.motto,
  });
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSaveSettings(form);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5 max-w-3xl"
    >
      <div className="border-b border-slate-100 pb-3">
        <h2 className="text-lg font-bold text-slate-900">School Profile &amp; Settings</h2>
        <p className="text-xs text-slate-500">
          These details appear automatically on printed fee vouchers, result cards, ID cards, certificates, and circulars.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        <label className="space-y-1 sm:col-span-2">
          <span className="font-semibold text-slate-700">School Name *</span>
          <input
            required
            value={form.schoolName}
            onChange={(e) => setForm({ ...form, schoolName: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 rounded-xl font-bold"
          />
        </label>
        <label className="space-y-1 sm:col-span-2">
          <span className="font-semibold text-slate-700">Campus Address</span>
          <input
            value={form.campusAddress}
            onChange={(e) => setForm({ ...form, campusAddress: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 rounded-xl"
          />
        </label>
        <label className="space-y-1">
          <span className="font-semibold text-slate-700">Principal Name</span>
          <input
            value={form.principalName}
            onChange={(e) => setForm({ ...form, principalName: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 rounded-xl"
          />
        </label>
        <label className="space-y-1">
          <span className="font-semibold text-slate-700">Phone / Helpline</span>
          <input
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 rounded-xl font-mono"
          />
        </label>
        <label className="space-y-1">
          <span className="font-semibold text-slate-700">Official Email</span>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 rounded-xl"
          />
        </label>
        <div className="grid grid-cols-2 gap-2">
          <label className="space-y-1">
            <span className="font-semibold text-slate-700">Session</span>
            <input
              value={form.academicSession}
              onChange={(e) => setForm({ ...form, academicSession: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl font-mono"
            />
          </label>
          <label className="space-y-1">
            <span className="font-semibold text-slate-700">Fee Due Day</span>
            <input
              type="number"
              min={1}
              max={28}
              value={form.feeDueDay}
              onChange={(e) => setForm({ ...form, feeDueDay: Number(e.target.value) })}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl font-mono"
            />
          </label>
        </div>
        <label className="space-y-1 sm:col-span-2">
          <span className="font-semibold text-slate-700">School Motto</span>
          <input
            value={form.motto}
            onChange={(e) => setForm({ ...form, motto: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 rounded-xl"
          />
        </label>
      </div>

      <div className="flex justify-end pt-3 border-t border-slate-100">
        <button
          type="submit"
          disabled={saving}
          className="min-h-[40px] px-5 py-2 rounded-xl bg-emerald-900 hover:bg-emerald-800 disabled:opacity-60 text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
        >
          <Save className="w-4 h-4 text-amber-300" />
          <span>{saving ? 'Saving Settings...' : 'Save School Settings'}</span>
        </button>
      </div>
    </form>
  );
};

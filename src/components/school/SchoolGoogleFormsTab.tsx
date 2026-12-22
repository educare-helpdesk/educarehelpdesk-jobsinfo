import React, { useState } from 'react';
import {
  ExternalLink,
  Copy,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  Link2,
  Plus,
  Trash2,
  MessageCircle,
  Download,
  FileSpreadsheet,
} from 'lucide-react';
import {
  SchoolAdmissionDoc,
  SchoolGoogleFormDoc,
  SchoolSettingsDoc,
} from '../../types/schoolTypes';
import {
  GoogleFormsAuthError,
  ParsedGoogleFormResponse,
  clearCachedFormsAccessToken,
  connectGoogleFormsAccount,
  createAdmissionGoogleForm,
  extractGoogleFormId,
  fetchGoogleFormMetaAndResponses,
  getCachedFormsAccessToken,
} from '../../utils/googleFormsService';
import { isRunningInIframe } from '../../firebase';

interface SchoolGoogleFormsTabProps {
  settings: SchoolSettingsDoc;
  linkedForms: SchoolGoogleFormDoc[];
  admissions: SchoolAdmissionDoc[];
  onSaveLinkedForm: (
    data: Omit<SchoolGoogleFormDoc, 'id' | 'ownerUid' | 'ownerEmail'>,
    existingId?: string
  ) => Promise<void>;
  onDeleteLinkedForm: (id: string) => Promise<void>;
  onImportAdmission: (
    data: Omit<SchoolAdmissionDoc, 'id' | 'ownerEmail'>
  ) => Promise<void>;
}

const OfficialGoogleSignInButton: React.FC<{
  onClick: () => void;
  disabled?: boolean;
  label?: string;
}> = ({ onClick, disabled, label = 'Sign in with Google' }) => (
  <button
    type="button"
    disabled={disabled}
    onClick={onClick}
    className="inline-flex items-center gap-3 px-4 py-2.5 min-h-[44px] rounded-lg bg-white hover:bg-slate-50 active:bg-slate-100 border border-[#747775] text-[#1f1f1f] text-sm font-medium transition-colors shadow-2xs disabled:opacity-60 cursor-pointer whitespace-nowrap"
  >
    <svg className="w-5 h-5 shrink-0" viewBox="0 0 48 48" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
    <span>{label}</span>
  </button>
);

export const SchoolGoogleFormsTab: React.FC<SchoolGoogleFormsTabProps> = ({
  settings,
  linkedForms,
  admissions,
  onSaveLinkedForm,
  onDeleteLinkedForm,
  onImportAdmission,
}) => {
  const [accessToken, setAccessToken] = useState<string | null>(() => getCachedFormsAccessToken());
  const [connecting, setConnecting] = useState(false);
  const [creating, setCreating] = useState(false);
  const [syncingId, setSyncingId] = useState<string | null>(null);
  const [importingId, setImportingId] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const [newFormTitle, setNewFormTitle] = useState(
    `${settings.schoolName} — Admission Form (${settings.academicSession})`
  );
  const [linkInput, setLinkInput] = useState('');

  const [activeResponsesForm, setActiveResponsesForm] = useState<SchoolGoogleFormDoc | null>(null);
  const [liveResponses, setLiveResponses] = useState<ParsedGoogleFormResponse[]>([]);

  const [confirmCreateOpen, setConfirmCreateOpen] = useState(false);
  const [confirmDeleteForm, setConfirmDeleteForm] = useState<SchoolGoogleFormDoc | null>(null);

  const existingResponseIds = new Set(
    admissions.map((a) => a.externalResponseId).filter((id) => Boolean(id))
  );

  const handleConnect = async () => {
    setConnecting(true);
    setStatusMsg(null);
    try {
      const res = await connectGoogleFormsAccount();
      setAccessToken(res.accessToken);
      setStatusMsg({ type: 'ok', text: `Connected Google Forms for ${res.user.email || 'your account'}.` });
    } catch (err) {
      setStatusMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'Google Forms sign-in was cancelled or blocked.',
      });
    } finally {
      setConnecting(false);
    }
  };

  const handleCreateGoogleForm = async () => {
    setConfirmCreateOpen(false);
    if (!accessToken) {
      setStatusMsg({ type: 'err', text: 'Please connect Google Forms first.' });
      return;
    }
    setCreating(true);
    setStatusMsg(null);
    try {
      const created = await createAdmissionGoogleForm(
        accessToken,
        newFormTitle,
        settings.academicSession
      );
      await onSaveLinkedForm({
        formId: created.formId,
        title: created.title,
        responderUri: created.responderUri,
        editUri: created.editUri,
        academicSession: settings.academicSession,
        lastSyncedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
        responseCount: 0,
      });
      setStatusMsg({
        type: 'ok',
        text: 'Official Google Admission Form created with all student, parent, address, document, and declaration sections.',
      });
    } catch (err) {
      if (err instanceof GoogleFormsAuthError) {
        setAccessToken(null);
      }
      setStatusMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'Failed to create Google Form.',
      });
    } finally {
      setCreating(false);
    }
  };

  const handleLinkExisting = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!accessToken) {
      setStatusMsg({ type: 'err', text: 'Please connect Google Forms first.' });
      return;
    }
    const extractedId = extractGoogleFormId(linkInput);
    if (!extractedId) {
      setStatusMsg({ type: 'err', text: 'Please paste a valid Google Form link or Form ID.' });
      return;
    }
    setSyncingId('linking');
    setStatusMsg(null);
    try {
      const res = await fetchGoogleFormMetaAndResponses(
        accessToken,
        extractedId,
        settings.academicSession
      );
      const existing = linkedForms.find((f) => f.formId === res.formId);
      await onSaveLinkedForm(
        {
          formId: res.formId,
          title: res.title,
          responderUri: res.responderUri,
          editUri: res.editUri,
          academicSession: settings.academicSession,
          lastSyncedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
          responseCount: res.responses.length,
        },
        existing?.id
      );
      setLinkInput('');
      setLiveResponses(res.responses);
      setActiveResponsesForm({
        id: existing?.id || res.formId,
        formId: res.formId,
        title: res.title,
        responderUri: res.responderUri,
        editUri: res.editUri,
        academicSession: settings.academicSession,
        lastSyncedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
        responseCount: res.responses.length,
      });
      setStatusMsg({
        type: 'ok',
        text: `Linked "${res.title}" — found ${res.responses.length} response(s).`,
      });
    } catch (err) {
      if (err instanceof GoogleFormsAuthError) {
        setAccessToken(null);
      }
      setStatusMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'Failed to connect existing Google Form.',
      });
    } finally {
      setSyncingId(null);
    }
  };

  const handleSyncResponses = async (formDoc: SchoolGoogleFormDoc) => {
    if (!accessToken) {
      setStatusMsg({ type: 'err', text: 'Please reconnect Google Forms to fetch live responses.' });
      return;
    }
    setSyncingId(formDoc.id);
    setStatusMsg(null);
    try {
      const res = await fetchGoogleFormMetaAndResponses(
        accessToken,
        formDoc.formId,
        settings.academicSession
      );
      await onSaveLinkedForm(
        {
          formId: formDoc.formId,
          title: res.title,
          responderUri: res.responderUri,
          editUri: res.editUri,
          academicSession: formDoc.academicSession,
          lastSyncedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
          responseCount: res.responses.length,
        },
        formDoc.id
      );
      setActiveResponsesForm({ ...formDoc, responseCount: res.responses.length });
      setLiveResponses(res.responses);
      setStatusMsg({
        type: 'ok',
        text: `Synced ${res.responses.length} response(s) from "${res.title}".`,
      });
    } catch (err) {
      if (err instanceof GoogleFormsAuthError) {
        setAccessToken(null);
      }
      setStatusMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'Failed to read responses from Google Forms.',
      });
    } finally {
      setSyncingId(null);
    }
  };

  const handleImportOne = async (resp: ParsedGoogleFormResponse) => {
    setImportingId(resp.responseId);
    setStatusMsg(null);
    try {
      await onImportAdmission(resp.parsed);
      setStatusMsg({
        type: 'ok',
        text: `Imported ${resp.parsed.studentName} into Online Admissions Queue.`,
      });
    } catch (err) {
      setStatusMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'Could not import this response.',
      });
    } finally {
      setImportingId(null);
    }
  };

  const handleCopy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setStatusMsg({ type: 'ok', text: `${label} copied to clipboard.` });
    } catch {
      setStatusMsg({ type: 'err', text: 'Could not copy automatically. Please copy from the link field.' });
    }
  };

  return (
    <div className="space-y-5">
      {statusMsg && (
        <div
          className={`px-4 py-3 rounded-xl border text-xs font-semibold flex items-center gap-2 ${
            statusMsg.type === 'ok'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-rose-50 border-rose-200 text-rose-900'
          }`}
        >
          {statusMsg.type === 'ok' ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          ) : (
            <AlertTriangle className="w-4 h-4 shrink-0" />
          )}
          <span>{statusMsg.text}</span>
        </div>
      )}

      {/* Signed-out / Reconnect Google Forms Gate */}
      {!accessToken ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center shrink-0">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div className="space-y-1 max-w-2xl">
              <h2 className="text-lg font-bold text-slate-900">
                Connect Google Forms
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Sign in with your Google account to automatically create an official Google Admission Form
                for <strong>{settings.schoolName}</strong> matching every section of your paper form, share
                the live link with parents on WhatsApp, and read submitted parent responses right inside
                this portal.
              </p>
            </div>
          </div>
          <div className="pt-1 flex flex-wrap items-center gap-3">
            <OfficialGoogleSignInButton
              onClick={handleConnect}
              disabled={connecting}
              label={connecting ? 'Connecting Google Forms...' : 'Sign in with Google'}
            />
            <span className="text-xs text-slate-500">
              Access is kept in memory only and cleared when you sign out.
            </span>
          </div>
          {(isRunningInIframe() || statusMsg?.type === 'err') && typeof window !== 'undefined' && (
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs text-blue-900">
                If Google Sign-In popup is blocked inside the preview frame, open the portal in a full browser window and connect Google Forms there.
              </p>
              <a
                href={window.location.href}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[36px] inline-flex items-center justify-center gap-1.5 bg-blue-700 hover:bg-blue-800 text-white font-bold px-3.5 py-1.5 rounded-lg text-xs whitespace-nowrap shrink-0"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open in Full Window</span>
              </a>
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Create Official Google Admission Form */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-slate-900">
                Create Official Google Admission Form
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Generates a live Google Form containing all 4 sections from your paper form: Student
                Information, Parent/Guardian Information, Address &amp; Documents Checklist, and Declaration.
              </p>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Google Form Title</label>
              <input
                type="text"
                maxLength={180}
                value={newFormTitle}
                onChange={(e) => setNewFormTitle(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  clearCachedFormsAccessToken();
                  setAccessToken(null);
                  setLiveResponses([]);
                }}
                className="min-h-[38px] px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold cursor-pointer"
              >
                Disconnect
              </button>
              <button
                type="button"
                disabled={creating || !newFormTitle.trim()}
                onClick={() => setConfirmCreateOpen(true)}
                className="min-h-[40px] px-4 py-2 rounded-xl bg-emerald-900 hover:bg-emerald-800 disabled:opacity-60 text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
              >
                <Plus className="w-4 h-4 text-amber-300" />
                <span>{creating ? 'Creating Google Form...' : 'Create Google Admission Form'}</span>
              </button>
            </div>
          </div>

          {/* Link Existing Google Form */}
          <form
            onSubmit={handleLinkExisting}
            className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-slate-900">
                  Link Existing Google Form
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Already have an admission Google Form in your Google Drive? Paste its edit link or Form ID
                  to pull responses into the school portal.
                </p>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Google Form URL or Form ID
                </label>
                <input
                  type="text"
                  value={linkInput}
                  onChange={(e) => setLinkInput(e.target.value)}
                  placeholder="https://docs.google.com/forms/d/.../edit"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={syncingId === 'linking' || !linkInput.trim()}
                className="min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
              >
                <Link2 className="w-4 h-4" />
                <span>{syncingId === 'linking' ? 'Connecting...' : 'Link & Sync Form'}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Linked Google Forms Registry */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Linked Google Forms</h3>
            <p className="text-xs text-slate-500">
              {linkedForms.length} linked form(s) · Share parent link directly via WhatsApp
            </p>
          </div>
        </div>
        {linkedForms.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-500">
            No Google Forms linked yet. Connect Google Forms above and click &ldquo;Create Google Admission Form&rdquo; to generate one in seconds.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {linkedForms.map((f) => {
              const waUrl = `https://wa.me/?text=${encodeURIComponent(
                `Online Admission Open — ${settings.schoolName} (${settings.academicSession})\nApply online using our official Google Form:\n${f.responderUri}\n\nContact: ${settings.phone} | ${settings.campusAddress}`
              )}`;
              return (
                <div
                  key={f.id}
                  className="p-4 sm:px-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="text-sm font-bold text-slate-900 truncate">{f.title}</div>
                    <div className="text-xs text-slate-500 tabular-nums">
                      Session {f.academicSession} · {f.responseCount} response(s) · Last synced:{' '}
                      {f.lastSyncedAt || 'Never'}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleCopy(f.responderUri, 'Shareable Google Form link')}
                      className="min-h-[36px] px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Link</span>
                    </button>
                    <a
                      href={f.responderUri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[36px] px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Open Form</span>
                    </a>
                    <a
                      href={f.editUri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[36px] px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </a>
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[36px] px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      disabled={syncingId === f.id || !accessToken}
                      onClick={() => handleSyncResponses(f)}
                      className="min-h-[36px] px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${syncingId === f.id ? 'animate-spin' : ''}`} />
                      <span>Sync Responses</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteForm(f)}
                      className="min-h-[36px] px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 cursor-pointer"
                      aria-label={`Remove ${f.title}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Live Google Form Responses Viewer */}
      {activeResponsesForm && (
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Live Responses: {activeResponsesForm.title}
              </h3>
              <p className="text-xs text-slate-500 tabular-nums">
                {liveResponses.length} live submission(s) fetched from Google Forms
              </p>
            </div>
          </div>
          {liveResponses.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-500">
              No responses submitted to this Google Form yet. Share the form link with parents and click &ldquo;Sync Responses&rdquo; later.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold">
                    <th className="py-2.5 px-4">Submitted</th>
                    <th className="py-2.5 px-4">Student</th>
                    <th className="py-2.5 px-4">Father</th>
                    <th className="py-2.5 px-4">Class</th>
                    <th className="py-2.5 px-4">Mobile</th>
                    <th className="py-2.5 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {liveResponses.map((r) => {
                    const alreadyImported = existingResponseIds.has(r.responseId);
                    return (
                      <tr key={r.responseId} className="hover:bg-slate-50">
                        <td className="py-2.5 px-4 text-slate-600 tabular-nums whitespace-nowrap">
                          {r.submittedAt.slice(0, 10)}
                        </td>
                        <td className="py-2.5 px-4 font-semibold text-slate-900">
                          {r.parsed.studentName}
                        </td>
                        <td className="py-2.5 px-4 text-slate-700">{r.parsed.fatherName}</td>
                        <td className="py-2.5 px-4 text-slate-700">{r.parsed.classApplied}</td>
                        <td className="py-2.5 px-4 text-slate-700 tabular-nums">
                          {r.parsed.mobileNo}
                        </td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap">
                          {alreadyImported ? (
                            <span className="text-xs font-semibold text-emerald-700">
                              Imported
                            </span>
                          ) : (
                            <button
                              type="button"
                              disabled={importingId === r.responseId}
                              onClick={() => handleImportOne(r)}
                              className="min-h-[34px] px-3 py-1 rounded-lg bg-emerald-900 hover:bg-emerald-800 disabled:opacity-60 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                            >
                              <Download className="w-3.5 h-3.5" />
                              <span>{importingId === r.responseId ? 'Importing...' : 'Import'}</span>
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Confirmation Modal: Create Google Form */}
      {confirmCreateOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <h3 className="text-base font-bold text-slate-900">Create New Google Admission Form?</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              This will create a new Google Form titled <strong>&ldquo;{newFormTitle}&rdquo;</strong> in
              your connected Google account with all student, parent, address, documents, and declaration
              fields from your school admission form.
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmCreateOpen(false)}
                className="min-h-[40px] px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleCreateGoogleForm}
                className="min-h-[40px] px-4 py-2 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-white text-xs font-bold cursor-pointer"
              >
                Confirm &amp; Create
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Modal: Remove Linked Google Form Reference */}
      {confirmDeleteForm && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <h3 className="text-base font-bold text-slate-900">Unlink Google Form?</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Remove <strong>&ldquo;{confirmDeleteForm.title}&rdquo;</strong> from your school portal?
              This only removes the link inside this app and does <strong>not</strong> delete the form
              from your Google Drive.
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmDeleteForm(null)}
                className="min-h-[40px] px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={async () => {
                  const id = confirmDeleteForm.id;
                  setConfirmDeleteForm(null);
                  await onDeleteLinkedForm(id);
                }}
                className="min-h-[40px] px-4 py-2 rounded-xl bg-rose-700 hover:bg-rose-600 text-white text-xs font-bold cursor-pointer"
              >
                Remove Link
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

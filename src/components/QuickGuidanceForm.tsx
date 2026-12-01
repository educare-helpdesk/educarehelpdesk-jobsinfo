import React, { useState } from 'react';
import { ProgramLevel, ServiceInquiry } from '../types';
import { HELPDESK_PHONE, HELPDESK_WHATSAPP } from '../data/aiouData';
import { Send, Phone, MessageCircle, CheckCircle2, AlertCircle, Clock, ShieldCheck } from 'lucide-react';

export const QuickGuidanceForm: React.FC = () => {
  const [formData, setFormData] = useState<ServiceInquiry>({
    studentName: '',
    phone: '',
    programLevel: 'General Inquiry',
    courseCode: '',
    serviceNeeded: 'Assignment Assistance',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: 'success' | 'error';
    message: string;
    whatsappUrl?: string;
  } | null>(null);

  const quickTopics = [
    { label: 'Solved Assignment Help', service: 'Assignment Assistance' as const },
    { label: 'New Admission Form', service: 'Admission Help' as const },
    { label: 'Challan & Fee Query', service: 'Fee Information' as const },
    { label: 'LMS / Workshop Issue', service: 'LMS / CMS Support' as const },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = formData.phone.replace(/[\s-]/g, '');
    if (formData.studentName.trim().length < 2) {
      setStatus({ type: 'error', message: 'Please enter your full name.' });
      return;
    }
    if (!/^(03\d{9}|\+?92\d{10}|\d{10,13})$/.test(cleanPhone)) {
      setStatus({
        type: 'error',
        message: 'Please enter a valid mobile or WhatsApp number (e.g. 03451234567).',
      });
      return;
    }

    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not submit inquiry.');

      setStatus({
        type: 'success',
        message: 'Your inquiry has been registered! Use the button below to continue on WhatsApp.',
        whatsappUrl: data.whatsappUrl,
      });
      setFormData((prev) => ({ ...prev, message: '', courseCode: '' }));
    } catch (err: any) {
      setStatus({
        type: 'error',
        message: err?.message || 'Submission failed. You can reach us directly on 03451291610.',
      });
    } finally {
      setLoading(false);
    }
  };

  const directWa = `https://wa.me/${HELPDESK_WHATSAPP}?text=${encodeURIComponent(
    'Hello Educare Help Desk (03451291610), I need quick academic guidance.'
  )}`;

  return (
    <section
      id="quick-guidance-form"
      aria-label="Student Guidance and Contact Form Widget"
      className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left Informational & Helpline Column */}
        <div className="lg:col-span-5 bg-gradient-to-br from-emerald-950 via-slate-900 to-teal-950 text-white p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <p className="text-xs font-bold text-amber-300">
              Forms &amp; Contact Desk · Direct Response
            </p>
            <h3 className="text-2xl sm:text-3xl font-extrabold font-serif text-white leading-snug">
              Request Personalized Admission &amp; Assignment Help
            </h3>
            <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
              Unsure about your course codes, challan verification, BISE Sargodha datesheet, or LMS workshop schedule? Send your details and our advisor will guide you step-by-step.
            </p>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex items-center gap-3 bg-white/10 p-3.5 rounded-xl border border-white/10">
              <Phone className="w-4 h-4 text-amber-300 shrink-0" />
              <div>
                <span className="block text-[11px] text-emerald-200">Direct Helpline</span>
                <a href={`tel:${HELPDESK_PHONE}`} className="font-mono font-bold text-sm text-white hover:text-amber-300 tabular-nums">
                  {HELPDESK_PHONE}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-white/10 p-3.5 rounded-xl border border-white/10">
              <Clock className="w-4 h-4 text-emerald-300 shrink-0" />
              <div>
                <span className="block text-[11px] text-emerald-200">Support Hours</span>
                <span className="font-semibold text-white">Monday – Saturday · 8:00 AM to 10:00 PM</span>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-white/10 p-3.5 rounded-xl border border-white/10">
              <ShieldCheck className="w-4 h-4 text-sky-300 shrink-0" />
              <div>
                <span className="block text-[11px] text-emerald-200">Coverage</span>
                <span className="font-semibold text-white">AIOU Matric–Ph.D. · BISE Sargodha · PPSC</span>
              </div>
            </div>
          </div>

          <a
            href={directWa}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl inline-flex items-center justify-center gap-2 transition-colors border border-emerald-400/60"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat Directly on WhatsApp</span>
          </a>
        </div>

        {/* Right Form Column */}
        <form onSubmit={handleSubmit} className="lg:col-span-7 p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100">
            <div>
              <h4 className="text-lg font-extrabold text-slate-900 font-serif">
                Quick Student Inquiry Form
              </h4>
              <p className="text-xs text-slate-500">Select a topic or fill out your details below</p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {quickTopics.map((t) => (
                <button
                  key={t.label}
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, serviceNeeded: t.service }))}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                    formData.serviceNeeded === t.service
                      ? 'bg-emerald-800 text-white border-emerald-900'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Student Full Name *</label>
              <input
                type="text"
                required
                value={formData.studentName}
                onChange={(e) => setFormData((p) => ({ ...p, studentName: e.target.value }))}
                placeholder="e.g. Muhammad Aamir"
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-base sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Mobile / WhatsApp Number *</label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData((p) => ({ ...p, phone: e.target.value }))}
                placeholder="03XX-XXXXXXX"
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-base sm:text-sm font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Program Level</label>
              <select
                value={formData.programLevel}
                onChange={(e) => setFormData((p) => ({ ...p, programLevel: e.target.value as ProgramLevel }))}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-base sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              >
                <option value="General Inquiry">General Inquiry</option>
                <option value="Matric">Matric</option>
                <option value="FA / Intermediate">FA / Intermediate</option>
                <option value="BA / AD">BA / AD</option>
                <option value="BS (4-Year)">BS (4-Year)</option>
                <option value="B.Ed">B.Ed</option>
                <option value="Master / PGD">Master / PGD</option>
                <option value="M.Phil / MS">M.Phil / MS</option>
                <option value="Ph.D.">Ph.D.</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Course Code / Roll No (Optional)</label>
              <input
                type="text"
                value={formData.courseCode}
                onChange={(e) => setFormData((p) => ({ ...p, courseCode: e.target.value }))}
                placeholder="e.g. 8601, 1423"
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-base sm:text-sm font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>
          </div>

          <div className="text-xs">
            <label className="block font-bold text-slate-700 mb-1">How Can We Help?</label>
            <textarea
              rows={3}
              value={formData.message}
              onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
              placeholder="Write your question about admission, solved assignments, datesheet, or fees..."
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-base sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full min-h-[46px] bg-emerald-800 hover:bg-emerald-900 disabled:opacity-60 text-white font-extrabold text-sm py-3 px-5 rounded-xl transition-colors inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer"
          >
            <Send className="w-4 h-4 text-amber-300" />
            <span>{loading ? 'Submitting Inquiry...' : 'Submit Guidance Request'}</span>
          </button>

          {status && (
            <div
              className={`p-3.5 rounded-xl text-xs flex items-start gap-2.5 border ${
                status.type === 'success'
                  ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
                  : 'bg-rose-50 text-rose-900 border-rose-200'
              }`}
            >
              {status.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              )}
              <div className="space-y-1.5">
                <p className="font-bold">{status.message}</p>
                {status.whatsappUrl && (
                  <a
                    href={status.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-3 py-1.5 rounded-lg"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Open Pre-Filled WhatsApp Chat</span>
                  </a>
                )}
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  );
};

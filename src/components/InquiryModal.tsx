import React, { useState, useEffect } from 'react';
import { ProgramLevel, ServiceInquiry } from '../types';
import { HELPDESK_PHONE, HELPDESK_WHATSAPP } from '../data/aiouData';
import { X, Send, Phone, MessageCircle, CheckCircle2, AlertCircle, GraduationCap } from 'lucide-react';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialLevel?: ProgramLevel;
  initialCode?: string;
}

export const InquiryModal: React.FC<InquiryModalProps> = ({
  isOpen,
  onClose,
  initialLevel,
  initialCode
}) => {
  const [formData, setFormData] = useState<ServiceInquiry>({
    studentName: '',
    phone: '',
    programLevel: initialLevel || 'General Inquiry',
    courseCode: initialCode || '',
    serviceNeeded: 'Assignment Assistance',
    message: ''
  });

  const [loading, setLoading] = useState<boolean>(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string; whatsappUrl?: string } | null>(null);

  useEffect(() => {
    if (initialLevel) {
      setFormData(prev => ({ ...prev, programLevel: initialLevel }));
    }
    if (initialCode) {
      setFormData(prev => ({ ...prev, courseCode: initialCode }));
    }
  }, [initialLevel, initialCode]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = formData.phone.replace(/[\s-]/g, '');
    if (formData.studentName.trim().length < 2) {
      setStatus({ type: 'error', message: 'Please enter your full name.' });
      return;
    }
    if (!/^(03\d{9}|\+?92\d{10}|\d{10,13})$/.test(cleanPhone)) {
      setStatus({ type: 'error', message: 'Please enter a valid mobile or WhatsApp number (e.g. 03451234567).' });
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
      if (!res.ok) throw new Error(data.error || 'Failed to submit inquiry.');

      setStatus({
        type: 'success',
        message: 'Inquiry received! Click below to continue on WhatsApp Desk.',
        whatsappUrl: data.whatsappUrl
      });
    } catch (err: any) {
      setStatus({ type: 'error', message: err.message || 'Error sending request.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Educare Student Inquiry Form"
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-2.5 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-lg w-full border border-slate-200 shadow-2xl overflow-hidden max-h-[92dvh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-emerald-950 text-white p-3.5 sm:p-4 flex items-center justify-between border-b border-emerald-900 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="h-10 w-10 rounded-full bg-white border border-amber-400 p-0.5 flex items-center justify-center shrink-0 overflow-hidden shadow-xs">
              <img
                src="/assets/aistudio/Educare_Help_Desk_Education_Badge_1852c3bc.png"
                alt="Educare Help Desk Official Badge"
                className="w-full h-full object-contain rounded-full"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold font-serif text-amber-100">Educare Help Desk (03451291610)</h3>
              <p className="text-[10px] sm:text-[11px] text-emerald-200">AIOU Student Support &amp; Solved Assignments Desk</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center text-slate-300 hover:text-white hover:bg-emerald-900 rounded-xl transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Form */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-3.5 text-xs overflow-y-auto flex-1">
          <div>
            <label className="block font-bold text-slate-700 mb-1">Student Full Name *</label>
            <input
              type="text"
              required
              value={formData.studentName}
              onChange={(e) => setFormData(prev => ({ ...prev, studentName: e.target.value }))}
              placeholder="Your Name"
              className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 font-medium text-slate-900 focus:ring-2 focus:ring-emerald-600 focus:outline-none text-base sm:text-sm"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Phone / WhatsApp Number *</label>
            <input
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
              placeholder="e.g. 03451234567"
              className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 font-medium text-slate-900 focus:ring-2 focus:ring-emerald-600 focus:outline-none text-base sm:text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Program Level</label>
              <select
                value={formData.programLevel}
                onChange={(e) => setFormData(prev => ({ ...prev, programLevel: e.target.value as ProgramLevel }))}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 font-medium text-slate-900 focus:ring-2 focus:ring-emerald-600 focus:outline-none text-base sm:text-sm"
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
              <label className="block font-bold text-slate-700 mb-1">Course Code (If any)</label>
              <input
                type="text"
                value={formData.courseCode}
                onChange={(e) => setFormData(prev => ({ ...prev, courseCode: e.target.value }))}
                placeholder="e.g. 8601"
                className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 font-medium text-slate-900 focus:ring-2 focus:ring-emerald-600 focus:outline-none text-base sm:text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Service Needed</label>
            <select
              value={formData.serviceNeeded}
              onChange={(e) => setFormData(prev => ({ ...prev, serviceNeeded: e.target.value as any }))}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 font-medium text-slate-900 focus:ring-2 focus:ring-emerald-600 focus:outline-none text-base sm:text-sm"
            >
              <option value="Assignment Assistance">Assignment Assistance & Solved Papers</option>
              <option value="Admission Help">New Admission Form & Eligibility</option>
              <option value="Fee Information">Fee Structure & Challan</option>
              <option value="Past Papers">Past Papers & Syllabus</option>
              <option value="LMS / CMS Support">LMS Workshop / CMS Portal Help</option>
              <option value="Other">Other Inquiry</option>
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Message Details</label>
            <textarea
              rows={3}
              value={formData.message}
              onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
              placeholder="How can Educare Help Desk assist you today?"
              className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 font-medium text-slate-900 focus:ring-2 focus:ring-emerald-600 focus:outline-none text-base sm:text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full min-h-[48px] bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-3 px-4 rounded-xl transition-all text-sm flex items-center justify-center gap-2 shadow-sm"
          >
            <Send className="w-4 h-4 text-amber-300" />
            <span>Submit & Connect to 03451291610</span>
          </button>

          {status && (
            <div className={`p-3 rounded-xl text-xs flex items-start gap-2 ${
              status.type === 'success' ? 'bg-emerald-50 text-emerald-900 border border-emerald-200' : 'bg-red-50 text-red-900 border border-red-200'
            }`}>
              {status.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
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
                    <span>Open WhatsApp Desk</span>
                  </a>
                )}
              </div>
            </div>
          )}
        </form>

        <div className="bg-slate-50 px-4 sm:px-6 py-3 border-t border-slate-100 text-center text-xs text-slate-500 flex justify-between items-center shrink-0">
          <span>Or call directly:</span>
          <a href={`tel:${HELPDESK_PHONE}`} className="font-extrabold text-emerald-800 hover:underline min-h-[44px] flex items-center">{HELPDESK_PHONE}</a>
        </div>
      </div>
    </div>
  );
};

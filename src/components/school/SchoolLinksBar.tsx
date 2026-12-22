import React, { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  FileText,
  GraduationCap,
  Link2,
  MessageCircle,
} from 'lucide-react';
import { safeCopyToClipboard } from '../../utils/clipboard';
import {
  ADMISSION_FORM_TAB,
  SCHOOL_SYSTEM_TAB,
  buildPortalTabHref,
  buildPortalTabUrl,
} from '../../utils/portalLinks';

interface SchoolLinksBarProps {
  compact?: boolean;
  onNavigateSchool?: () => void;
  onNavigateAdmission?: () => void;
  schoolName?: string;
}

export const SchoolLinksBar: React.FC<SchoolLinksBarProps> = ({
  compact = false,
  onNavigateSchool,
  onNavigateAdmission,
  schoolName = 'Educare Kids Grammar School System Notak',
}) => {
  const [copiedKey, setCopiedKey] = useState<'school' | 'admission' | null>(null);

  const schoolUrl = useMemo(() => buildPortalTabUrl(SCHOOL_SYSTEM_TAB), []);
  const admissionUrl = useMemo(() => buildPortalTabUrl(ADMISSION_FORM_TAB), []);
  const schoolHref = buildPortalTabHref(SCHOOL_SYSTEM_TAB);
  const admissionHref = buildPortalTabHref(ADMISSION_FORM_TAB);

  const handleCopy = async (key: 'school' | 'admission', url: string) => {
    const ok = await safeCopyToClipboard(url);
    if (ok) {
      setCopiedKey(key);
      setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 2200);
    }
  };

  const items = [
    {
      key: 'school' as const,
      label: 'School Portion (ERP Portal)',
      shortLabel: 'School Portal Link',
      desc: 'Management dashboard for students, fees, attendance, exams, payroll & notices.',
      href: schoolHref,
      url: schoolUrl,
      icon: GraduationCap,
      accent: 'bg-emerald-950 text-amber-300',
      onNavigate: onNavigateSchool,
      waText: `${schoolName} — School Management Portal:\n${schoolUrl}`,
    },
    {
      key: 'admission' as const,
      label: 'Online Admission Form',
      shortLabel: 'Admission Form Link',
      desc: 'Share with parents to apply online, print the official form, or sync with Google Form.',
      href: admissionHref,
      url: admissionUrl,
      icon: FileText,
      accent: 'bg-emerald-700 text-white',
      onNavigate: onNavigateAdmission,
      waText: `${schoolName} — Online Admission Form (Apply Online):\n${admissionUrl}\n\nAli Town, Notak · Contact: 03451291610 / 03001291610`,
    },
  ];

  if (compact) {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2.5 no-print">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800">
          <Link2 className="w-4 h-4 text-emerald-700 shrink-0" />
          <span>Direct Links:</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {items.map((item) => {
            const Icon = item.icon;
            const isCopied = copiedKey === item.key;
            const waUrl = `https://wa.me/?text=${encodeURIComponent(item.waText)}`;
            return (
              <div
                key={item.key}
                className="inline-flex items-center gap-1 bg-slate-50 border border-slate-200 rounded-xl p-1"
              >
                <a
                  href={item.href}
                  onClick={(e) => {
                    if (item.onNavigate && !e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
                      e.preventDefault();
                      item.onNavigate();
                    }
                  }}
                  className="min-h-[32px] px-2.5 py-1 rounded-lg hover:bg-white text-slate-900 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <Icon className="w-3.5 h-3.5 text-emerald-800 shrink-0" />
                  <span>{item.shortLabel}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(item.key, item.url)}
                  title={`Copy ${item.label} URL`}
                  className="min-h-[32px] px-2 py-1 rounded-lg bg-white hover:bg-emerald-50 border border-slate-200 text-slate-700 hover:text-emerald-900 text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                >
                  {isCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                      <span className="text-emerald-800">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`Share ${item.label} on WhatsApp`}
                  className="min-h-[32px] px-2 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-semibold inline-flex items-center gap-1 whitespace-nowrap"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Share</span>
                </a>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-4 no-print">
      {items.map((item) => {
        const Icon = item.icon;
        const isCopied = copiedKey === item.key;
        const waUrl = `https://wa.me/?text=${encodeURIComponent(item.waText)}`;
        return (
          <div
            key={item.key}
            className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-3.5"
          >
            <div className="flex items-start gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${item.accent}`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="min-w-0 space-y-0.5">
                <h3 className="text-sm font-bold text-slate-900">{item.label}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 flex items-center gap-2">
              <Link2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono text-emerald-900 hover:underline truncate flex-1"
                title={item.url}
              >
                {item.url}
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href={item.href}
                onClick={(e) => {
                  if (item.onNavigate && !e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
                    e.preventDefault();
                    item.onNavigate();
                  }
                }}
                className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <ExternalLink className="w-3.5 h-3.5 text-amber-300" />
                <span>Open Link</span>
              </a>
              <button
                type="button"
                onClick={() => handleCopy(item.key, item.url)}
                className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                {isCopied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                    <span className="text-emerald-800">Link Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Share on WhatsApp</span>
              </a>
            </div>
          </div>
        );
      })}
    </section>
  );
};

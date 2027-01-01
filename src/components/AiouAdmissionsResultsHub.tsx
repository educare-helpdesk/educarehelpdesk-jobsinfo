import React, { useState, useMemo, useEffect } from 'react';
import {
  AIOU_SPRING_2027_KEY_DATES,
  AIOU_SPRING_2027_ADMISSIONS,
  AIOU_RESULT_ANNOUNCEMENTS,
  AIOU_OFFICIAL_NOTICES,
  AIOU_APPLY_STEPS,
  AIOU_RESULT_CHECK_STEPS,
  AIOU_CMS_PORTAL_URL,
  AIOU_OAS_PORTAL_URL,
  AIOU_RESULT_PORTAL_URL,
  AIOU_MAIN_URL,
  AiouOfficialNotice,
} from '../data/aiouAdmissionsResultsData';
import {
  HELPDESK_PHONE,
  HELPDESK_PHONE_ALT,
  HELPDESK_WHATSAPP,
  AIOU_OFFICIAL_FACEBOOK_URL,
} from '../data/aiouData';
import { safeCopyToClipboard } from '../utils/clipboard';
import {
  ExternalLink,
  Search,
  CheckCircle2,
  Clock,
  Copy,
  Check,
  Printer,
  Phone,
  MessageCircle,
  ArrowRight,
  X,
  FileText,
  Calendar,
  Award,
  BookOpen,
} from 'lucide-react';
import aiouAdmissionBannerImg from '../assets/images/aiou_spring_2027_admission_banner_1798775046738.jpg';
import aiouResultsBannerImg from '../assets/images/aiou_results_notification_visual_1798775046680.jpg';

interface AiouAdmissionsResultsHubProps {
  variant?: 'full' | 'home';
  onNavigateTab?: (tab: string) => void;
  onOpenInquiry?: () => void;
}

type HubView = 'overview' | 'admissions' | 'results' | 'notices';
type ResultFilter = 'all' | 'matric-fa' | 'ba-adp' | 'bs' | 'bed' | 'pgd-higher';

export const AiouAdmissionsResultsHub: React.FC<AiouAdmissionsResultsHubProps> = ({
  variant = 'full',
  onNavigateTab,
  onOpenInquiry,
}) => {
  const [activeView, setActiveView] = useState<HubView>('overview');
  const [resultFilter, setResultFilter] = useState<ResultFilter>('all');
  const [resultSearch, setResultSearch] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedNotice, setSelectedNotice] = useState<AiouOfficialNotice | null>(null);
  const [admBannerFailed, setAdmBannerFailed] = useState(false);
  const [resBannerFailed, setResBannerFailed] = useState(false);

  useEffect(() => {
    if (!selectedNotice) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedNotice(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedNotice]);

  const filteredResults = useMemo(() => {
    const q = resultSearch.trim().toLowerCase();
    return AIOU_RESULT_ANNOUNCEMENTS.filter((item) => {
      if (resultFilter !== 'all' && item.levelKey !== resultFilter) return false;
      if (q) {
        const hay = `${item.programTitle} ${item.semester} ${item.statusLabel} ${item.checkNote}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }, [resultFilter, resultSearch]);

  const handleCopyText = async (id: string, text: string) => {
    await safeCopyToClipboard(text);
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 2200);
  };

  const buildAdmissionShareText = () =>
    `AIOU Spring 2027 Admissions Schedule (Allama Iqbal Open University)\n\n` +
    `• Opening Date: ${AIOU_SPRING_2027_KEY_DATES.openingDate}\n` +
    `• Closing Date: ${AIOU_SPRING_2027_KEY_DATES.closingDate} (verify program-wise extensions on aiou.edu.pk)\n` +
    `• Programs: Matric (SSC), FA/I.Com, BA/ADP, BS 4-Year, B.Ed, PGD/Certificates, MS/M.Phil & Ph.D.\n` +
    `• F2F Tests & Interviews: ${AIOU_SPRING_2027_KEY_DATES.f2fTestsWindow}\n` +
    `• Semester Starts: ${AIOU_SPRING_2027_KEY_DATES.semesterStart}\n\n` +
    `Apply Online: ${AIOU_OAS_PORTAL_URL}\nOfficial Facebook: ${AIOU_OFFICIAL_FACEBOOK_URL}\nHelp Desk: ${HELPDESK_PHONE} / ${HELPDESK_PHONE_ALT}`;

  const buildResultsShareText = () =>
    `AIOU Spring 2026 Results Declared (Phase-Wise Rollout)\n\n` +
    `• Programs: Matric, FA/I.Com, BA/ADP, BS, B.Ed & PGD\n` +
    `• Window: Dec 30, 2026 – January 2027\n` +
    `• Check Detailed Marks (CMS): ${AIOU_CMS_PORTAL_URL}\n` +
    `• General Result Inquiry: ${AIOU_RESULT_PORTAL_URL}\n` +
    `• Official Updates: ${AIOU_OFFICIAL_FACEBOOK_URL}\n\n` +
    `Need help checking your result? Call/WhatsApp Educare Help Desk: ${HELPDESK_PHONE}`;

  const buildNoticeShareText = (n: AiouOfficialNotice) =>
    `${n.title}\n${n.dateLabel} · ${n.reference}\n\n${n.summary}\n\n` +
    n.highlights.map((h) => `• ${h}`).join('\n') +
    `\n\nOfficial Link: ${n.primaryUrl}\nEducare Help Desk: ${HELPDESK_PHONE}`;

  const handlePrint = () => {
    window.print();
  };

  const whatsappHelpUrl = `https://wa.me/${HELPDESK_WHATSAPP}?text=${encodeURIComponent(
    'Hello Educare Help Desk, I need help with AIOU Spring 2027 admission or checking my Spring 2026 result.'
  )}`;

  return (
    <section
      id="aiou-admissions-results-hub"
      className="space-y-8"
      aria-label="AIOU Admissions Schedule and Results Hub"
    >
      {/* Clean Header & Segmented View Controls */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600">
              <span className="font-semibold text-emerald-900">Allama Iqbal Open University</span>
              <span aria-hidden="true">·</span>
              <span>Updated Dec 31, 2026 – Jan 2027</span>
              <span aria-hidden="true">·</span>
              <a
                href={AIOU_OFFICIAL_FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-800 hover:underline font-medium inline-flex items-center gap-1"
              >
                <span>Official Facebook</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-slate-950 tracking-tight leading-tight">
              AIOU Admissions Schedule, Results &amp; Official Notices
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Easy one-click access to the Spring 2027 admission advertisement, newly announced Spring 2026 results for all programs, official notices, and step-by-step guides.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <a
              href={AIOU_CMS_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] px-4 py-2 bg-emerald-900 hover:bg-emerald-800 text-white text-xs font-bold rounded-lg inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
            >
              <span>Check Result (CMS)</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href={AIOU_OAS_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] px-4 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold rounded-lg inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
            >
              <span>Apply Spring 2027</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            {variant === 'home' && onNavigateTab && (
              <button
                type="button"
                onClick={() => {
                  onNavigateTab('aiou-hub');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="min-h-[40px] px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold rounded-lg inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer"
              >
                <span>Open Full AIOU Hub</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Segmented Filter Navigation */}
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl overflow-x-auto scrollbar-none border-t border-slate-100">
          {(
            [
              { id: 'overview', label: 'All Updates & Ads' },
              { id: 'admissions', label: 'Spring 2027 Schedule' },
              { id: 'results', label: 'All Program Results' },
              { id: 'notices', label: 'Notices & How-To Guide' },
            ] as { id: HubView; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveView(tab.id)}
              className={`min-h-[36px] px-3.5 py-1.5 text-xs font-bold rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeView === tab.id
                  ? 'bg-white text-emerald-950 shadow-xs'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* ===== TWO SIDE-BY-SIDE VISUAL ADVERTISEMENT & RESULT DISPLAY CARDS (Overview) ===== */}
      {activeView === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Card 1: Spring 2027 Admission Advertisement Display */}
          <article className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
            <div className="relative aspect-[16/9] bg-emerald-950 overflow-hidden">
              {!admBannerFailed ? (
                <img
                  src={aiouAdmissionBannerImg}
                  alt="University students walking across sunlit campus representing AIOU Spring 2027 Admissions"
                  referrerPolicy="no-referrer"
                  onError={() => setAdmBannerFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-emerald-950 flex items-center justify-center">
                  <BookOpen className="w-14 h-14 text-amber-300" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-slate-950/10" />
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 text-white space-y-1.5">
                <p className="text-xs font-medium text-amber-300">
                  Official Admission Advertisement · Spring 2027
                </p>
                <h3 className="text-xl sm:text-2xl font-bold font-serif leading-snug">
                  Admissions Open Jan 1 – Mar 5, 2027
                </h3>
                <p className="text-xs text-slate-200">
                  Matric · FA / I.Com · BA / ADP · BS · B.Ed · PGD · MS / M.Phil &amp; Ph.D.
                </p>
              </div>
            </div>

            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
              <div className="grid grid-cols-2 gap-4 text-xs border-b border-slate-100 pb-4">
                <div>
                  <span className="text-slate-500 block">Opening Date</span>
                  <span className="font-bold text-slate-950 text-sm tabular-nums">
                    {AIOU_SPRING_2027_KEY_DATES.openingDate}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block">Closing Date</span>
                  <span className="font-bold text-slate-950 text-sm tabular-nums">
                    {AIOU_SPRING_2027_KEY_DATES.closingDate}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block">F2F Tests &amp; Interviews</span>
                  <span className="font-semibold text-slate-900 tabular-nums">
                    {AIOU_SPRING_2027_KEY_DATES.f2fTestsWindow}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block">Semester Starts</span>
                  <span className="font-semibold text-slate-900 tabular-nums">
                    {AIOU_SPRING_2027_KEY_DATES.semesterStart}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={AIOU_OAS_PORTAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[40px] px-4 py-2 bg-emerald-900 hover:bg-emerald-800 text-white text-xs font-bold rounded-lg inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>Apply Online (OAS)</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setActiveView('admissions')}
                  className="min-h-[40px] px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold rounded-lg transition-colors cursor-pointer"
                >
                  View Full Schedule
                </button>
                <button
                  type="button"
                  onClick={() => handleCopyText('adm-ad', buildAdmissionShareText())}
                  className="min-h-[40px] px-3 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copiedId === 'adm-ad' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Ad</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </article>

          {/* Card 2: Newly Announced All-Program Results Display */}
          <article className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
            <div className="relative aspect-[16/9] bg-slate-900 overflow-hidden">
              {!resBannerFailed ? (
                <img
                  src={aiouResultsBannerImg}
                  alt="Students smiling while viewing semester exam results on a laptop in university library"
                  referrerPolicy="no-referrer"
                  onError={() => setResBannerFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-slate-900 flex items-center justify-center">
                  <Award className="w-14 h-14 text-amber-300" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-slate-950/10" />
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 text-white space-y-1.5">
                <p className="text-xs font-medium text-emerald-300">
                  Official Result Notification · Spring 2026
                </p>
                <h3 className="text-xl sm:text-2xl font-bold font-serif leading-snug">
                  All-Program Results Rolling Out
                </h3>
                <p className="text-xs text-slate-200">
                  Dec 30, 2026 – Jan 2027 · Check Matric, FA, BA/ADP, BS, B.Ed &amp; PGD on CMS
                </p>
              </div>
            </div>

            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
              <ul className="divide-y divide-slate-100 text-xs">
                {AIOU_RESULT_ANNOUNCEMENTS.slice(0, 4).map((item) => (
                  <li key={item.id} className="py-2 flex items-center justify-between gap-3">
                    <span className="font-semibold text-slate-900 truncate">{item.programTitle}</span>
                    <span className="inline-flex items-center gap-1 text-emerald-800 font-semibold shrink-0 whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{item.statusLabel}</span>
                    </span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={AIOU_CMS_PORTAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[40px] px-4 py-2 bg-emerald-900 hover:bg-emerald-800 text-white text-xs font-bold rounded-lg inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>Check on CMS</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={AIOU_RESULT_PORTAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[40px] px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold rounded-lg inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>Result Portal</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setActiveView('results')}
                  className="min-h-[40px] px-3 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  See All 7
                </button>
              </div>
            </div>
          </article>
        </div>
      )}

      {/* ===== SPRING 2027 ADMISSION SCHEDULE ADVERTISEMENT TABLE ===== */}
      {(activeView === 'admissions' || (activeView === 'overview' && variant === 'full')) && (
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="p-5 sm:p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-medium text-emerald-900">
                Admission Schedule Advertisement · Spring 2027
              </p>
              <h3 className="text-xl sm:text-2xl font-bold font-serif text-slate-950">
                Program-Wise Spring 2027 Admission Calendar
              </h3>
              <p className="text-xs text-slate-600">
                {AIOU_SPRING_2027_KEY_DATES.sourceNote}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 no-print shrink-0">
              <button
                type="button"
                onClick={() => handleCopyText('adm-table', buildAdmissionShareText())}
                className="min-h-[38px] px-3.5 py-1.5 border border-slate-300 hover:bg-slate-50 text-slate-800 text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
              >
                {copiedId === 'adm-table' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                    <span>Copied Ad</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy for WhatsApp</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handlePrint}
                className="min-h-[38px] px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Ad</span>
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 text-xs font-semibold">
                  <th className="py-3.5 px-5">Program Level</th>
                  <th className="py-3.5 px-4">Offered Tracks &amp; Groups</th>
                  <th className="py-3.5 px-4 whitespace-nowrap">Opens</th>
                  <th className="py-3.5 px-4 whitespace-nowrap">Closes (Standard)</th>
                  <th className="py-3.5 px-5 whitespace-nowrap">Mode / Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {AIOU_SPRING_2027_ADMISSIONS.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-4 px-5 align-top">
                      <span className="font-bold text-slate-950 block">{row.programGroup}</span>
                      <span className="text-xs text-slate-500">{row.studyMode}</span>
                    </td>
                    <td className="py-4 px-4 align-top text-slate-700 max-w-sm">
                      <p className="font-medium text-slate-800">{row.programsIncluded}</p>
                      <p className="text-xs text-slate-500 mt-1">{row.note}</p>
                    </td>
                    <td className="py-4 px-4 align-top font-mono text-xs font-semibold text-slate-900 whitespace-nowrap tabular-nums">
                      {row.openingDate}
                    </td>
                    <td className="py-4 px-4 align-top font-mono text-xs font-semibold text-emerald-900 whitespace-nowrap tabular-nums">
                      {row.closingDate}
                    </td>
                    <td className="py-4 px-5 align-top whitespace-nowrap">
                      <a
                        href={AIOU_OAS_PORTAL_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-bold text-emerald-900 hover:text-emerald-700 inline-flex items-center gap-1"
                      >
                        <span>Apply OAS</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-5 sm:p-6 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-700">
            <div className="flex items-start gap-2.5 max-w-2xl">
              <Calendar className="w-4 h-4 text-emerald-800 shrink-0 mt-0.5" />
              <p>
                <strong>Important Reminder:</strong> Always double-check late-fee extensions or program-specific closing dates on{' '}
                <a href={AIOU_MAIN_URL} target="_blank" rel="noopener noreferrer" className="text-emerald-900 font-semibold underline">
                  aiou.edu.pk
                </a>{' '}
                or{' '}
                <a href={AIOU_OFFICIAL_FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className="text-blue-800 font-semibold underline">
                  AIOU Official Facebook
                </a>
                . Continuing students enroll through CMS, not OAS.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {onOpenInquiry && (
                <button
                  type="button"
                  onClick={onOpenInquiry}
                  className="min-h-[38px] px-4 py-1.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs rounded-lg cursor-pointer"
                >
                  Ask Educare to Apply
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ===== NEWLY ANNOUNCED ALL-PROGRAM RESULTS BOARD ===== */}
      {(activeView === 'results' || (activeView === 'overview' && variant === 'full')) && (
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="p-5 sm:p-6 border-b border-slate-200 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-medium text-emerald-900">
                  Spring 2026 &amp; Upcoming Exam Results · All Programs
                </p>
                <h3 className="text-xl sm:text-2xl font-bold font-serif text-slate-950">
                  Newly Announced AIOU Results Directory
                </h3>
                <p className="text-xs text-slate-600">
                  Filter by your degree level or search any program to go straight to your official CMS or result inquiry page.
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleCopyText('res-share', buildResultsShareText())}
                className="min-h-[38px] px-3.5 py-1.5 border border-slate-300 hover:bg-slate-50 text-slate-800 text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
              >
                {copiedId === 'res-share' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                    <span>Copied Result Notice</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Share Results Info</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-col md:flex-row md:items-center gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={resultSearch}
                  onChange={(e) => setResultSearch(e.target.value)}
                  placeholder="Search Matric, FA, BA, ADP, BS, B.Ed, PGD, MPhil..."
                  aria-label="Search AIOU program results"
                  className="w-full pl-10 pr-8 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
                {resultSearch && (
                  <button
                    type="button"
                    onClick={() => setResultSearch('')}
                    aria-label="Clear result search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto scrollbar-none">
                {(
                  [
                    { key: 'all', label: 'All' },
                    { key: 'matric-fa', label: 'Matric / FA' },
                    { key: 'ba-adp', label: 'BA / ADP' },
                    { key: 'bs', label: 'BS' },
                    { key: 'bed', label: 'B.Ed' },
                    { key: 'pgd-higher', label: 'PGD / MPhil' },
                  ] as { key: ResultFilter; label: string }[]
                ).map((f) => (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => setResultFilter(f.key)}
                    className={`min-h-[32px] px-3 py-1 text-xs font-semibold rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      resultFilter === f.key
                        ? 'bg-white text-emerald-950 shadow-xs'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {filteredResults.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-600">
                No programs matched &ldquo;{resultSearch}&rdquo;. Try clearing your search filter.
              </div>
            ) : (
              filteredResults.map((res) => (
                <div
                  key={res.id}
                  className="p-5 sm:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                      <span className="font-mono font-semibold text-slate-800">{res.semester}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{res.declarationWindow}</span>
                      <span aria-hidden="true">·</span>
                      <span
                        className={`inline-flex items-center gap-1 font-semibold ${
                          res.isDeclared ? 'text-emerald-800' : 'text-amber-800'
                        }`}
                      >
                        {res.isDeclared ? (
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        ) : (
                          <Clock className="w-3.5 h-3.5" />
                        )}
                        <span>{res.statusLabel}</span>
                      </span>
                    </div>
                    <h4 className="text-base font-bold text-slate-950">{res.programTitle}</h4>
                    <p className="text-xs text-slate-600">{res.checkNote}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <a
                      href={res.portalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[38px] px-4 py-1.5 bg-emerald-900 hover:bg-emerald-800 text-white text-xs font-bold rounded-lg inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
                    >
                      <span>{res.isDeclared ? 'Check on CMS' : 'Official Notice'}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    {res.secondaryUrl && (
                      <a
                        href={res.secondaryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[38px] px-3.5 py-1.5 border border-slate-300 hover:bg-white text-slate-800 text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
                      >
                        <span>{res.isDeclared ? 'Result Portal' : 'Official Facebook'}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* ===== OFFICIAL NOTIFICATIONS, ADS & EASY HOW-TO GUIDES ===== */}
      {(activeView === 'notices' || (activeView === 'overview' && variant === 'full')) && (
        <div className="space-y-6">
          <div className="space-y-1">
            <h3 className="text-xl sm:text-2xl font-bold font-serif text-slate-950">
              Official Notification &amp; Advertisement Board
            </h3>
            <p className="text-sm text-slate-600">
              Tap any official notice to open a clear, easy-to-read printable poster view with direct links.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
            {AIOU_OFFICIAL_NOTICES.map((notice) => (
              <article
                key={notice.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4 hover:border-emerald-300 transition-colors"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                    <span className="font-semibold text-emerald-900">{notice.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{notice.dateLabel}</span>
                  </div>
                  <h4 className="text-lg font-bold font-serif text-slate-950 leading-snug">
                    {notice.title}
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed">{notice.summary}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setSelectedNotice(notice)}
                    className="min-h-[38px] px-4 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>View Full Notice</span>
                  </button>
                  <a
                    href={notice.primaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[38px] px-3.5 py-1.5 border border-slate-300 hover:bg-slate-50 text-slate-900 text-xs font-semibold rounded-lg inline-flex items-center gap-1.5"
                  >
                    <span>{notice.primaryLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopyText(notice.id, buildNoticeShareText(notice))}
                    className="min-h-[38px] px-3 py-1.5 text-slate-600 hover:text-slate-950 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                  >
                    {copiedId === notice.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-700" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* 4-Step Easy Guides (Apply & Check Result) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
              <h4 className="text-lg font-bold font-serif text-slate-950">
                How to Apply for Spring 2027 in 4 Steps
              </h4>
              <ol className="space-y-3.5 text-sm">
                {AIOU_APPLY_STEPS.map((s) => (
                  <li key={s.step} className="flex items-start gap-3">
                    <span className="font-mono font-bold text-xs text-emerald-900 bg-white border border-slate-200 rounded-md px-2 py-1 shrink-0 tabular-nums">
                      {s.step}
                    </span>
                    <div>
                      <span className="font-bold text-slate-950 block">{s.title}</span>
                      <span className="text-xs text-slate-600">{s.detail}</span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
              <h4 className="text-lg font-bold font-serif text-slate-950">
                How to Check Your Spring 2026 Result in 4 Steps
              </h4>
              <ol className="space-y-3.5 text-sm">
                {AIOU_RESULT_CHECK_STEPS.map((s) => (
                  <li key={s.step} className="flex items-start gap-3">
                    <span className="font-mono font-bold text-xs text-emerald-900 bg-white border border-slate-200 rounded-md px-2 py-1 shrink-0 tabular-nums">
                      {s.step}
                    </span>
                    <div>
                      <span className="font-bold text-slate-950 block">{s.title}</span>
                      <span className="text-xs text-slate-600">{s.detail}</span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      )}

      {/* Easy Help Strip (Every Variant) */}
      <div className="bg-emerald-950 text-white rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1 max-w-2xl">
          <h3 className="text-lg font-bold font-serif text-white">
            Need Help Applying or Checking Your Result?
          </h3>
          <p className="text-xs sm:text-sm text-emerald-100">
            Educare Help Desk helps with online forms, challan generation, CMS password recovery, result printouts, and LMS uploads.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <a
            href={`tel:${HELPDESK_PHONE}`}
            className="min-h-[40px] px-4 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold rounded-lg inline-flex items-center gap-1.5 tabular-nums whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Call {HELPDESK_PHONE}</span>
          </a>
          <a
            href={whatsappHelpUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[40px] px-4 py-2 bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold rounded-lg inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp Help</span>
          </a>
        </div>
      </div>

      {/* ===== FULL OFFICIAL NOTICE & AD DISPLAY MODAL ===== */}
      {selectedNotice && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedNotice.title}
          className="fixed inset-0 z-50 bg-slate-950/80 flex items-center justify-center p-3 sm:p-5"
          onClick={() => setSelectedNotice(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-emerald-950 text-white p-5 sm:p-6 flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-medium text-amber-300">
                  {selectedNotice.category} · {selectedNotice.dateLabel}
                </p>
                <h3 className="text-xl font-bold font-serif text-white leading-snug">
                  {selectedNotice.title}
                </h3>
                <p className="text-xs text-emerald-200">{selectedNotice.reference}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedNotice(null)}
                aria-label="Close notice preview"
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-emerald-200 hover:text-white hover:bg-white/10 cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 overflow-y-auto space-y-5 text-sm text-slate-700">
              <p className="leading-relaxed">{selectedNotice.summary}</p>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2.5">
                <h4 className="text-xs font-bold text-slate-950">Key Points for Students</h4>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                  {selectedNotice.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-4 sm:px-6 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2.5 no-print">
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={selectedNotice.primaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[40px] px-4 py-2 bg-emerald-900 hover:bg-emerald-800 text-white text-xs font-bold rounded-lg inline-flex items-center gap-1.5"
                >
                  <span>{selectedNotice.primaryLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={selectedNotice.secondaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[40px] px-3.5 py-2 border border-slate-300 hover:bg-white text-slate-800 text-xs font-semibold rounded-lg inline-flex items-center gap-1.5"
                >
                  <span>{selectedNotice.secondaryLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopyText(`modal-${selectedNotice.id}`, buildNoticeShareText(selectedNotice))}
                  className="min-h-[40px] px-3 py-2 border border-slate-300 hover:bg-white text-slate-700 text-xs font-semibold rounded-lg inline-flex items-center gap-1 cursor-pointer"
                >
                  {copiedId === `modal-${selectedNotice.id}` ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handlePrint}
                  className="min-h-[40px] px-3 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

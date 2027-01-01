import React, { useState, useMemo, useEffect } from 'react';
import {
  AIOU_SPRING_2027_KEY_DATES,
  AIOU_SPRING_2027_ADMISSIONS,
  AIOU_RESULT_ANNOUNCEMENTS,
  AIOU_OFFICIAL_NOTICES,
  AIOU_APPLY_STEPS,
  AIOU_RESULT_CHECK_STEPS,
  AIOU_RESULT_POSTERS,
  AIOU_ENTRY_TEST_SCHEDULE,
  AIOU_ENTRY_TEST_VENUES,
  AIOU_ADMISSION_POSTER_URL,
  AIOU_FMBP_PORTAL_URL,
  AIOU_CMS_PORTAL_URL,
  AIOU_RESULT_PORTAL_URL,
  AIOU_MAIN_URL,
  AIOU_ADMS_EMAIL,
  AIOU_HELPLINE,
  AIOU_OVERSEAS_EMAIL,
  AIOU_OVERSEAS_PHONE,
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
  ZoomIn,
  Download,
  MapPin,
  Mail,
  Globe,
} from 'lucide-react';

interface AiouAdmissionsResultsHubProps {
  variant?: 'full' | 'home';
  onNavigateTab?: (tab: string) => void;
  onOpenInquiry?: () => void;
}

type HubView = 'overview' | 'admissions' | 'results' | 'notices';
type ResultFilter = 'all' | 'matric-fa' | 'ba-adp' | 'bs' | 'bed' | 'pgd-higher';

interface ZoomedPosterState {
  title: string;
  subtitle: string;
  imageUrl: string;
  downloadName: string;
  portalUrl: string;
  portalLabel: string;
}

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
  const [zoomedPoster, setZoomedPoster] = useState<ZoomedPosterState | null>(null);
  const [admBannerFailed, setAdmBannerFailed] = useState(false);
  const [failedPosterIds, setFailedPosterIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedNotice && !zoomedPoster) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setZoomedPoster(null);
        setSelectedNotice(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedNotice, zoomedPoster]);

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
    `Allama Iqbal Open University (AIOU) invites applications for admissions in various programs from Matric to PhD level for Semester Spring 2027.\nApply online and start your journey of learning, growth, and success with AIOU.\n\n` +
    `• Matric, FA, AD, BS, BEd, PGD & Certificate Courses (Fresh): Closing 08-02-2027\n` +
    `• PhD, MPhil / MS / MSc (Hons): Closing 15-02-2027\n` +
    `• All Programmes (Continuing Students Enrollment): Closing 15-02-2027\n` +
    `• PhD & MPhil/MS Entry Tests (09:00 AM): 22 Feb (Arabic & Islamic), 23 Feb (Social Sciences), 24 Feb (Sciences), 25 Feb (Education)\n\n` +
    `Apply Online (Fresh Students): ${AIOU_FMBP_PORTAL_URL}\n` +
    `Continuing Students (CMS): ${AIOU_CMS_PORTAL_URL}\n` +
    `Official Website: ${AIOU_MAIN_URL}\n` +
    `AIOU Helpline: ${AIOU_HELPLINE} | Email: ${AIOU_ADMS_EMAIL}\n` +
    `Educare Help Desk: ${HELPDESK_PHONE} / ${HELPDESK_PHONE_ALT}`;

  const buildResultsShareText = () =>
    `AIOU Spring 2026 Results Declared (ODL & Overseas) — Uploaded on CMS\n\n` +
    `• All BS Programs (ODL & Overseas)\n` +
    `• All Matric, Intermediate & Certificate Programs (ODL & Overseas)\n` +
    `• PGD & MA / MSc Programs (ODL & Overseas)\n` +
    `• BA & Associate Degree Programs (Overseas & ODL)\n\n` +
    `Check Detailed Marks (CMS): ${AIOU_CMS_PORTAL_URL}\n` +
    `General Result Portal: ${AIOU_RESULT_PORTAL_URL}\n` +
    `AIOU Helpline: ${AIOU_HELPLINE}\n` +
    `Educare Help Desk: ${HELPDESK_PHONE}`;

  const buildNoticeShareText = (n: AiouOfficialNotice) =>
    `${n.title}\n${n.dateLabel} · ${n.reference}\n\n${n.summary}\n\n` +
    n.highlights.map((h) => `• ${h}`).join('\n') +
    `\n\nOfficial Link: ${n.primaryUrl}\nEducare Help Desk: ${HELPDESK_PHONE}`;

  const handlePrint = () => {
    window.print();
  };

  const whatsappHelpUrl = `https://wa.me/${HELPDESK_WHATSAPP}?text=${encodeURIComponent(
    'Hello Educare Help Desk, I need help with AIOU Spring 2027 admission (fmbp.aiou.edu.pk / CMS) or checking my Spring 2026 result.'
  )}`;

  const openAdmissionPosterZoom = () => {
    setZoomedPoster({
      title: 'AIOU Official Admission Advertisement — Spring 2027',
      subtitle: 'Fresh: 08-02-2027 · PhD/MPhil/MS & Continuing: 15-02-2027 · Entry Tests: 22–25 Feb 2027',
      imageUrl: AIOU_ADMISSION_POSTER_URL,
      downloadName: 'AIOU-Spring-2027-Admission-Advertisement.jpg',
      portalUrl: AIOU_FMBP_PORTAL_URL,
      portalLabel: 'Apply Online (Fresh)',
    });
  };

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
              <span>Semester Spring 2027 Admissions &amp; Spring 2026 Results</span>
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
              AIOU Admissions Spring 2027, Official Posters &amp; Results
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Apply online from Matric to PhD level, view or download the official Spring 2027 admission advertisement, and check all 4 declared Spring 2026 Urdu result announcements (ODL &amp; Overseas).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <a
              href={AIOU_FMBP_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] px-4 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold rounded-lg inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
            >
              <span>Apply Online (Fresh)</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href={AIOU_CMS_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] px-4 py-2 bg-emerald-900 hover:bg-emerald-800 text-white text-xs font-bold rounded-lg inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
            >
              <span>Continuing / Results (CMS)</span>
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

        {/* Exact Official Closing Dates Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
          <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3">
            <span className="text-[11px] font-semibold text-amber-900 block">Fresh (Matric, FA, AD, BS, BEd, PGD &amp; Cert.)</span>
            <span className="text-base font-extrabold font-mono text-slate-950 tabular-nums">Closing: 08-02-2027</span>
          </div>
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3">
            <span className="text-[11px] font-semibold text-emerald-900 block">PhD, MPhil / MS / MSc (Hons)</span>
            <span className="text-base font-extrabold font-mono text-slate-950 tabular-nums">Closing: 15-02-2027</span>
          </div>
          <div className="bg-sky-50 border border-sky-200 rounded-xl px-4 py-3">
            <span className="text-[11px] font-semibold text-sky-900 block">Continuing Students (All Programmes)</span>
            <span className="text-base font-extrabold font-mono text-slate-950 tabular-nums">Closing: 15-02-2027</span>
          </div>
          <div className="bg-slate-100 border border-slate-200 rounded-xl px-4 py-3">
            <span className="text-[11px] font-semibold text-slate-700 block">PhD &amp; MPhil/MS Entry Tests (09:00 AM)</span>
            <span className="text-base font-extrabold font-mono text-slate-950 tabular-nums">22 – 25 Feb 2027</span>
          </div>
        </div>

        {/* Segmented Filter Navigation */}
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl overflow-x-auto scrollbar-none border-t border-slate-100">
          {(
            [
              { id: 'overview', label: 'Official Posters & Overview' },
              { id: 'admissions', label: 'Spring 2027 Schedule & Tests' },
              { id: 'results', label: 'All 4 Result Posters' },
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

      {/* ===== OFFICIAL SPRING 2027 ADMISSION ADVERTISEMENT POSTER (Overview & Admissions) ===== */}
      {(activeView === 'overview' || activeView === 'admissions') && (
        <article className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="p-5 sm:p-6 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-bold text-emerald-900">
                Official Admission Advertisement · Semester Spring 2027
              </p>
              <h3 className="text-xl sm:text-2xl font-bold font-serif text-slate-950">
                AIOU Spring 2027 Admission Poster (Matric to PhD)
              </h3>
              <p className="text-xs text-slate-600">
                ODL, Face-to-Face &amp; Overseas Programs — tap the poster to zoom full screen or download for sharing.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0 no-print">
              <a
                href={AIOU_FMBP_PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[38px] px-3.5 py-1.5 bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold rounded-lg inline-flex items-center gap-1.5"
              >
                <span>Apply Fresh (FMBP)</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={AIOU_CMS_PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[38px] px-3.5 py-1.5 bg-emerald-900 hover:bg-emerald-800 text-white text-xs font-bold rounded-lg inline-flex items-center gap-1.5"
              >
                <span>Continuing (CMS)</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={openAdmissionPosterZoom}
                className="min-h-[38px] px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
              >
                <ZoomIn className="w-3.5 h-3.5" />
                <span>Zoom Full Poster</span>
              </button>
              <a
                href={AIOU_ADMISSION_POSTER_URL}
                download="AIOU-Spring-2027-Admission-Advertisement.jpg"
                className="min-h-[38px] px-3.5 py-1.5 border border-slate-300 hover:bg-slate-50 text-slate-800 text-xs font-semibold rounded-lg inline-flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download</span>
              </a>
              <button
                type="button"
                onClick={() => handleCopyText('adm-ad', buildAdmissionShareText())}
                className="min-h-[38px] px-3 py-1.5 border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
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

          <div className="bg-slate-100 p-3 sm:p-5">
            {!admBannerFailed ? (
              <button
                type="button"
                onClick={openAdmissionPosterZoom}
                className="group relative block w-full max-w-5xl mx-auto rounded-xl overflow-hidden border border-slate-300 bg-white shadow-sm cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-emerald-700"
                aria-label="Zoom official AIOU Spring 2027 admission advertisement poster"
              >
                <img
                  src={AIOU_ADMISSION_POSTER_URL}
                  alt="Official Allama Iqbal Open University Admissions Spring 2027 advertisement poster showing all ODL, Face-to-Face, and Overseas programmes, closing dates 08-02-2027 and 15-02-2027, and entry test schedule 22-25 Feb 2027"
                  referrerPolicy="no-referrer"
                  onError={() => setAdmBannerFailed(true)}
                  className="w-full h-auto object-contain block"
                />
                <span className="absolute bottom-3 right-3 px-3 py-1.5 bg-slate-950/85 text-white text-xs font-bold rounded-lg inline-flex items-center gap-1.5 opacity-95 group-hover:bg-emerald-900 transition-colors">
                  <ZoomIn className="w-3.5 h-3.5" />
                  <span>Tap to Zoom Full Size</span>
                </span>
              </button>
            ) : (
              <div className="w-full py-14 bg-emerald-950 rounded-xl flex flex-col items-center justify-center text-white gap-2">
                <BookOpen className="w-12 h-12 text-amber-300" />
                <p className="text-sm font-bold">AIOU Admissions Spring 2027</p>
                <p className="text-xs text-emerald-200">Fresh: 08-02-2027 · PhD/MPhil &amp; Continuing: 15-02-2027</p>
              </div>
            )}
          </div>

          {/* Official Portal & Contact Info Footer inside Poster Card */}
          <div className="p-5 sm:px-6 bg-slate-50 border-t border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-700">
            <div className="space-y-1">
              <span className="font-bold text-slate-950 flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-emerald-800" />
                <span>Direct Application Links</span>
              </span>
              <p>
                Fresh Students:{' '}
                <a href={AIOU_FMBP_PORTAL_URL} target="_blank" rel="noopener noreferrer" className="text-emerald-900 font-semibold underline break-all">
                  fmbp.aiou.edu.pk
                </a>
              </p>
              <p>
                Continuing (CMS):{' '}
                <a href={AIOU_CMS_PORTAL_URL} target="_blank" rel="noopener noreferrer" className="text-emerald-900 font-semibold underline break-all">
                  enrollment.aiou.edu.pk
                </a>
              </p>
            </div>
            <div className="space-y-1">
              <span className="font-bold text-slate-950 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-emerald-800" />
                <span>Director Admissions (National)</span>
              </span>
              <p>Email: <strong className="text-slate-900">{AIOU_ADMS_EMAIL}</strong></p>
              <p>Helpline: <strong className="text-slate-900 tabular-nums">{AIOU_HELPLINE}</strong></p>
            </div>
            <div className="space-y-1">
              <span className="font-bold text-slate-950 flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-emerald-800" />
                <span>Overseas / International Students</span>
              </span>
              <p>Email: <strong className="text-slate-900">{AIOU_OVERSEAS_EMAIL}</strong></p>
              <p>Ph: <strong className="text-slate-900 tabular-nums">{AIOU_OVERSEAS_PHONE}</strong></p>
            </div>
          </div>
        </article>
      )}

      {/* ===== OFFICIAL 4 SPRING 2026 RESULT ANNOUNCEMENT POSTERS GALLERY ===== */}
      {(activeView === 'overview' || activeView === 'results') && (
        <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden" aria-label="Official Spring 2026 Result Announcement Posters">
          <div className="p-5 sm:p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-bold text-emerald-900">
                Official Result Notifications (Urdu Posters) · Semester Spring 2026
              </p>
              <h3 className="text-xl sm:text-2xl font-bold font-serif text-slate-950">
                All 4 Declared AIOU Result Announcements (ODL &amp; Overseas)
              </h3>
              <p className="text-xs text-slate-600">
                All results below are uploaded to student CMS portals. Tap any poster to view full size, download, or open CMS.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <a
                href={AIOU_CMS_PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[38px] px-4 py-1.5 bg-emerald-900 hover:bg-emerald-800 text-white text-xs font-bold rounded-lg inline-flex items-center gap-1.5"
              >
                <span>Open CMS Portal</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={() => handleCopyText('res-posters-share', buildResultsShareText())}
                className="min-h-[38px] px-3.5 py-1.5 border border-slate-300 hover:bg-slate-50 text-slate-800 text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
              >
                {copiedId === 'res-posters-share' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Share Results Notice</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {AIOU_RESULT_POSTERS.map((poster) => (
              <article
                key={poster.id}
                className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between hover:border-emerald-400 transition-colors"
              >
                <div>
                  <button
                    type="button"
                    onClick={() =>
                      setZoomedPoster({
                        title: `${poster.title} — ${poster.semester} Result`,
                        subtitle: poster.englishSummary,
                        imageUrl: poster.imageUrl,
                        downloadName: `AIOU-Spring-2026-Result-${poster.levelKey}.jpg`,
                        portalUrl: poster.portalUrl,
                        portalLabel: poster.portalLabel,
                      })
                    }
                    className="group relative block w-full aspect-square bg-slate-900 overflow-hidden cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-emerald-700"
                    aria-label={`Zoom official result poster for ${poster.title}`}
                  >
                    {!failedPosterIds[poster.id] ? (
                      <img
                        src={poster.imageUrl}
                        alt={poster.alt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedPosterIds((prev) => ({ ...prev, [poster.id]: true }))
                        }
                        className="w-full h-full object-contain bg-slate-100"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-4 text-white text-center">
                        <Award className="w-10 h-10 text-amber-300 mb-2" />
                        <p className="text-xs font-bold">{poster.shortLabel}</p>
                      </div>
                    )}
                    <span className="absolute bottom-2 right-2 px-2.5 py-1 bg-slate-950/85 text-white text-[11px] font-bold rounded-md inline-flex items-center gap-1 opacity-95 group-hover:bg-emerald-900 transition-colors">
                      <ZoomIn className="w-3 h-3" />
                      <span>Zoom</span>
                    </span>
                  </button>

                  <div className="p-4 space-y-1.5">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      <span>{poster.semester} · Live on CMS</span>
                    </span>
                    <h4 className="text-sm font-bold text-slate-950 leading-snug">
                      {poster.title}
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {poster.englishSummary}
                    </p>
                  </div>
                </div>

                <div className="px-4 pb-4 pt-1 flex flex-wrap items-center gap-2">
                  <a
                    href={poster.portalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-h-[36px] px-3 py-1.5 bg-emerald-900 hover:bg-emerald-800 text-white text-[11px] font-bold rounded-lg inline-flex items-center justify-center gap-1 whitespace-nowrap"
                  >
                    <span>Check on CMS</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <a
                    href={poster.imageUrl}
                    download={`AIOU-Spring-2026-Result-${poster.levelKey}.jpg`}
                    aria-label={`Download ${poster.shortLabel} result poster`}
                    className="min-h-[36px] px-2.5 py-1.5 border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-[11px] font-semibold rounded-lg inline-flex items-center gap-1"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* ===== PhD & MPhil/MS ENTRY TEST SCHEDULE TABLE (22-25 Feb 2027) ===== */}
      {(activeView === 'admissions' || (activeView === 'overview' && variant === 'full')) && (
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="p-5 sm:p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs font-bold text-emerald-900">
                PhD &amp; MPhil / MS Programmes · Official Entry Test Schedule
              </p>
              <h3 className="text-lg sm:text-xl font-bold font-serif text-slate-950">
                Faculty-Wise Entry Test Dates (All Tests at 09:00 AM)
              </h3>
            </div>
            <span className="text-xs font-mono font-bold text-slate-800 bg-amber-100 border border-amber-200 px-3 py-1.5 rounded-lg shrink-0 self-start sm:self-center">
              Apply by 15-02-2027
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-6 overflow-x-auto border-b lg:border-b-0 lg:border-r border-slate-200">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 text-xs font-semibold">
                    <th className="py-3 px-5">Faculty</th>
                    <th className="py-3 px-4 whitespace-nowrap">Test Date</th>
                    <th className="py-3 px-4 whitespace-nowrap">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {AIOU_ENTRY_TEST_SCHEDULE.map((item) => (
                    <tr key={item.faculty} className="hover:bg-slate-50/70">
                      <td className="py-3.5 px-5 font-bold text-slate-950">{item.faculty}</td>
                      <td className="py-3.5 px-4 font-mono font-bold text-rose-700 whitespace-nowrap tabular-nums">
                        {item.testDate}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-slate-700 whitespace-nowrap tabular-nums">
                        {item.time}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="lg:col-span-6 p-5 bg-slate-50 space-y-2.5 text-xs text-slate-700">
              <p className="font-bold text-slate-950 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-emerald-800 shrink-0" />
                <span>Test Centres (Appear at any centre as per convenience)</span>
              </p>
              <ul className="space-y-1.5 leading-relaxed">
                {AIOU_ENTRY_TEST_VENUES.map((venue) => (
                  <li key={venue}>{venue}</li>
                ))}
              </ul>
              <p className="text-[11px] text-slate-600 pt-1">
                Only applicants who qualify the test are called for interview, after which merit is determined. BS programmes are open merit — no test or interview.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ===== SPRING 2027 ADMISSION SCHEDULE TABLE ===== */}
      {(activeView === 'admissions' || (activeView === 'overview' && variant === 'full')) && (
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="p-5 sm:p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-medium text-emerald-900">
                Program-Wise Admission Schedule · Spring 2027
              </p>
              <h3 className="text-xl sm:text-2xl font-bold font-serif text-slate-950">
                Complete Spring 2027 Closing Dates &amp; Offerings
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
                  <th className="py-3.5 px-4">Offered Tracks &amp; Details</th>
                  <th className="py-3.5 px-4 whitespace-nowrap">Closing Date</th>
                  <th className="py-3.5 px-5 whitespace-nowrap">Portal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {AIOU_SPRING_2027_ADMISSIONS.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-4 px-5 align-top">
                      <span className="font-bold text-slate-950 block">{row.programGroup}</span>
                      <span className="text-xs text-slate-500">{row.studyMode}</span>
                    </td>
                    <td className="py-4 px-4 align-top text-slate-700 max-w-md">
                      <p className="font-medium text-slate-800 leading-relaxed">{row.programsIncluded}</p>
                      <p className="text-xs text-slate-500 mt-1">{row.note}</p>
                    </td>
                    <td className="py-4 px-4 align-top font-mono text-xs font-bold text-emerald-900 whitespace-nowrap tabular-nums">
                      {row.closingDate}
                    </td>
                    <td className="py-4 px-5 align-top whitespace-nowrap">
                      <a
                        href={row.applyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-bold text-emerald-900 hover:text-emerald-700 inline-flex items-center gap-1"
                      >
                        <span>{row.applyLabel}</span>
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
                <strong>Fee Deposit Channels:</strong> Any branch of <strong>ABL, MCB, Bank Alfalah, FWBL &amp; NBP</strong> OR mobile wallets <strong>U-Paisa, EasyPaisa, JazzCash</strong>. Manual forms for Matric, Intermediate, ADA/ADC, BEd &amp; ATTC are also available at Regional Offices &amp; Sale Points.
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

      {/* ===== NEWLY ANNOUNCED ALL-PROGRAM RESULTS DIRECTORY ===== */}
      {(activeView === 'results' || (activeView === 'overview' && variant === 'full')) && (
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="p-5 sm:p-6 border-b border-slate-200 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-medium text-emerald-900">
                  Spring 2026 &amp; Upcoming Exam Results · All Programs
                </p>
                <h3 className="text-xl sm:text-2xl font-bold font-serif text-slate-950">
                  Searchable AIOU Results Directory
                </h3>
                <p className="text-xs text-slate-600">
                  Filter by degree level or search any program to open CMS, general result inquiry, or view its official Urdu notice poster.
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
                  placeholder="Search BS, Matric, FA, BA, ADP, PGD, MA, MSc, B.Ed, MPhil..."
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
                    { key: 'bs', label: 'BS' },
                    { key: 'matric-fa', label: 'Matric / FA' },
                    { key: 'ba-adp', label: 'BA / AD' },
                    { key: 'pgd-higher', label: 'PGD / MA / MPhil' },
                    { key: 'bed', label: 'B.Ed' },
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
                    {res.posterUrl && (
                      <button
                        type="button"
                        onClick={() =>
                          setZoomedPoster({
                            title: `${res.programTitle} — ${res.semester}`,
                            subtitle: res.checkNote,
                            imageUrl: res.posterUrl!,
                            downloadName: `AIOU-${res.id}.jpg`,
                            portalUrl: res.portalUrl,
                            portalLabel: 'Check on CMS',
                          })
                        }
                        className="min-h-[38px] px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-semibold rounded-lg inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
                      >
                        <ZoomIn className="w-3.5 h-3.5" />
                        <span>View Poster</span>
                      </button>
                    )}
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
            Need Help Applying on FMBP / CMS or Checking Your Result?
          </h3>
          <p className="text-xs sm:text-sm text-emerald-100">
            Educare Help Desk assists with online admission forms, fee challans, CMS password recovery, result printouts, and LMS uploads.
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
              {selectedNotice.posterUrl && (
                <button
                  type="button"
                  onClick={() =>
                    setZoomedPoster({
                      title: selectedNotice.title,
                      subtitle: selectedNotice.dateLabel,
                      imageUrl: selectedNotice.posterUrl!,
                      downloadName: `${selectedNotice.id}.jpg`,
                      portalUrl: selectedNotice.primaryUrl,
                      portalLabel: selectedNotice.primaryLabel,
                    })
                  }
                  className="block w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100 cursor-zoom-in"
                >
                  <img
                    src={selectedNotice.posterUrl}
                    alt={selectedNotice.title}
                    referrerPolicy="no-referrer"
                    className="w-full max-h-64 object-contain"
                  />
                </button>
              )}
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

      {/* ===== FULL-SCREEN POSTER LIGHTBOX ZOOM MODAL ===== */}
      {zoomedPoster && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomedPoster.title}
          className="fixed inset-0 z-[60] bg-slate-950/90 flex flex-col p-3 sm:p-5"
          onClick={() => setZoomedPoster(null)}
        >
          <div
            className="flex flex-wrap items-center justify-between gap-3 pb-3 text-white max-w-6xl w-full mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <h3 className="text-sm sm:text-base font-bold truncate">{zoomedPoster.title}</h3>
              <p className="text-xs text-slate-300 truncate">{zoomedPoster.subtitle}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <a
                href={zoomedPoster.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[38px] px-3.5 py-1.5 bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold rounded-lg inline-flex items-center gap-1.5"
              >
                <span>{zoomedPoster.portalLabel}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={zoomedPoster.imageUrl}
                download={zoomedPoster.downloadName}
                className="min-h-[38px] px-3.5 py-1.5 bg-emerald-800 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg inline-flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download JPG</span>
              </a>
              <button
                type="button"
                onClick={() => setZoomedPoster(null)}
                aria-label="Close zoomed poster"
                className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg bg-slate-800 hover:bg-slate-700 text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div
            className="flex-1 min-h-0 overflow-auto flex items-start justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={zoomedPoster.imageUrl}
              alt={zoomedPoster.title}
              referrerPolicy="no-referrer"
              className="max-w-full w-auto h-auto rounded-xl bg-white shadow-2xl border border-slate-700"
            />
          </div>
        </div>
      )}
    </section>
  );
};

import React, { useState, useMemo, useEffect, useCallback } from 'react';
import {
  PAKISTAN_JOB_UPDATES,
  PUNJAB_GOV_NOTIFICATIONS,
  PUNJAB_JOB_PORTAL_DIRECT_LINKS,
  JobItem,
  PunjabGovNotification
} from '../data/jobData';
import { CM_PUNJAB_SCHEMES, STUDENT_SCHOLARSHIPS } from '../data/schemesAndScholarshipsData';
import { PEF_PROGRAMS } from '../data/pefData';
import { HELPDESK_PHONE, HELPDESK_WHATSAPP } from '../data/aiouData';
import { safeCopyToClipboard } from '../utils/clipboard';
import { ShareButton } from './ShareButton';
import { CmPunjabSchemesView } from './CmPunjabSchemesView';
import { StudentScholarshipsView } from './StudentScholarshipsView';
import { PefPortalView } from './PefPortalView';
import {
  Briefcase,
  Search,
  Filter,
  ExternalLink,
  Calendar,
  MapPin,
  GraduationCap,
  DollarSign,
  Clock,
  CheckCircle2,
  FileText,
  ChevronRight,
  MessageCircle,
  Phone,
  Sparkles,
  X,
  UserCheck,
  ShieldAlert,
  FileCheck,
  Copy,
  Check,
  Building2,
  Award,
  AlertCircle,
  BookOpen,
  Info,
  Layers,
  ChevronDown,
  ChevronUp,
  School,
  Keyboard,
  Maximize2,
  Download,
  RefreshCw,
  Ticket,
  ClipboardList,
  MailCheck,
  Link2
} from 'lucide-react';

interface LivePunjabJobTrackerItem {
  id: string;
  updateType: string;
  title: string;
  department: string;
  advertisementNo: string;
  startDate: string;
  closingDate: string;
  criteriaSummary: string;
  testInfo: string;
  resultInfo: string;
  rollNoSlipInfo: string;
  callLetterInfo: string;
  applyUrl: string;
  rollNoSlipUrl: string;
  resultUrl: string;
  callLetterUrl: string;
  isUrgent?: boolean;
}

export interface JobsPortalProps {
  initialTab?: 'jobs' | 'schemes' | 'scholarships' | 'pef' | 'notifications';
  onNavigateTab?: (tab: string) => void;
}

export const JobsPortal: React.FC<JobsPortalProps> = ({ initialTab = 'jobs', onNavigateTab }) => {
  const [activeMainTab, setActiveMainTab] = useState<'jobs' | 'schemes' | 'scholarships' | 'pef' | 'notifications'>(initialTab);

  useEffect(() => {
    if (initialTab) {
      setActiveMainTab(initialTab);
    }
  }, [initialTab]);

  // Jobs Filter State
  const [selectedJobCategory, setSelectedJobCategory] = useState<string>('All');
  const [selectedJobRegion, setSelectedJobRegion] = useState<string>('All');
  const [jobSearchQuery, setJobSearchQuery] = useState<string>('');
  const [selectedJobModal, setSelectedJobModal] = useState<JobItem | null>(null);
  const [isCvPosterZoomOpen, setIsCvPosterZoomOpen] = useState<boolean>(false);

  // Live Punjab Jobs Tracker State (Advertisements, Test Dates, Roll No. Slips, Results, Call Letters)
  const [liveTrackerFilter, setLiveTrackerFilter] = useState<string>('All');
  const [liveTrackerItems, setLiveTrackerItems] = useState<LivePunjabJobTrackerItem[]>([]);
  const [liveJobsSources, setLiveJobsSources] = useState<Array<{ title: string; uri: string }>>([]);
  const [isLoadingLiveJobs, setIsLoadingLiveJobs] = useState<boolean>(false);
  const [liveJobsTimestamp, setLiveJobsTimestamp] = useState<string>('');
  const [showAllDirectPortals, setShowAllDirectPortals] = useState<boolean>(true);

  const fetchLiveJobUpdates = useCallback(async (category = 'All', query = '', forceFresh = false) => {
    setIsLoadingLiveJobs(true);
    try {
      const res = await fetch('/api/jobs/latest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ category, query, forceFresh })
      });
      if (!res.ok) throw new Error('Failed to load live job updates');
      const data = await res.json();
      if (Array.isArray(data.items)) {
        setLiveTrackerItems(data.items);
      }
      if (Array.isArray(data.searchSources)) {
        setLiveJobsSources(data.searchSources);
      }
      if (data.timestamp) {
        setLiveJobsTimestamp(data.timestamp);
      }
    } catch (err) {
      console.warn('Live jobs tracker fetch notice:', err);
    } finally {
      setIsLoadingLiveJobs(false);
    }
  }, []);

  useEffect(() => {
    if (activeMainTab === 'jobs' && liveTrackerItems.length === 0) {
      fetchLiveJobUpdates('All', '');
    }
  }, [activeMainTab, liveTrackerItems.length, fetchLiveJobUpdates]);

  useEffect(() => {
    if (!isCvPosterZoomOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsCvPosterZoomOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCvPosterZoomOpen]);

  // Notification Filter State
  const [selectedNotifCategory, setSelectedNotifCategory] = useState<string>('All');
  const [notifSearchQuery, setNotifSearchQuery] = useState<string>('');
  const [expandedNotifId, setExpandedNotifId] = useState<string | null>('notif-pbcc-2027');
  const [copiedNotifId, setCopiedNotifId] = useState<string | null>(null);

  const jobCategories = [
    'All',
    'Punjab (PPSC)',
    'Educators / Teaching',
    'Punjab Police & Rescue',
    'Punjab Health & IT',
    'Punjab Education Foundation (PEF)',
    'Federal (FPSC)',
    'General Gov',
    'AIOU Tutor'
  ];

  const jobRegions = [
    'All',
    'Punjab',
    'Federal',
    'All Pakistan',
    'AIOU Special'
  ];

  const notifCategories = [
    'All',
    'PBCC & Board Schedules',
    'Exams, Results & Postponements',
    'HEC & University Policies',
    'Admissions & Online Registration',
    'Recruitment & Age Relaxation',
    'Student Schemes & Scholarships',
    'Pay & Allowances',
    'Teacher Policies & SIS',
    'Leaves & Holidays',
    'Service Regularization',
    'Minority & Disability Quota',
    'PPSC & Testing Policies'
  ];

  const quickJobSearches = [
    'PEF (QAO/MEO)',
    'Educators BS-14',
    'Police (10k Posts)',
    'Charge Nurses BS-16',
    'Special Education JSET',
    'PLRA (SCO BS-14)',
    'FIA BS-14/16/17',
    'State Bank (SBOTS)',
    'WAPDA & DISCOs',
    'Junior Clerk',
    'College Lecturer',
    'Police SI',
    'Punjab Food (FSO)',
    'NADRA DEO',
    'AIOU Tutor',
    'Rescue 1122',
    'Irrigation Sub-Eng',
    'Pakistan Railways'
  ];

  const quickNotifSearches = [
    'PBCC',
    'Postpone Alert',
    'HEC',
    'Online Registration',
    'Result Gazette',
    'Winter Vacations',
    'Age Relaxation',
    'Honhaar Scholarship',
    'e-Transfer SIS',
    '25% Allowance'
  ];

  // Filtered Jobs
  const filteredJobs = useMemo(() => {
    return PAKISTAN_JOB_UPDATES.filter((job) => {
      const matchesCat =
        selectedJobCategory === 'All' ||
        job.category.toLowerCase() === selectedJobCategory.toLowerCase();

      const matchesRegion =
        selectedJobRegion === 'All' ||
        job.region.toLowerCase() === selectedJobRegion.toLowerCase();

      const q = jobSearchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.department.toLowerCase().includes(q) ||
        job.advertisementNo.toLowerCase().includes(q) ||
        job.qualification.toLowerCase().includes(q) ||
        job.region.toLowerCase().includes(q) ||
        job.payScale.toLowerCase().includes(q) ||
        job.testStatus.toLowerCase().includes(q) ||
        job.resultStatus.toLowerCase().includes(q) ||
        job.callLetterStatus.toLowerCase().includes(q) ||
        job.description.toLowerCase().includes(q);

      return matchesCat && matchesRegion && matchesSearch;
    });
  }, [selectedJobCategory, selectedJobRegion, jobSearchQuery]);

  // Filtered Notifications
  const filteredNotifications = useMemo(() => {
    return PUNJAB_GOV_NOTIFICATIONS.filter((notif) => {
      const matchesCat =
        selectedNotifCategory === 'All' ||
        notif.category.toLowerCase() === selectedNotifCategory.toLowerCase();

      const q = notifSearchQuery.toLowerCase().trim();
      const tagsText = notif.tags.join(' ').toLowerCase();
      const matchesSearch =
        !q ||
        notif.title.toLowerCase().includes(q) ||
        notif.notificationNumber.toLowerCase().includes(q) ||
        notif.department.toLowerCase().includes(q) ||
        notif.summary.toLowerCase().includes(q) ||
        notif.applicableTo.toLowerCase().includes(q) ||
        tagsText.includes(q);

      return matchesCat && matchesSearch;
    });
  }, [selectedNotifCategory, notifSearchQuery]);

  const handleCopyNotification = async (notif: PunjabGovNotification) => {
    const textToCopy = `📌 GOVT OF PUNJAB OFFICIAL NOTIFICATION\nRef: ${notif.notificationNumber}\nDepartment: ${notif.department}\nDate: ${notif.dateIssued}\n\nTitle: ${notif.title}\n\nSummary:\n${notif.summary}\n\nKey Directives:\n${notif.keyDirectives.map((d, i) => `${i + 1}. ${d}`).join('\n')}\n\nApplicable To: ${notif.applicableTo}\n\nShared via Educare Student Help Desk (03451291610)`;
    
    await safeCopyToClipboard(textToCopy);
    setCopiedNotifId(notif.id);
    setTimeout(() => setCopiedNotifId(null), 2500);
  };

  const getCategoryBadgeColor = (cat: string) => {
    switch (cat) {
      case 'PBCC & Board Schedules':
        return 'bg-amber-100 text-amber-950 border-amber-300';
      case 'HEC & University Policies':
        return 'bg-indigo-100 text-indigo-950 border-indigo-300';
      case 'Exams, Results & Postponements':
        return 'bg-rose-100 text-rose-950 border-rose-300';
      case 'Admissions & Online Registration':
        return 'bg-teal-100 text-teal-950 border-teal-300';
      case 'Recruitment & Age Relaxation':
        return 'bg-emerald-100 text-emerald-950 border-emerald-300';
      case 'Student Schemes & Scholarships':
        return 'bg-amber-100 text-amber-950 border-amber-300';
      case 'Pay & Allowances':
        return 'bg-indigo-100 text-indigo-950 border-indigo-300';
      case 'Teacher Policies & SIS':
        return 'bg-teal-100 text-teal-950 border-teal-300';
      case 'Leaves & Holidays':
        return 'bg-purple-100 text-purple-950 border-purple-300';
      case 'Service Regularization':
        return 'bg-rose-100 text-rose-950 border-rose-300';
      case 'Minority & Disability Quota':
        return 'bg-emerald-100 text-emerald-950 border-emerald-300';
      case 'PPSC & Testing Policies':
        return 'bg-cyan-100 text-cyan-950 border-cyan-300';
      default:
        return 'bg-slate-100 text-slate-900 border-slate-300';
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Banner */}
      <div
        className="bg-gradient-to-br from-emerald-950 via-slate-900 to-indigo-950 bg-emerald-950 text-white rounded-3xl p-6 sm:p-10 shadow-xl border-2 border-emerald-700 space-y-6"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 bg-amber-400 text-slate-950 font-extrabold text-xs uppercase tracking-wider px-3.5 py-1 rounded-lg shadow-xs">
              <Briefcase className="w-4 h-4 text-slate-950" />
              <span>All Punjab Jobs, Tests, Slips, Results &amp; Notifications (Dec 2026 – Jan 2027)</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold font-serif text-white tracking-tight">
              Punjab Jobs Updates, Criteria, Dates, Roll No. Slips &amp; Call Letters
            </h1>
            <p className="text-emerald-100/90 text-xs sm:text-sm max-w-3xl leading-relaxed">
              Updated December 2026 – January 2027 Punjab &amp; Federal job tracker with Advertisement Numbers, Opening &amp; Closing Dates, Eligibility Criteria, Written Test Dates, Roll Number Slips, Results, Interview Call Letters, and direct official links.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col gap-2 shrink-0">
            <ShareButton variant="amber" />
            <a
              href={`https://wa.me/${HELPDESK_WHATSAPP}?text=${encodeURIComponent('Hello Educare Help Desk (03451291610), I need online job apply assistance and notification verification.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs sm:text-sm border border-emerald-500 transition-all flex items-center justify-center gap-2 shadow-md"
            >
              <MessageCircle className="w-4 h-4 text-emerald-200" />
              <span>Job Apply & Desk Support</span>
            </a>
          </div>
        </div>

        {/* Main Section Navigation Switcher */}
        <div className="pt-4 border-t border-emerald-800/80 flex flex-wrap gap-2.5">
          <button
            onClick={() => setActiveMainTab('jobs')}
            className={`px-4 py-2.5 rounded-2xl font-extrabold text-xs sm:text-sm flex items-center gap-2 transition-all border ${
              activeMainTab === 'jobs'
                ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-md ring-2 ring-amber-300/40'
                : 'bg-emerald-900/60 hover:bg-emerald-800 text-white border-emerald-700/80'
            }`}
          >
            <Briefcase className="w-4 h-4" />
            <span>Jobs ({PAKISTAN_JOB_UPDATES.length})</span>
          </button>

          <button
            onClick={() => setActiveMainTab('schemes')}
            className={`px-4 py-2.5 rounded-2xl font-extrabold text-xs sm:text-sm flex items-center gap-2 transition-all border ${
              activeMainTab === 'schemes'
                ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-md ring-2 ring-amber-300/40'
                : 'bg-emerald-900/60 hover:bg-emerald-800 text-white border-emerald-700/80'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>CM Punjab Schemes ({CM_PUNJAB_SCHEMES.length})</span>
          </button>

          <button
            onClick={() => setActiveMainTab('scholarships')}
            className={`px-4 py-2.5 rounded-2xl font-extrabold text-xs sm:text-sm flex items-center gap-2 transition-all border ${
              activeMainTab === 'scholarships'
                ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-md ring-2 ring-amber-300/40'
                : 'bg-emerald-900/60 hover:bg-emerald-800 text-white border-emerald-700/80'
            }`}
          >
            <GraduationCap className="w-4 h-4 text-emerald-300" />
            <span>Scholarships ({STUDENT_SCHOLARSHIPS.length})</span>
          </button>

          <button
            onClick={() => setActiveMainTab('pef')}
            className={`px-4 py-2.5 rounded-2xl font-extrabold text-xs sm:text-sm flex items-center gap-2 transition-all border ${
              activeMainTab === 'pef'
                ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-md ring-2 ring-amber-300/40'
                : 'bg-emerald-900/60 hover:bg-emerald-800 text-white border-emerald-700/80'
            }`}
          >
            <School className="w-4 h-4 text-teal-300" />
            <span>PEF Updates ({PEF_PROGRAMS.length})</span>
          </button>

          <button
            onClick={() => setActiveMainTab('notifications')}
            className={`px-4 py-2.5 rounded-2xl font-extrabold text-xs sm:text-sm flex items-center gap-2 transition-all border ${
              activeMainTab === 'notifications'
                ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-md ring-2 ring-amber-300/40'
                : 'bg-emerald-900/60 hover:bg-emerald-800 text-white border-emerald-700/80'
            }`}
          >
            <FileCheck className="w-4 h-4" />
            <span>Govt Notifications ({PUNJAB_GOV_NOTIFICATIONS.length})</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: ACTIVE JOBS IN PUNJAB & PAKISTAN */}
      {activeMainTab === 'jobs' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Live Punjab Jobs Update Center: Advertisements, Dates, Test, Roll No. Slips, Results, Call Letters & Direct Links */}
          <section
            aria-label="Punjab Jobs Live Tracker and Direct Portal Links"
            className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden"
          >
            <div className="bg-slate-900 text-white px-5 py-4 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-800">
              <div className="space-y-1">
                <h2 className="text-base sm:text-lg font-extrabold font-serif text-white flex items-center gap-2">
                  <ClipboardList className="w-5 h-5 text-amber-400 shrink-0" />
                  <span>Punjab Jobs Tracker — Ads, Dates, Tests, Roll No. Slips, Results &amp; Call Letters</span>
                </h2>
                <p className="text-xs text-slate-300">
                  Live status board &amp; direct official portals for PPSC, Punjab Police, SED/PEF Educators, Rescue 1122, Health, FPSC &amp; AIOU.
                  {liveJobsTimestamp ? (
                    <span className="ml-2 text-amber-300 font-mono text-[11px] tabular-nums">
                      Synced: {new Date(liveJobsTimestamp).toLocaleDateString('en-PK', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  ) : null}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowAllDirectPortals((prev) => !prev)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-100 font-bold text-xs px-3 py-2 rounded-xl border border-slate-700 whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer"
                >
                  <Link2 className="w-3.5 h-3.5 text-amber-400" />
                  <span>{showAllDirectPortals ? 'Hide Quick Links' : 'Show Official Links'}</span>
                </button>
                <button
                  type="button"
                  disabled={isLoadingLiveJobs}
                  onClick={() => fetchLiveJobUpdates(liveTrackerFilter, jobSearchQuery, true)}
                  className="bg-amber-400 hover:bg-amber-300 disabled:opacity-60 text-slate-950 font-extrabold text-xs px-3.5 py-2 rounded-xl whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isLoadingLiveJobs ? 'animate-spin' : ''}`} />
                  <span>{isLoadingLiveJobs ? 'Syncing...' : 'Refresh Live Updates'}</span>
                </button>
              </div>
            </div>

            {/* Direct Official Links Table (Apply, Roll No. Slip, Result, Interview Call Letter) */}
            {showAllDirectPortals && (
              <div className="p-4 sm:p-5 bg-slate-50 border-b border-slate-200">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                    Direct Official Punjab &amp; Testing Portals (1-Click Apply · Roll No. Slip · Result · Call Letter)
                  </span>
                  <span className="text-[11px] font-semibold text-emerald-800 hidden sm:inline">
                    Verified Official Domains Only
                  </span>
                </div>
                <div className="overflow-x-auto bg-white rounded-2xl border border-slate-200">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-100 text-slate-700 border-b border-slate-200 font-extrabold">
                        <th className="py-2.5 px-3">Department / Authority</th>
                        <th className="py-2.5 px-3 hidden md:table-cell">Current Status</th>
                        <th className="py-2.5 px-3 text-right">Official Links</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {PUNJAB_JOB_PORTAL_DIRECT_LINKS.map((portal) => (
                        <tr key={portal.id} className="hover:bg-emerald-50/40 transition-colors">
                          <td className="py-2.5 px-3">
                            <div className="font-bold text-slate-900">{portal.authority}</div>
                            <div className="text-[11px] text-slate-500">{portal.scope}</div>
                          </td>
                          <td className="py-2.5 px-3 hidden md:table-cell font-medium text-emerald-800">
                            {portal.statusNote}
                          </td>
                          <td className="py-2.5 px-3">
                            <div className="flex flex-wrap items-center justify-end gap-1.5">
                              <a
                                href={portal.applyUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-amber-300 font-bold text-[11px] whitespace-nowrap shrink-0 inline-flex items-center gap-1"
                              >
                                <span>Apply / Ads</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                              <a
                                href={portal.rollNoSlipUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-2.5 py-1 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-[11px] whitespace-nowrap shrink-0 inline-flex items-center gap-1"
                              >
                                <Ticket className="w-3 h-3 text-amber-300" />
                                <span>Roll No. Slip</span>
                              </a>
                              <a
                                href={portal.resultUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-2.5 py-1 rounded-lg bg-indigo-700 hover:bg-indigo-800 text-white font-bold text-[11px] whitespace-nowrap shrink-0 inline-flex items-center gap-1"
                              >
                                <Award className="w-3 h-3 text-indigo-200" />
                                <span>Result</span>
                              </a>
                              <a
                                href={portal.callLetterUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-2.5 py-1 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-[11px] whitespace-nowrap shrink-0 inline-flex items-center gap-1"
                              >
                                <MailCheck className="w-3 h-3" />
                                <span>Call Letter</span>
                              </a>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Tracker Filter Strip & Live Cards */}
            <div className="p-4 sm:p-5 space-y-4">
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                {['All', 'Advertisement', 'Test Dates', 'Roll No. Slips', 'Results', 'Call Letters'].map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => {
                      setLiveTrackerFilter(tab);
                      fetchLiveJobUpdates(tab, jobSearchQuery);
                    }}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors border cursor-pointer ${
                      liveTrackerFilter === tab
                        ? 'bg-emerald-800 text-white border-emerald-900'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
                    }`}
                  >
                    {tab === 'All' ? 'All Live Updates' : tab}
                  </button>
                ))}
              </div>

              {isLoadingLiveJobs && liveTrackerItems.length === 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {[1, 2, 3, 4].map((n) => (
                    <div key={n} className="h-36 rounded-2xl border border-slate-200 bg-slate-50 animate-pulse p-4" />
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {liveTrackerItems.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 flex flex-col justify-between gap-3"
                    >
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                          <span className="font-extrabold uppercase tracking-wide text-emerald-900">
                            {item.updateType} · <span className="font-mono tabular-nums text-slate-700">{item.advertisementNo}</span>
                          </span>
                          <span className="font-mono tabular-nums font-bold text-amber-800">
                            {item.startDate} &rarr; {item.closingDate}
                          </span>
                        </div>

                        <h3 className="text-sm font-bold font-serif text-slate-900 leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-[11px] font-semibold text-slate-600">{item.department}</p>

                        <div className="bg-white rounded-xl border border-slate-200 p-2.5 space-y-1.5 text-[11px] text-slate-700">
                          <div>
                            <span className="font-bold text-slate-900">Criteria: </span>
                            <span>{item.criteriaSummary}</span>
                          </div>
                          <div>
                            <span className="font-bold text-slate-900">Test: </span>
                            <span>{item.testInfo}</span>
                          </div>
                          <div>
                            <span className="font-bold text-slate-900">Roll No. Slip: </span>
                            <span>{item.rollNoSlipInfo}</span>
                          </div>
                          <div>
                            <span className="font-bold text-slate-900">Result: </span>
                            <span>{item.resultInfo}</span>
                          </div>
                          <div>
                            <span className="font-bold text-slate-900">Call Letter: </span>
                            <span>{item.callLetterInfo}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-slate-200">
                        <a
                          href={item.applyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-amber-300 font-bold text-[11px] whitespace-nowrap shrink-0 inline-flex items-center gap-1"
                        >
                          <span>Apply / Adv</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                        <a
                          href={item.rollNoSlipUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-[11px] whitespace-nowrap shrink-0 inline-flex items-center gap-1"
                        >
                          <Ticket className="w-3 h-3 text-amber-300" />
                          <span>Roll No. Slip</span>
                        </a>
                        <a
                          href={item.resultUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-1.5 rounded-lg bg-indigo-700 hover:bg-indigo-800 text-white font-bold text-[11px] whitespace-nowrap shrink-0 inline-flex items-center gap-1"
                        >
                          <Award className="w-3 h-3" />
                          <span>Result</span>
                        </a>
                        <a
                          href={item.callLetterUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-[11px] whitespace-nowrap shrink-0 inline-flex items-center gap-1"
                        >
                          <MailCheck className="w-3 h-3" />
                          <span>Call Letter</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {liveJobsSources.length > 0 && (
                <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
                  <span className="font-bold text-slate-700">Verified Official Sources:</span>
                  {liveJobsSources.map((src, i) => (
                    <a
                      key={i}
                      href={src.uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-800 hover:underline font-semibold inline-flex items-center gap-1"
                    >
                      <span>{src.title}</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Search & Filter Bar */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              {/* Search Box */}
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
                <input
                  id="punjab-job-search-input"
                  type="text"
                  value={jobSearchQuery}
                  onChange={(e) => setJobSearchQuery(e.target.value)}
                  placeholder="Search jobs, Adv No., criteria, test, roll slip, call letter e.g. 'Adv. 28/2026', 'Educators', 'Police', 'Junior Clerk'..."
                  className="w-full bg-slate-50 border border-slate-300 rounded-2xl pl-11 pr-10 py-3 text-base sm:text-sm font-medium text-slate-900 focus:ring-2 focus:ring-emerald-600 focus:outline-none shadow-inner"
                />
                {jobSearchQuery && (
                  <button
                    onClick={() => setJobSearchQuery('')}
                    className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-600 p-0.5 rounded-full hover:bg-slate-200"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Reset Action */}
              {(jobSearchQuery || selectedJobCategory !== 'All' || selectedJobRegion !== 'All') && (
                <button
                  onClick={() => {
                    setJobSearchQuery('');
                    setSelectedJobCategory('All');
                    setSelectedJobRegion('All');
                  }}
                  className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-2xl border border-slate-300 transition-colors shrink-0 whitespace-nowrap"
                >
                  Clear Filters
                </button>
              )}
            </div>

            {/* Quick Keyword Chips */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
              <span className="text-slate-400 uppercase tracking-wider text-[10px] font-bold shrink-0">
                Popular Searches:
              </span>
              {quickJobSearches.map((kw) => (
                <button
                  key={kw}
                  onClick={() => setJobSearchQuery(kw)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold shrink-0 whitespace-nowrap transition-all border ${
                    jobSearchQuery.toLowerCase() === kw.toLowerCase()
                      ? 'bg-emerald-800 text-white border-emerald-900 shadow-xs'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
                  }`}
                >
                  {kw}
                </button>
              ))}
            </div>

            {/* Region Filter Row */}
            <div className="flex items-center gap-1.5 overflow-x-auto pt-2 border-t border-slate-100 scrollbar-none text-xs font-bold">
              <span className="text-slate-400 uppercase tracking-wider text-[10px] shrink-0 mr-1 flex items-center gap-1">
                <MapPin className="w-3 h-3 text-emerald-700" />
                Region:
              </span>
              {jobRegions.map((reg) => (
                <button
                  key={reg}
                  onClick={() => setSelectedJobRegion(reg)}
                  className={`px-3 py-1.5 rounded-xl transition-all shrink-0 whitespace-nowrap text-xs ${
                    selectedJobRegion === reg
                      ? 'bg-amber-400 text-slate-950 font-black shadow-xs ring-1 ring-amber-400'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'
                  }`}
                >
                  {reg === 'All' ? 'All Regions' : reg}
                </button>
              ))}
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pt-2 border-t border-slate-100 scrollbar-none text-xs font-bold">
              <span className="text-slate-400 uppercase tracking-wider text-[10px] shrink-0 mr-1 flex items-center gap-1">
                <Filter className="w-3 h-3" />
                Category:
              </span>
              {jobCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedJobCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-xl transition-all shrink-0 whitespace-nowrap text-xs ${
                    selectedJobCategory === cat
                      ? 'bg-emerald-800 text-white font-black shadow-xs'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Typing Speed Test Banner for Junior Clerk & DEO Applicants */}
          <div className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 text-white p-4 sm:p-5 rounded-3xl border-2 border-amber-400/80 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center font-black shrink-0 shadow-sm">
                <Keyboard className="w-5 h-5" />
              </div>
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="bg-amber-400 text-slate-950 font-black text-[9px] uppercase px-2 py-0.5 rounded">
                    Clerical Exam Prep
                  </span>
                  <span className="text-xs font-bold text-emerald-200">
                    PPSC Junior Clerk &amp; DEO Typing Speed Test
                  </span>
                </div>
                <p className="text-xs text-slate-300">
                  Practice 1-min &amp; 5-min official passages with touch-typing Home Row notes to reach 30+ to 45+ WPM.
                </p>
              </div>
            </div>

            {onNavigateTab && (
              <button
                onClick={() => onNavigateTab('typing-test')}
                className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs px-4 py-2.5 rounded-xl transition-all shadow-md shrink-0 whitespace-nowrap flex items-center justify-center gap-1.5"
              >
                <span>Launch Typing Speed Test</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Jobs Count Info */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-600 px-1">
            <span className="tabular-nums">
              Showing {filteredJobs.length} of {PAKISTAN_JOB_UPDATES.length} Active Punjab &amp; Federal Job Advertisements
            </span>
            <span className="text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200">
              Includes Adv No. · Start/Last Dates · Test · Slips · Results · Call Letters
            </span>
          </div>

          {/* Job Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.length === 0 ? (
              <div className="col-span-full text-center py-12 bg-white rounded-3xl border-2 border-dashed border-slate-300 space-y-3 p-6">
                <AlertCircle className="w-10 h-10 text-amber-500 mx-auto" />
                <p className="text-sm font-bold text-slate-800">
                  No job vacancies found matching "{jobSearchQuery}".
                </p>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  Looking for a specific post or departmental vacancy? Ask Educare Help Desk directly on WhatsApp.
                </p>
                <button
                  onClick={() => {
                    setJobSearchQuery('');
                    setSelectedJobCategory('All');
                    setSelectedJobRegion('All');
                  }}
                  className="bg-emerald-800 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-xs"
                >
                  Reset Job Filters
                </button>
              </div>
            ) : (
              filteredJobs.map((job) => (
                <div
                  key={job.id}
                  id={`job-card-${job.id}`}
                  className="bg-white rounded-3xl border border-slate-200 hover:border-emerald-600 shadow-xs hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group"
                >
                  {/* Card Header */}
                  <div className="p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2 text-[11px] border-b border-slate-100 pb-2">
                      <span className="font-mono font-bold text-emerald-900 tabular-nums truncate">
                        {job.advertisementNo}
                      </span>
                      <span className="font-semibold text-slate-600 whitespace-nowrap shrink-0">
                        {job.region} · {job.category}
                      </span>
                    </div>

                    <h3 className="text-base font-bold font-serif text-slate-900 group-hover:text-emerald-800 transition-colors leading-snug">
                      {job.title}
                    </h3>

                    <p className="text-xs font-semibold text-slate-500">
                      {job.department}
                    </p>

                    {/* Structured Dates & Key Criteria */}
                    <div className="grid grid-cols-2 gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-200 text-[11px] font-mono tabular-nums">
                      <div>
                        <span className="text-slate-500 font-sans block text-[10px]">Start Date</span>
                        <span className="font-bold text-slate-900">{job.startDate}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 font-sans block text-[10px]">Last / Closing Date</span>
                        <span className="font-extrabold text-rose-700">{job.lastDate}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 font-sans block text-[10px]">Vacancies</span>
                        <span className="font-bold text-slate-900 line-clamp-1">{job.vacancies}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 font-sans block text-[10px]">Challan Fee</span>
                        <span className="font-bold text-emerald-800 line-clamp-1">{job.challanFee}</span>
                      </div>
                    </div>

                    <div className="space-y-1.5 text-xs text-slate-700">
                      <div className="flex items-start gap-2">
                        <GraduationCap className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold text-slate-900">Criteria: </span>
                          <span className="text-slate-700">{job.qualification} ({job.ageLimit})</span>
                        </div>
                      </div>

                      <div className="flex items-start gap-2">
                        <DollarSign className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold text-slate-900">Pay Scale: </span>
                          <span className="text-slate-700">{job.payScale}</span>
                        </div>
                      </div>

                      <div className="bg-emerald-50/70 border border-emerald-100 rounded-xl p-2.5 text-[11px] space-y-1">
                        <div>
                          <span className="font-bold text-slate-900">Test: </span>
                          <span className="text-slate-700">{job.testStatus}</span>
                        </div>
                        <div>
                          <span className="font-bold text-slate-900">Result: </span>
                          <span className="text-slate-700">{job.resultStatus}</span>
                        </div>
                        <div>
                          <span className="font-bold text-slate-900">Call Letter: </span>
                          <span className="text-slate-700">{job.callLetterStatus}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer Actions & Direct Official Links */}
                  <div className="bg-slate-50 p-4 border-t border-slate-200 space-y-2">
                    <div className="grid grid-cols-3 gap-1.5 text-[11px]">
                      <a
                        href={job.applyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-slate-900 hover:bg-slate-800 text-amber-300 font-bold py-1.5 px-2 rounded-lg text-center whitespace-nowrap flex items-center justify-center gap-1"
                      >
                        <span>Apply</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                      <a
                        href={job.rollNoSlipUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white hover:bg-emerald-50 text-emerald-900 border border-emerald-200 font-bold py-1.5 px-2 rounded-lg text-center whitespace-nowrap flex items-center justify-center gap-1"
                      >
                        <Ticket className="w-3 h-3 text-emerald-700" />
                        <span>Roll Slip</span>
                      </a>
                      <a
                        href={job.resultUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white hover:bg-indigo-50 text-indigo-900 border border-indigo-200 font-bold py-1.5 px-2 rounded-lg text-center whitespace-nowrap flex items-center justify-center gap-1"
                      >
                        <Award className="w-3 h-3 text-indigo-700" />
                        <span>Result</span>
                      </a>
                    </div>

                    <button
                      onClick={() => setSelectedJobModal(job)}
                      className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-2.5 px-3 rounded-xl text-xs transition-all flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
                    >
                      <span>View Criteria, Dates, Call Letter &amp; Steps</span>
                      <ChevronRight className="w-4 h-4 text-amber-300" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* MS Word CV Preparation & Practical Computer Skills Showcase */}
          <section
            aria-label="Create Your First Professional CV in MS Word Guide"
            className="bg-white rounded-3xl border-2 border-indigo-200 shadow-sm overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              {/* Visual Poster Side */}
              <div className="lg:col-span-5 bg-slate-50 p-4 border-b lg:border-b-0 lg:border-r border-slate-200 relative group">
                <button
                  type="button"
                  onClick={() => setIsCvPosterZoomOpen(true)}
                  className="w-full block cursor-zoom-in relative overflow-hidden rounded-2xl border border-slate-200 bg-white"
                  aria-label="Zoom MS Word Professional CV Guide Poster"
                >
                  <img
                    src="/assets/aistudio/Educare_Help_Desk__Create_Your_CV_085ab821.png"
                    alt="Educare Help Desk Create Your First Professional CV in MS Word guide poster"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto max-h-[440px] object-contain mx-auto transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <span className="absolute bottom-2.5 right-2.5 bg-slate-950/85 text-white text-[11px] font-bold px-2.5 py-1.5 rounded-lg inline-flex items-center gap-1 shadow-md">
                    <Maximize2 className="w-3 h-3 text-amber-300" />
                    <span>Expand Guide</span>
                  </span>
                </button>
              </div>

              {/* Practical CV Checklist & Training CTA Side */}
              <div className="lg:col-span-7 p-6 sm:p-8 space-y-4">
                <div className="space-y-1.5">
                  <span className="text-xs font-bold text-indigo-800 block">
                    Job Readiness · Practical Computer Skills (Ali Town, Notak &amp; Online)
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold font-serif text-slate-950">
                    Create Your First Professional CV in MS Word
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Applying for govt or private jobs? Build a clean, readable Resume/CV using Microsoft Word with our step-by-step student checklist.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  {[
                    'Full Name & Verified Contact Details',
                    'Academic Degrees & Board/University Years',
                    'Computer Skills (MS Word, Excel, Typing)',
                    'Work Experience, Internships & Certificates',
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 font-semibold text-slate-800"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3.5 text-xs text-amber-950">
                  <strong>Today&apos;s Practice Task:</strong> Open MS Word on your Windows PC, format a clean CV with clear headings, and save it as <code className="font-mono font-bold bg-white px-1.5 py-0.5 rounded border border-amber-300">My_CV.docx</code>.
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => setIsCvPosterZoomOpen(true)}
                    className="min-h-[42px] px-4 py-2 bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-bold rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>View CV Poster HD</span>
                  </button>

                  <a
                    href="/assets/aistudio/Educare_Help_Desk__Create_Your_CV_085ab821.png"
                    download
                    className="min-h-[42px] px-4 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold rounded-xl border border-amber-500 inline-flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Poster</span>
                  </a>

                  {onNavigateTab && (
                    <button
                      type="button"
                      onClick={() => onNavigateTab('typing-test')}
                      className="min-h-[42px] px-4 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 text-xs font-bold rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Keyboard className="w-3.5 h-3.5" />
                      <span>Practice Typing Speed</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </section>

          {isCvPosterZoomOpen && (
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Create Your First Professional CV in MS Word HD Guide"
              className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-xs flex items-center justify-center p-2 sm:p-6"
              onClick={() => setIsCvPosterZoomOpen(false)}
            >
              <div
                className="bg-slate-900 border border-slate-700 rounded-3xl max-w-4xl w-full max-h-[92dvh] flex flex-col overflow-hidden shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between gap-3 text-white">
                  <h3 className="text-sm sm:text-base font-extrabold font-serif truncate">
                    Create Your First Professional CV in MS Word · Educare Guide
                  </h3>
                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href="/assets/aistudio/Educare_Help_Desk__Create_Your_CV_085ab821.png"
                      download
                      className="min-h-[40px] px-3 py-1.5 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-xl font-extrabold text-xs inline-flex items-center gap-1.5"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setIsCvPosterZoomOpen(false)}
                      className="min-h-[40px] min-w-[40px] bg-slate-800 hover:bg-slate-700 text-white rounded-xl flex items-center justify-center cursor-pointer"
                      aria-label="Close CV guide preview"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                <div className="flex-1 bg-slate-950 p-2 sm:p-4 overflow-auto flex items-center justify-center">
                  <img
                    src="/assets/aistudio/Educare_Help_Desk__Create_Your_CV_085ab821.png"
                    alt="Educare Help Desk Create Your First Professional CV in MS Word poster"
                    referrerPolicy="no-referrer"
                    className="max-w-full max-h-[75dvh] w-auto h-auto object-contain rounded-xl"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* VIEW 2: CM PUNJAB STUDENT SCHEMES */}
      {activeMainTab === 'schemes' && (
        <div className="animate-fadeIn">
          <CmPunjabSchemesView />
        </div>
      )}

      {/* VIEW 3: STUDENT SCHOLARSHIPS */}
      {activeMainTab === 'scholarships' && (
        <div className="animate-fadeIn">
          <StudentScholarshipsView />
        </div>
      )}

      {/* VIEW 4: PUNJAB EDUCATION FOUNDATION (PEF) */}
      {activeMainTab === 'pef' && (
        <div className="animate-fadeIn">
          <PefPortalView />
        </div>
      )}

      {/* VIEW 5: PUNJAB GOVERNMENT OFFICIAL NOTIFICATIONS */}
      {activeMainTab === 'notifications' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Notifications Search & Filter Bar */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              {/* Search Box */}
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
                <input
                  id="punjab-notif-search-input"
                  type="text"
                  value={notifSearchQuery}
                  onChange={(e) => setNotifSearchQuery(e.target.value)}
                  placeholder="Search notifications e.g. 'Age Relaxation', 'SORI', 'Honhaar', '25% Allowance', 'SIS e-Transfer', 'Regularization'..."
                  className="w-full bg-slate-50 border border-slate-300 rounded-2xl pl-11 pr-10 py-3 text-xs sm:text-sm font-medium text-slate-900 focus:ring-2 focus:ring-emerald-600 focus:outline-none shadow-inner"
                />
                {notifSearchQuery && (
                  <button
                    onClick={() => setNotifSearchQuery('')}
                    className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-600 p-0.5 rounded-full hover:bg-slate-200"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Reset Action */}
              {notifSearchQuery && (
                <button
                  onClick={() => {
                    setNotifSearchQuery('');
                    setSelectedNotifCategory('All');
                  }}
                  className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-2xl border border-slate-300 transition-colors shrink-0"
                >
                  Reset Filter
                </button>
              )}
            </div>

            {/* Quick Keyword Chips */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
              <span className="text-slate-400 uppercase tracking-wider text-[10px] font-bold shrink-0">
                Popular:
              </span>
              {quickNotifSearches.map((kw) => (
                <button
                  key={kw}
                  onClick={() => setNotifSearchQuery(kw)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold shrink-0 transition-all border ${
                    notifSearchQuery.toLowerCase() === kw.toLowerCase()
                      ? 'bg-emerald-800 text-white border-emerald-900'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
                  }`}
                >
                  {kw}
                </button>
              ))}
            </div>

            {/* Notification Category Filters */}
            <div className="flex items-center gap-1.5 overflow-x-auto pt-2 border-t border-slate-100 scrollbar-none text-xs font-bold">
              <span className="text-slate-400 uppercase tracking-wider text-[10px] shrink-0 mr-1 flex items-center gap-1">
                <Filter className="w-3 h-3" />
                Category:
              </span>
              {notifCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedNotifCategory(cat)}
                  className={`px-3.5 py-2 rounded-xl transition-all shrink-0 text-xs ${
                    selectedNotifCategory === cat
                      ? 'bg-emerald-800 text-white font-black shadow-xs'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Notifications Count Info */}
          <div className="flex items-center justify-between text-xs font-bold text-slate-600 px-1">
            <span>Showing {filteredNotifications.length} of {PUNJAB_GOV_NOTIFICATIONS.length} Gazetted Punjab Government Notifications</span>
            <span className="text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              Verified S&GAD & Departmental Circulars
            </span>
          </div>

          {/* Notification Cards List */}
          <div className="space-y-4">
            {filteredNotifications.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-3xl border-2 border-dashed border-slate-300 space-y-3 p-6">
                <AlertCircle className="w-10 h-10 text-amber-500 mx-auto" />
                <p className="text-sm font-bold text-slate-800">
                  No notifications found for "{notifSearchQuery}".
                </p>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  Need a copy of an official notification not listed here? Contact Educare Help Desk (03451291610) on WhatsApp.
                </p>
                <button
                  onClick={() => {
                    setNotifSearchQuery('');
                    setSelectedNotifCategory('All');
                  }}
                  className="bg-emerald-800 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-xs"
                >
                  Reset Notification Filters
                </button>
              </div>
            ) : (
              filteredNotifications.map((notif) => {
                const isExpanded = expandedNotifId === notif.id;

                return (
                  <div
                    key={notif.id}
                    id={`notif-${notif.id}`}
                    className={`bg-white rounded-3xl border transition-all overflow-hidden ${
                      isExpanded
                        ? 'border-emerald-600 shadow-md ring-1 ring-emerald-500/30'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {/* Header Row */}
                    <div
                      onClick={() => setExpandedNotifId(isExpanded ? null : notif.id)}
                      className="p-5 sm:p-6 cursor-pointer flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                    >
                      <div className="space-y-2 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-md border ${getCategoryBadgeColor(
                              notif.category
                            )}`}
                          >
                            {notif.category}
                          </span>

                          <span className="text-[11px] font-mono font-bold text-slate-700 bg-slate-100 px-2.5 py-0.5 rounded border border-slate-200">
                            {notif.notificationNumber}
                          </span>

                          <span className="text-[10px] font-bold text-slate-500 bg-slate-50 px-2 py-0.5 rounded border border-slate-200 flex items-center gap-1">
                            <Calendar className="w-3 h-3 text-slate-400" />
                            {notif.dateIssued}
                          </span>
                        </div>

                        <h3 className="text-base sm:text-lg font-bold font-serif text-slate-900 leading-snug">
                          {notif.title}
                        </h3>

                        <p className="text-xs font-medium text-slate-500">
                          {notif.department}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 self-end sm:self-start">
                        <div
                          className={`p-2 rounded-xl border transition-all ${
                            isExpanded
                              ? 'bg-emerald-800 text-amber-300 border-emerald-900'
                              : 'bg-slate-50 text-slate-500 border-slate-200'
                          }`}
                        >
                          {isExpanded ? (
                            <ChevronUp className="w-4 h-4" />
                          ) : (
                            <ChevronDown className="w-4 h-4" />
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Expandable Notification Body */}
                    {isExpanded && (
                      <div className="px-5 pb-6 sm:px-6 space-y-5 border-t border-slate-100 pt-5 bg-slate-50/40 animate-fadeIn text-xs text-slate-700">
                        {/* Summary Box */}
                        <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-1.5">
                          <span className="font-extrabold text-slate-900 text-xs flex items-center gap-1.5 uppercase tracking-wide">
                            <Info className="w-3.5 h-3.5 text-emerald-700" />
                            Notification Summary & Official Intent
                          </span>
                          <p className="text-slate-800 leading-relaxed font-medium">
                            {notif.summary}
                          </p>
                        </div>

                        {/* Key Directives List */}
                        <div className="space-y-2">
                          <span className="font-extrabold text-slate-900 text-xs flex items-center gap-1.5 uppercase tracking-wide">
                            <FileCheck className="w-3.5 h-3.5 text-amber-600" />
                            Key Clauses & Departmental Directives
                          </span>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                            {notif.keyDirectives.map((directive, dIdx) => (
                              <div
                                key={dIdx}
                                className="bg-white p-3 rounded-xl border border-slate-200 flex items-start gap-2 shadow-2xs"
                              >
                                <span className="w-5 h-5 rounded-full bg-emerald-800 text-amber-300 font-extrabold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                                  {dIdx + 1}
                                </span>
                                <span className="text-slate-800 font-medium leading-relaxed">
                                  {directive}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Scope of Application */}
                        <div className="bg-amber-50/70 p-3.5 rounded-2xl border border-amber-200/80 flex items-start gap-2.5">
                          <Award className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                          <div>
                            <span className="font-extrabold text-amber-950 text-[11px] block">
                              Applicability & Target Beneficiaries:
                            </span>
                            <span className="text-slate-700 text-xs">{notif.applicableTo}</span>
                          </div>
                        </div>

                        {/* Action Bar */}
                        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                          <div className="flex items-center gap-2">
                            {/* Copy Full Notification Details */}
                            <button
                              onClick={() => handleCopyNotification(notif)}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 font-bold border border-slate-200 shadow-2xs transition-all text-xs"
                            >
                              {copiedNotifId === notif.id ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                                  <span className="text-emerald-700">Copied Notification!</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5 text-slate-500" />
                                  <span>Copy Official Text</span>
                                </>
                              )}
                            </button>

                            {/* Tags */}
                            <div className="hidden sm:flex items-center gap-1">
                              {notif.tags.map((t, idx) => (
                                <span
                                  key={idx}
                                  className="text-[10px] text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200"
                                >
                                  #{t}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Direct WhatsApp Consultation */}
                          <a
                            href={`https://wa.me/${HELPDESK_WHATSAPP}?text=${encodeURIComponent(
                              `Hello Educare Help Desk (03451291610), I need verification / copy of Punjab Govt Notification:\n"${notif.title}" (Ref: ${notif.notificationNumber})`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-emerald-800 hover:text-emerald-950 font-extrabold text-xs bg-emerald-50 hover:bg-emerald-100 px-3.5 py-2 rounded-xl border border-emerald-200 transition-colors"
                          >
                            <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                            <span>Inquire via WhatsApp 03451291610 &rarr;</span>
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* Detail & How-To-Apply Modal for Jobs */}
      {selectedJobModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4 text-slate-900">
          <div className="bg-white rounded-3xl max-w-2xl w-full border border-slate-200 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col justify-between animate-in fade-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="bg-slate-900 text-white p-5 sm:p-6 flex items-start justify-between border-b border-slate-800">
              <div className="space-y-1">
                <span className="text-amber-300 font-mono font-bold text-[11px] uppercase tracking-wide block">
                  {selectedJobModal.advertisementNo} · {selectedJobModal.category} · {selectedJobModal.region}
                </span>
                <h3 className="text-lg sm:text-xl font-bold font-serif text-white leading-snug">
                  {selectedJobModal.title}
                </h3>
                <p className="text-xs text-slate-300 font-medium">
                  {selectedJobModal.department}
                </p>
              </div>

              <button
                onClick={() => setSelectedJobModal(null)}
                className="p-1.5 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="p-6 overflow-y-auto space-y-6 text-xs text-slate-700">
              {/* Dates, Fee & Highlights Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-emerald-50 p-3.5 rounded-2xl border border-emerald-200 text-[11px] font-bold text-emerald-900 font-mono tabular-nums">
                <div>
                  <span className="text-slate-500 font-sans block text-[10px]">Start Date</span>
                  <span>{selectedJobModal.startDate}</span>
                </div>
                <div>
                  <span className="text-slate-500 font-sans block text-[10px]">Last / Closing Date</span>
                  <span className="text-rose-700 font-extrabold">{selectedJobModal.lastDate}</span>
                </div>
                <div>
                  <span className="text-slate-500 font-sans block text-[10px]">Challan Fee</span>
                  <span>{selectedJobModal.challanFee}</span>
                </div>
                <div>
                  <span className="text-slate-500 font-sans block text-[10px]">Age Limit</span>
                  <span className="font-sans">{selectedJobModal.ageLimit}</span>
                </div>
                <div>
                  <span className="text-slate-500 font-sans block text-[10px]">Pay Scale</span>
                  <span className="font-sans">{selectedJobModal.payScale}</span>
                </div>
                <div className="col-span-2 sm:col-span-3">
                  <span className="text-slate-500 font-sans block text-[10px]">Vacancies</span>
                  <span className="font-sans">{selectedJobModal.vacancies}</span>
                </div>
              </div>

              {/* Test, Result, Roll No. Slip & Call Letter Status Panel */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
                <h4 className="font-bold text-slate-900 font-serif text-sm border-b border-slate-200 pb-1.5">
                  Test Schedule, Roll No. Slip, Result &amp; Interview Call Letter
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                    <span className="font-bold text-slate-900 block">Test / Exam Status:</span>
                    <span className="text-slate-700">{selectedJobModal.testStatus}</span>
                  </div>
                  <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                    <span className="font-bold text-slate-900 block">Result &amp; Merit List:</span>
                    <span className="text-slate-700">{selectedJobModal.resultStatus}</span>
                  </div>
                  <div className="bg-white p-2.5 rounded-xl border border-slate-200 sm:col-span-2">
                    <span className="font-bold text-slate-900 block">Interview Call Letter / Appointment Status:</span>
                    <span className="text-slate-700">{selectedJobModal.callLetterStatus}</span>
                  </div>
                </div>

                {/* Direct Official Action Links */}
                <div className="flex flex-wrap gap-2 pt-1">
                  <a
                    href={selectedJobModal.advertisementUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 font-bold text-[11px] whitespace-nowrap inline-flex items-center gap-1"
                  >
                    <FileText className="w-3.5 h-3.5 text-emerald-700" />
                    <span>Official Advertisement</span>
                  </a>
                  <a
                    href={selectedJobModal.rollNoSlipUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-[11px] whitespace-nowrap inline-flex items-center gap-1"
                  >
                    <Ticket className="w-3.5 h-3.5 text-amber-300" />
                    <span>Download Roll No. Slip</span>
                  </a>
                  <a
                    href={selectedJobModal.resultUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-indigo-700 hover:bg-indigo-800 text-white font-bold text-[11px] whitespace-nowrap inline-flex items-center gap-1"
                  >
                    <Award className="w-3.5 h-3.5" />
                    <span>Check Result / Merit</span>
                  </a>
                  <a
                    href={selectedJobModal.callLetterUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-[11px] whitespace-nowrap inline-flex items-center gap-1"
                  >
                    <MailCheck className="w-3.5 h-3.5" />
                    <span>Interview Call Letter</span>
                  </a>
                </div>
              </div>

              {/* Job Overview */}
              <div className="space-y-2">
                <h4 className="font-bold text-slate-900 font-serif text-sm border-b border-slate-100 pb-1">
                  Job Overview &amp; Vacancy Description
                </h4>
                <p className="leading-relaxed text-slate-800">{selectedJobModal.description}</p>
              </div>

              {/* Eligibility Criteria */}
              <div className="space-y-2">
                <h4 className="font-bold text-slate-900 font-serif text-sm border-b border-slate-100 pb-1 flex items-center gap-1.5">
                  <UserCheck className="w-4 h-4 text-emerald-700" />
                  <span>Eligibility &amp; Academic Criteria</span>
                </h4>
                <ul className="space-y-1.5">
                  {selectedJobModal.criteriaList.map((crit, idx) => (
                    <li key={idx} className="flex items-start gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="font-medium text-slate-800 leading-relaxed">{crit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Step by Step How to Apply Online */}
              <div className="space-y-2">
                <h4 className="font-bold text-slate-900 font-serif text-sm border-b border-slate-100 pb-1 flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-amber-600" />
                  <span>How to Apply Online (Step-by-Step)</span>
                </h4>
                <ol className="space-y-2">
                  {selectedJobModal.howToApplySteps.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2 bg-emerald-50/50 p-2.5 rounded-xl border border-emerald-100">
                      <span className="w-5 h-5 rounded-full bg-emerald-800 text-white font-extrabold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="font-medium text-slate-800 leading-normal">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Required Documents */}
              <div className="space-y-2">
                <h4 className="font-bold text-slate-900 font-serif text-sm border-b border-slate-100 pb-1">
                  Required Documents Checklist
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                  {selectedJobModal.requiredDocuments.map((doc, idx) => (
                    <div key={idx} className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 font-medium text-slate-700 flex items-center gap-1.5">
                      <FileCheck className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                      <span>{doc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer Actions */}
            <div className="bg-slate-50 p-5 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <a
                href={selectedJobModal.applyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-amber-300 font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 border border-slate-700 transition-all whitespace-nowrap"
              >
                <span>Apply Online ({selectedJobModal.officialPortal})</span>
                <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
              </a>

              <a
                href={`https://wa.me/${HELPDESK_WHATSAPP}?text=${encodeURIComponent(
                  `Hello Educare Help Desk (03451291610), I need online job form apply assistance for: ${selectedJobModal.title} (${selectedJobModal.advertisementNo})`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-xs transition-all whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-slate-950" />
                <span>Educare Job Helpline: {HELPDESK_PHONE}</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Support & Notification Guidance Box */}
      <div className="bg-amber-50 rounded-3xl p-6 sm:p-8 border border-amber-200 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs">
        <div className="space-y-1.5 text-center md:text-left">
          <span className="inline-block bg-amber-200 text-amber-950 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            Job Application & Government Policy Assistance
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-slate-900 font-serif">
            Need Online Form Filling Assistance or Notification Guidance?
          </h3>
          <p className="text-xs text-slate-700 max-w-2xl leading-relaxed">
            Educare Help Desk (03451291610) provides complete assistance for PPSC / FPSC / Educator online form submission, 1Link PSID fee challans, age relaxation calculations, and qualification document attestation.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
          <a
            href={`tel:${HELPDESK_PHONE}`}
            className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-white font-bold px-4 py-2.5 rounded-xl flex items-center justify-center gap-2 shadow-xs text-xs sm:text-sm border border-slate-950"
          >
            <Phone className="w-4 h-4 text-amber-400" />
            <span>Call: {HELPDESK_PHONE}</span>
          </a>

          <a
            href={`https://wa.me/${HELPDESK_WHATSAPP}?text=${encodeURIComponent(
              "Hello Educare Help Desk (03451291610), I need guidance regarding Punjab Jobs and Govt Notifications."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-4 py-2.5 rounded-xl flex items-center justify-center gap-2 shadow-xs text-xs sm:text-sm border border-emerald-800"
          >
            <MessageCircle className="w-4 h-4 text-emerald-200" />
            <span>WhatsApp 03451291610</span>
          </a>
        </div>
      </div>
    </div>
  );
};

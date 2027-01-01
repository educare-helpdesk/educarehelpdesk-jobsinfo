import React, { useState, useRef, useEffect } from 'react';
import {
  Phone,
  MessageCircle,
  GraduationCap,
  Sparkles,
  BookOpen,
  Calculator,
  FileText,
  Globe,
  HelpCircle,
  Briefcase,
  BookMarked,
  Clock,
  Building,
  Newspaper,
  CalendarDays,
  FileDown,
  Menu,
  X,
  Search,
  ChevronRight,
  ChevronDown,
  Printer,
  Keyboard,
  Languages,
  FileSpreadsheet,
  Award,
  Layers,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, OWNER_EMAIL } from '../firebase';
import { HELPDESK_PHONE, HELPDESK_WHATSAPP } from '../data/aiouData';
import { NewsTicker } from './NewsTicker';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenInquiry: () => void;
  isMobileMenuOpen?: boolean;
  setIsMobileMenuOpen?: (open: boolean) => void;
}

export type MegaMenuKey = 'admissions' | 'study-tools' | 'career' | 'portals';

export const FEATURED_NAV_IDS = [
  'programs',
  'aiou-hub',
  'school-system',
  'school-admission-form',
  'bise-sargodha',
  'paper-maker',
  'ai-solver',
  'forms-download',
  'contact',
] as const;

export interface PortalNavItem {
  id: string;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  iconBg: string;
  menuGroup: MegaMenuKey;
  tag?: string;
  desc: string;
}

export const PORTAL_NAV_ITEMS: PortalNavItem[] = [
  // --- 1. Admissions & Boards ---
  {
    id: 'programs',
    label: 'AIOU Programs (Matric to Ph.D.)',
    shortLabel: 'AIOU Programs',
    icon: GraduationCap,
    iconBg: 'bg-emerald-600 text-white',
    menuGroup: 'admissions',
    tag: 'All 9 Levels',
    desc: 'Browse degree catalogs, eligibility criteria & semester courses',
  },
  {
    id: 'aiou-hub',
    label: 'AIOU Admissions, Results & Notices',
    shortLabel: 'AIOU Ads & Results',
    icon: Newspaper,
    iconBg: 'bg-emerald-800 text-amber-300',
    menuGroup: 'admissions',
    tag: 'Spring 2027',
    desc: 'Spring 2027 admission advertisement, Spring 2026 all-program results & official notifications',
  },
  {
    id: 'school-admission-form',
    label: 'Online Admission Form (EKGS Notak)',
    shortLabel: 'Admission Form',
    icon: FileText,
    iconBg: 'bg-emerald-700 text-white',
    menuGroup: 'admissions',
    tag: 'Apply Online',
    desc: 'Official Educare Kids Grammar School Notak online admission form, printable paper copy & Google Form sync',
  },
  {
    id: 'bise-sargodha',
    label: 'BISE Sargodha (Matric / Inter)',
    shortLabel: 'BISE Sargodha',
    icon: Building,
    iconBg: 'bg-blue-600 text-white',
    menuGroup: 'admissions',
    tag: 'Press Note 24',
    desc: 'Sargodha Board 9th, 10th, 11th & 12th schedules, fees & QR challans',
  },
  {
    id: 'academic-calendar',
    label: 'Academic Calendar (2026–2027)',
    shortLabel: 'Academic Calendar',
    icon: CalendarDays,
    iconBg: 'bg-teal-600 text-white',
    menuGroup: 'admissions',
    tag: 'Deadlines',
    desc: 'Official AIOU timeline for admissions, assignments & final exams',
  },
  {
    id: 'academic-updates',
    label: 'Live Academic Updates Hub',
    shortLabel: 'Academic Updates',
    icon: Newspaper,
    iconBg: 'bg-rose-600 text-white',
    menuGroup: 'admissions',
    tag: 'Verified Alerts',
    desc: 'Real-time university notices and board announcements',
  },

  // --- 2. Study & AI Tools ---
  {
    id: 'paper-maker',
    label: 'Punjab Boards Paper Maker (9th–12th)',
    shortLabel: 'Paper Maker',
    icon: Printer,
    iconBg: 'bg-emerald-700 text-amber-300',
    menuGroup: 'study-tools',
    tag: 'All 9 Boards',
    desc: 'Create 9th, 10th, 11th & 12th Punjab Board question papers (MCQs, Short, Long, Practical) + Word/PDF',
  },
  {
    id: 'bise-notes',
    label: 'BISE Sargodha 9th & 10th Notes (EN/اردو)',
    shortLabel: '9th/10th Notes',
    icon: BookOpen,
    iconBg: 'bg-emerald-800 text-amber-300',
    menuGroup: 'study-tools',
    tag: 'English & Urdu',
    desc: 'BISE Sargodha Matric 9th & 10th chapter notes, formulas, solved Q/A & MCQs in English & Urdu',
  },
  {
    id: 'test-session',
    label: '9th & 10th Test Session, Date Sheet & Guess Papers',
    shortLabel: 'Test Session',
    icon: CalendarDays,
    iconBg: 'bg-emerald-950 text-amber-300',
    menuGroup: 'study-tools',
    tag: '2027 Prep Hub',
    desc: 'Chapter-wise, 1st/2nd Half, Full Book test schedule, Smart Syllabus, 2027 Date Sheet, Guess Papers & Exam Tips',
  },
  {
    id: 'ai-solver',
    label: 'AI Assignment Solver',
    shortLabel: 'AI Solver',
    icon: Sparkles,
    iconBg: 'bg-purple-600 text-white',
    menuGroup: 'study-tools',
    tag: 'AI Guided',
    desc: 'Structured answers & outlines formatted for AIOU assignments',
  },
  {
    id: 'solved-assignments',
    label: 'Solved Assignments Catalog',
    shortLabel: 'Solved Assignments',
    icon: BookOpen,
    iconBg: 'bg-teal-700 text-white',
    menuGroup: 'study-tools',
    tag: 'PDFs & Guides',
    desc: 'Pre-solved assignments catalog & handwritten formatting guides',
  },
  {
    id: 'spoken-english',
    label: 'Spoken English & Grammar',
    shortLabel: 'Spoken English',
    icon: Languages,
    iconBg: 'bg-emerald-700 text-white',
    menuGroup: 'study-tools',
    tag: 'Instructor Nusrat Waqar',
    desc: 'Spoken lessons, audio pronunciation, notes & grammar rules',
  },
  {
    id: 'typing-test',
    label: 'Typing Speed Test & Notes',
    shortLabel: 'Typing Test',
    icon: Keyboard,
    iconBg: 'bg-amber-500 text-slate-950',
    menuGroup: 'study-tools',
    tag: 'PPSC / Clerk',
    desc: 'Timed WPM typing tests with touch-typing lessons & drills',
  },
  {
    id: 'exam-countdown',
    label: 'Exam Countdown & 30-Day Plan',
    shortLabel: 'Exam Countdown',
    icon: Clock,
    iconBg: 'bg-rose-700 text-white',
    menuGroup: 'study-tools',
    tag: '2026–2027',
    desc: 'Live exam timers & structured 30-day preparation timetable',
  },
  {
    id: 'study-resources',
    label: 'Past Papers & Study Notes',
    shortLabel: 'Study Resources',
    icon: BookMarked,
    iconBg: 'bg-indigo-600 text-white',
    menuGroup: 'study-tools',
    desc: 'Past 5-year question papers, exam guides & tutor tips',
  },
  {
    id: 'cover-page',
    label: 'Assignment Cover Page Maker',
    shortLabel: 'Cover Page Maker',
    icon: FileText,
    iconBg: 'bg-cyan-700 text-white',
    menuGroup: 'study-tools',
    tag: 'Print Ready',
    desc: 'Generate printable 3-part dispatch covers with student barcode',
  },
  {
    id: 'fee-calculator',
    label: 'Semester Fee Estimator',
    shortLabel: 'Fee Estimator',
    icon: Calculator,
    iconBg: 'bg-orange-600 text-white',
    menuGroup: 'study-tools',
    desc: 'Compute exact tuition, technology & late admission fees',
  },

  // --- 3. Career & Schemes ---
  {
    id: 'jobs',
    label: 'Govt Jobs (PPSC / Police / DEO)',
    shortLabel: 'Govt Jobs',
    icon: Briefcase,
    iconBg: 'bg-amber-500 text-slate-950',
    menuGroup: 'career',
    tag: '2026–2027',
    desc: 'Latest Punjab & Federal recruitment alerts and test guides',
  },
  {
    id: 'schemes',
    label: 'CM Punjab Student Schemes',
    shortLabel: 'CM Schemes',
    icon: Layers,
    iconBg: 'bg-emerald-700 text-white',
    menuGroup: 'career',
    tag: 'Laptops & E-Bikes',
    desc: 'Honhaar Merit Program, CM Laptops, E-Bikes & Youth initiatives',
  },
  {
    id: 'scholarships',
    label: 'Scholarships & Financial Aid',
    shortLabel: 'Scholarships',
    icon: Award,
    iconBg: 'bg-violet-600 text-white',
    menuGroup: 'career',
    tag: 'Merit & Need',
    desc: 'HEC, PEEF, AIOU Need-Based & provincial scholarship guides',
  },
  {
    id: 'pef',
    label: 'PEF Partner Schools Updates',
    shortLabel: 'PEF Updates',
    icon: Building,
    iconBg: 'bg-sky-700 text-white',
    menuGroup: 'career',
    desc: 'Punjab Education Foundation QAT, admissions & partner notices',
  },

  // --- 4. Forms & Portals ---
  {
    id: 'school-system',
    label: 'Educare Kids Grammar School System Notak',
    shortLabel: 'School System',
    icon: GraduationCap,
    iconBg: 'bg-emerald-950 text-amber-300',
    menuGroup: 'portals',
    tag: 'Prospectus & ERP',
    desc: 'Official 8-page prospectus (PDF/300 DPI JPG), Pre-Classes syllabus, gallery, admissions, fees, challans & payroll',
  },
  {
    id: 'student-sheet',
    label: 'Students Detail Sheet (Owner Login)',
    shortLabel: 'Students Sheet',
    icon: FileSpreadsheet,
    iconBg: 'bg-emerald-900 text-amber-300',
    menuGroup: 'portals',
    tag: 'Owner Only',
    desc: 'Owner-locked AIOU student ledger, live formulas & Excel/PDF/JPG exports',
  },
  {
    id: 'forms-download',
    label: 'Forms & NOC Download Desk',
    shortLabel: 'Forms Desk',
    icon: FileDown,
    iconBg: 'bg-emerald-700 text-white',
    menuGroup: 'portals',
    tag: 'All Forms',
    desc: 'Download Degree, Admission, NOC, Birth, Job & Bank forms',
  },
  {
    id: 'portals',
    label: 'CMS & AAGHI LMS Portals',
    shortLabel: 'CMS & LMS',
    icon: Globe,
    iconBg: 'bg-sky-600 text-white',
    menuGroup: 'portals',
    desc: 'Direct links to AAGHI LMS, CMS enrollment & tutor search',
  },
  {
    id: 'faqs',
    label: 'AIOU & Exam FAQs',
    shortLabel: 'FAQs',
    icon: HelpCircle,
    iconBg: 'bg-violet-700 text-white',
    menuGroup: 'portals',
    desc: 'Common questions, workshop rules & degree delivery answers',
  },
  {
    id: 'about-desk',
    label: 'About Educare Help Desk',
    shortLabel: 'About Desk',
    icon: Sparkles,
    iconBg: 'bg-amber-500 text-slate-950',
    menuGroup: 'portals',
    desc: 'Mission overview, services showcase & student support charter',
  },
  {
    id: 'contact',
    label: 'Contact & Helpline Desk',
    shortLabel: 'Contact',
    icon: Phone,
    iconBg: 'bg-slate-900 text-amber-300',
    menuGroup: 'portals',
    desc: 'Helplines 0345-1291610 / 0300-1291610, Ali Town Notak campus, timings & online inquiry form',
  },
];

export const MEGA_MENU_CATEGORIES: {
  key: MegaMenuKey;
  label: string;
  headline: string;
  subtext: string;
  accentColor: string;
}[] = [
  {
    key: 'admissions',
    label: 'Admissions & Boards',
    headline: 'University & Board Admissions',
    subtext: 'AIOU degree programs, BISE Sargodha Press Note 24 schedules, and academic calendars.',
    accentColor: 'text-emerald-700',
  },
  {
    key: 'study-tools',
    label: 'Study & AI Tools',
    headline: 'Learning, Language & Exam Tools',
    subtext: 'AI assignment helper, Spoken English by Instructor Nusrat Waqar, typing test & calculators.',
    accentColor: 'text-indigo-700',
  },
  {
    key: 'career',
    label: 'Career & Schemes',
    headline: 'Jobs, Scholarships & Punjab Initiatives',
    subtext: 'PPSC recruitment alerts, CM Punjab student schemes, PEEF/HEC scholarships & PEF portal.',
    accentColor: 'text-amber-700',
  },
  {
    key: 'portals',
    label: 'Forms & Portals',
    headline: 'Official Forms, CMS Portals & Desk Records',
    subtext: 'Downloadable forms & NOCs, AAGHI LMS links, FAQs, Students Detail Sheet & Contact desk.',
    accentColor: 'text-sky-700',
  },
];

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onOpenInquiry,
  isMobileMenuOpen: propMenuOpen,
  setIsMobileMenuOpen: propSetMenuOpen,
}) => {
  const [localMenuOpen, setLocalMenuOpen] = useState(false);
  const [openMegaMenu, setOpenMegaMenu] = useState<MegaMenuKey | null>(null);
  const [menuSearch, setMenuSearch] = useState('');
  const [drawerSearch, setDrawerSearch] = useState('');
  const [isOwnerSignedIn, setIsOwnerSignedIn] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const isMenuOpen = propMenuOpen !== undefined ? propMenuOpen : localMenuOpen;
  const setMenuOpen = propSetMenuOpen || setLocalMenuOpen;

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      setIsOwnerSignedIn(
        Boolean(
          user &&
            user.emailVerified &&
            user.email?.toLowerCase() === OWNER_EMAIL.toLowerCase()
        )
      );
    });
    return () => unsub();
  }, []);

  const whatsappUrl = `https://wa.me/${HELPDESK_WHATSAPP}?text=${encodeURIComponent(
    'Hello Educare Help Desk (03451291610), I need assistance regarding BISE Sargodha / AIOU programs.'
  )}`;

  // Close Mega Menu on outside click or Escape key
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMegaMenu(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMegaMenu(null);
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [setMenuOpen]);

  const handleSelectTab = (tabId: string) => {
    setActiveTab(tabId);
    setOpenMegaMenu(null);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeMegaMeta = MEGA_MENU_CATEGORIES.find((m) => m.key === openMegaMenu);

  const megaMenuItems = menuSearch.trim()
    ? PORTAL_NAV_ITEMS.filter(
        (item) =>
          item.label.toLowerCase().includes(menuSearch.toLowerCase()) ||
          item.desc.toLowerCase().includes(menuSearch.toLowerCase()) ||
          (item.tag && item.tag.toLowerCase().includes(menuSearch.toLowerCase()))
      )
    : PORTAL_NAV_ITEMS.filter((item) => item.menuGroup === openMegaMenu);

  const filteredDrawerItems = PORTAL_NAV_ITEMS.filter(
    (item) =>
      item.label.toLowerCase().includes(drawerSearch.toLowerCase()) ||
      item.desc.toLowerCase().includes(drawerSearch.toLowerCase()) ||
      (item.tag && item.tag.toLowerCase().includes(drawerSearch.toLowerCase()))
  );

  return (
    <header ref={headerRef} className="sticky top-0 z-50 bg-white border-b border-sky-200 shadow-xs">
      {/* Colorful Brand Accent Strip */}
      <div className="h-1 w-full bg-blue-600 bg-gradient-to-r from-blue-600 via-teal-500 to-amber-400" aria-hidden="true" />
      {/* Live Academic News Ticker */}
      <NewsTicker onSelectTab={handleSelectTab} />

      {/* Main 3-Zone Top Bar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-5 xl:px-6 h-14 sm:h-[70px] flex items-center justify-between gap-2 sm:gap-3 xl:gap-8">
        {/* Zone 1: Single Clean Brand Lockup */}
        <button
          onClick={() => handleSelectTab('programs')}
          className="flex items-center gap-2 sm:gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer group min-h-[44px]"
        >
          <div className="h-9 w-9 sm:h-11 sm:w-11 rounded-full bg-white border border-amber-400 p-0.5 shrink-0 overflow-hidden shadow-2xs group-hover:scale-105 transition-transform">
            <img
              src="/assets/aistudio/Educare_Help_Desk_Education_Badge_1852c3bc.png"
              alt="Educare Help Desk Official Badge"
              className="w-full h-full object-contain rounded-full"
              referrerPolicy="no-referrer"
            />
          </div>
          <span className="text-base sm:text-lg xl:text-xl font-extrabold font-serif tracking-tight text-slate-950 whitespace-nowrap shrink-0">
            Educare Help Desk
          </span>
        </button>

        {/* Zone 2: Desktop Dropdown & Mega Menu Triggers */}
        <nav aria-label="Primary Mega Menu Navigation" className="hidden lg:flex items-center gap-3.5 xl:gap-6">
          {MEGA_MENU_CATEGORIES.map((cat) => {
            const isOpen = openMegaMenu === cat.key;
            const hasActiveChild = PORTAL_NAV_ITEMS.some(
              (item) => item.menuGroup === cat.key && item.id === activeTab
            );
            return (
              <button
                key={cat.key}
                type="button"
                aria-expanded={isOpen}
                onClick={() => {
                  setMenuSearch('');
                  setOpenMegaMenu((prev) => (prev === cat.key ? null : cat.key));
                }}
                className={`py-2 text-xs xl:text-sm font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                  isOpen || hasActiveChild
                    ? 'text-blue-800 border-blue-600'
                    : 'text-slate-700 hover:text-blue-900 border-transparent hover:border-sky-300'
                }`}
              >
                <span>{cat.label}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    isOpen ? 'rotate-180 text-blue-600' : 'text-slate-500'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Owner Login / Sheet + Inquire CTA + Mobile Menu Button */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleSelectTab('student-sheet')}
            className={`min-h-[42px] px-2.5 sm:px-3 xl:px-3.5 py-2 rounded-xl font-bold text-xs inline-flex items-center gap-1.5 border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'student-sheet'
                ? 'bg-blue-700 bg-gradient-to-r from-blue-700 to-teal-600 text-amber-200 border-blue-800 shadow-2xs'
                : isOwnerSignedIn
                  ? 'bg-blue-700 hover:bg-blue-600 text-white border-blue-800'
                  : 'bg-sky-50 hover:bg-sky-100 text-blue-900 border-sky-300'
            }`}
            title={
              isOwnerSignedIn
                ? 'Signed in as Owner — Open Students Detail Sheet'
                : 'Owner Google Login for Private Students Detail Sheet'
            }
          >
            {isOwnerSignedIn ? (
              <ShieldCheck className="w-4 h-4 text-amber-300 shrink-0" />
            ) : (
              <Lock className="w-4 h-4 text-blue-700 shrink-0" />
            )}
            <span className="hidden sm:inline">
              {isOwnerSignedIn ? 'Owner Sheet' : 'Owner Login'}
            </span>
            <span className="sm:hidden">{isOwnerSignedIn ? 'Sheet' : 'Login'}</span>
          </button>

          <button
            onClick={onOpenInquiry}
            className="hidden sm:inline-flex min-h-[42px] px-3 xl:px-4 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs xl:text-sm rounded-xl border border-amber-500 shadow-2xs transition-colors items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Inquire Now</span>
          </button>

          <button
            id="mobile-menu-toggle-btn"
            onClick={() => setMenuOpen(!isMenuOpen)}
            className="lg:hidden min-h-[42px] px-3 bg-slate-900 text-white rounded-xl font-bold inline-flex items-center gap-1.5 border border-slate-700 cursor-pointer"
            aria-label={isMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
          >
            {isMenuOpen ? (
              <X className="w-5 h-5 text-amber-400" />
            ) : (
              <Menu className="w-5 h-5 text-amber-400" />
            )}
            <span className="text-xs font-bold">Menu</span>
          </button>
        </div>
      </div>

      {/* Desktop Dropdown & Mega Menu Panel */}
      {openMegaMenu && activeMegaMeta && (
        <div
          role="region"
          aria-label={`${activeMegaMeta.label} Mega Menu`}
          className="hidden lg:block absolute left-0 right-0 top-full bg-white border-t border-b border-slate-200 shadow-2xl z-50"
        >
          <div className="max-w-7xl mx-auto p-6 grid grid-cols-12 gap-6">
            {/* Left Columns: Category Title, Search & Grid of Feature Cards */}
            <div className="col-span-9 space-y-4">
              <div className="flex items-center justify-between gap-4 pb-3 border-b border-slate-100">
                <div>
                  <h3 className={`text-base font-extrabold font-serif ${activeMegaMeta.accentColor}`}>
                    {activeMegaMeta.headline}
                  </h3>
                  <p className="text-xs text-slate-500">{activeMegaMeta.subtext}</p>
                </div>

                {/* Instant Mega Menu Search */}
                <div className="relative w-72 shrink-0">
                  <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={menuSearch}
                    onChange={(e) => setMenuSearch(e.target.value)}
                    placeholder="Search any tool, form, or board..."
                    className="w-full pl-9 pr-8 py-2 bg-sky-50/60 border border-sky-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                  {menuSearch && (
                    <button
                      onClick={() => setMenuSearch('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-800 cursor-pointer"
                      aria-label="Clear menu search"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {megaMenuItems.length === 0 ? (
                <div className="py-8 text-center text-xs text-slate-500">
                  No portals matching "{menuSearch}".
                </div>
              ) : (
                <div className="grid grid-cols-2 xl:grid-cols-3 gap-3 max-h-[55vh] overflow-y-auto pr-1">
                  {megaMenuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleSelectTab(item.id)}
                        className={`text-left p-3.5 rounded-2xl border transition-all flex items-start gap-3 cursor-pointer ${
                          isActive
                            ? 'bg-sky-50 border-blue-500 ring-1 ring-blue-500'
                            : 'bg-white hover:bg-sky-50/50 border-slate-200 hover:border-sky-300'
                        }`}
                      >
                        <div className={`w-9 h-9 rounded-xl ${item.iconBg} flex items-center justify-center shrink-0 shadow-2xs`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0 flex-1 space-y-0.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-extrabold text-slate-900 truncate">
                              {item.label}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 line-clamp-2 leading-snug">
                            {item.desc}
                          </p>
                          {item.tag && (
                            <span className="inline-block text-xs font-bold text-teal-700 pt-0.5">
                              {item.tag}
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Right Column: Helpline & Utility Card */}
            <div className="col-span-3 bg-blue-900 bg-gradient-to-br from-blue-900 via-teal-800 to-emerald-800 text-white rounded-2xl p-5 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <span className="text-xs font-bold text-amber-300">
                  24/7 Student Support
                </span>
                <h4 className="text-base font-extrabold font-serif text-white">
                  Direct Helpline &amp; Print Utilities
                </h4>
                <p className="text-xs text-sky-100 leading-relaxed">
                  Need urgent guidance on AIOU course codes, CMS challans, or BISE Sargodha admissions?
                </p>
              </div>

              <div className="space-y-2 text-xs">
                <a
                  href={`tel:${HELPDESK_PHONE}`}
                  className="w-full min-h-[40px] bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold px-3 py-2 rounded-xl flex items-center justify-center gap-1.5 transition-colors tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call {HELPDESK_PHONE}</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[40px] bg-emerald-700 hover:bg-emerald-600 text-white font-bold px-3 py-2 rounded-xl flex items-center justify-center gap-1.5 transition-colors border border-emerald-500/60"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp Help Desk</span>
                </a>
                <button
                  onClick={() => {
                    setOpenMegaMenu(null);
                    window.print();
                  }}
                  className="w-full min-h-[38px] bg-white/10 hover:bg-white/20 text-slate-100 font-semibold px-3 py-2 rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Current Page</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer Overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex justify-end"
          onClick={() => setMenuOpen(false)}
        >
          <div
            className="w-full max-w-sm bg-white h-full flex flex-col shadow-2xl overflow-hidden border-l border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drawer Top Header */}
            <div className="bg-blue-900 bg-gradient-to-r from-blue-900 to-teal-800 text-white p-4 flex items-center justify-between border-b border-blue-800 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="h-10 w-10 rounded-full bg-white border border-amber-400 p-0.5 flex items-center justify-center shrink-0 overflow-hidden">
                  <img
                    src="/assets/aistudio/Educare_Help_Desk_Education_Badge_1852c3bc.png"
                    alt="Educare Help Desk Official Crest"
                    className="w-full h-full object-contain rounded-full"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h3 className="text-base font-bold font-serif text-white">Educare Help Desk</h3>
                  <p className="text-xs text-amber-300 font-bold tabular-nums">Helpline: {HELPDESK_PHONE}</p>
                </div>
              </div>

              <button
                onClick={() => setMenuOpen(false)}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center text-sky-100 hover:text-white hover:bg-white/10 rounded-xl transition-colors cursor-pointer"
                aria-label="Close menu drawer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Instant Search Bar */}
            <div className="p-3 bg-sky-50/70 border-b border-sky-200 shrink-0">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={drawerSearch}
                  onChange={(e) => setDrawerSearch(e.target.value)}
                  placeholder="Search forms, calendar, AI solver..."
                  className="w-full pl-9 pr-8 py-2.5 bg-white border border-sky-200 rounded-xl text-base sm:text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                {drawerSearch && (
                  <button
                    onClick={() => setDrawerSearch('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-800 p-1"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Scrollable Nav Item List */}
            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              {filteredDrawerItems.length === 0 ? (
                <div className="text-center py-8 text-slate-500">
                  <p className="text-xs font-bold">No services matching &ldquo;{drawerSearch}&rdquo;</p>
                  <button
                    onClick={() => setDrawerSearch('')}
                    className="mt-2 text-xs font-bold text-emerald-700 underline min-h-[44px] inline-flex items-center"
                  >
                    Clear search
                  </button>
                </div>
              ) : (
                filteredDrawerItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleSelectTab(item.id)}
                      className={`w-full min-h-[52px] text-left p-3 rounded-2xl border transition-all flex items-center justify-between gap-3 cursor-pointer ${
                        isActive
                          ? 'bg-blue-700 bg-gradient-to-r from-blue-700 to-teal-600 text-white border-blue-800 shadow-sm'
                          : 'bg-white hover:bg-sky-50/70 text-slate-900 border-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                          isActive ? 'bg-amber-400 text-slate-950' : item.iconBg
                        }`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <span className="block text-xs font-bold truncate">{item.label}</span>
                          <p className={`text-xs line-clamp-1 mt-0.5 ${isActive ? 'text-sky-100' : 'text-slate-600'}`}>
                            {item.desc}
                          </p>
                        </div>
                      </div>
                      <ChevronRight className={`w-4 h-4 shrink-0 ${isActive ? 'text-amber-300' : 'text-slate-500'}`} />
                    </button>
                  );
                })
              )}
            </div>

            {/* Quick Contact & Action Footer */}
            <div className="p-3 bg-slate-50 border-t border-slate-200 space-y-2 shrink-0">
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`tel:${HELPDESK_PHONE}`}
                  className="min-h-[44px] bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-amber-300" />
                  <span>Call Desk</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-white" />
                  <span>WhatsApp</span>
                </a>
              </div>

              <button
                onClick={() => {
                  setMenuOpen(false);
                  onOpenInquiry();
                }}
                className="w-full min-h-[44px] bg-amber-400 hover:bg-amber-300 text-slate-950 font-black rounded-xl text-xs flex items-center justify-center gap-1.5 border border-amber-500 cursor-pointer"
              >
                <span>Submit Student Inquiry</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

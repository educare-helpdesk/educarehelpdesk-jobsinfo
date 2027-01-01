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

export type MegaMenuKey = 'aiou' | 'school' | 'bise' | 'career' | 'desk';

export const FEATURED_NAV_IDS = [
  'aiou-hub',
  'programs',
  'bise-sargodha',
  'paper-maker',
  'ai-solver',
  'forms-download',
  'jobs',
  'contact',
] as const;

export const SCHOOL_NAV_IDS = ['school-system', 'school-admission-form'] as const;

export interface PortalNavItem {
  id: string;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  iconBg: string;
  menuGroup: MegaMenuKey;
  subMenu: string;
  tag?: string;
  desc: string;
}

export const PORTAL_NAV_ITEMS: PortalNavItem[] = [
  // ==================== 1. AIOU (8 items) ====================
  // Sub-menu: Admissions & Updates
  {
    id: 'aiou-hub',
    label: 'AIOU Admissions, Results & Notices',
    shortLabel: 'AIOU Ads & Results',
    icon: Newspaper,
    iconBg: 'bg-emerald-800 text-amber-300',
    menuGroup: 'aiou',
    subMenu: 'Admissions & Updates',
    tag: 'Spring 2027',
    desc: 'Spring 2027 admission advertisement, Spring 2026 all-program results & official notifications',
  },
  {
    id: 'programs',
    label: 'AIOU Programs (Matric to Ph.D.)',
    shortLabel: 'AIOU Programs',
    icon: GraduationCap,
    iconBg: 'bg-emerald-600 text-white',
    menuGroup: 'aiou',
    subMenu: 'Admissions & Updates',
    tag: 'All 9 Levels',
    desc: 'Browse degree catalogs, eligibility criteria & semester courses',
  },
  {
    id: 'academic-calendar',
    label: 'Academic Calendar (2026–2027)',
    shortLabel: 'Academic Calendar',
    icon: CalendarDays,
    iconBg: 'bg-teal-600 text-white',
    menuGroup: 'aiou',
    subMenu: 'Admissions & Updates',
    tag: 'Deadlines',
    desc: 'Official AIOU timeline for admissions, assignments & final exams',
  },
  {
    id: 'academic-updates',
    label: 'Live Academic Updates Hub',
    shortLabel: 'Academic Updates',
    icon: Newspaper,
    iconBg: 'bg-rose-600 text-white',
    menuGroup: 'aiou',
    subMenu: 'Admissions & Updates',
    tag: 'Verified Alerts',
    desc: 'Real-time university notices, PBCC, HEC & board announcements',
  },
  // Sub-menu: Assignments & Tools
  {
    id: 'ai-solver',
    label: 'AI Assignment Solver',
    shortLabel: 'AI Solver',
    icon: Sparkles,
    iconBg: 'bg-purple-600 text-white',
    menuGroup: 'aiou',
    subMenu: 'Assignments & Tools',
    tag: 'AI Guided',
    desc: 'Structured answers & outlines formatted for AIOU assignments',
  },
  {
    id: 'solved-assignments',
    label: 'Solved Assignments Catalog',
    shortLabel: 'Solved Assignments',
    icon: BookOpen,
    iconBg: 'bg-teal-700 text-white',
    menuGroup: 'aiou',
    subMenu: 'Assignments & Tools',
    tag: 'PDFs & Guides',
    desc: 'Pre-solved assignments catalog & handwritten formatting guides',
  },
  {
    id: 'cover-page',
    label: 'Assignment Cover Page Maker',
    shortLabel: 'Cover Page Maker',
    icon: FileText,
    iconBg: 'bg-cyan-700 text-white',
    menuGroup: 'aiou',
    subMenu: 'Assignments & Tools',
    tag: 'Print Ready',
    desc: 'Generate printable 3-part dispatch covers with student barcode',
  },
  {
    id: 'fee-calculator',
    label: 'Semester Fee Estimator',
    shortLabel: 'Fee Estimator',
    icon: Calculator,
    iconBg: 'bg-orange-600 text-white',
    menuGroup: 'aiou',
    subMenu: 'Assignments & Tools',
    desc: 'Compute exact tuition, technology & late admission fees',
  },

  // ==================== 2. SCHOOL SYSTEM — SEPARATE PORTION (2 items) ====================
  // Sub-menu: Campus & Admissions
  {
    id: 'school-system',
    label: 'Educare Kids Grammar School System Notak',
    shortLabel: 'School Portal',
    icon: GraduationCap,
    iconBg: 'bg-emerald-950 text-amber-300',
    menuGroup: 'school',
    subMenu: 'Campus, Prospectus & ERP',
    tag: 'Playgroup–Grade 5',
    desc: 'Official 8-page prospectus (PDF/300 DPI JPG), Pre-Classes syllabus, gallery, fees, challans & payroll',
  },
  {
    id: 'school-admission-form',
    label: 'Online Admission Form (EKGS Notak)',
    shortLabel: 'Admission Form',
    icon: FileText,
    iconBg: 'bg-amber-500 text-slate-950',
    menuGroup: 'school',
    subMenu: 'Campus, Prospectus & ERP',
    tag: 'Apply Online',
    desc: 'Official Educare Kids Grammar School Notak online admission form, printable paper copy & Google Form sync',
  },

  // ==================== 3. BISE & EXAMS (6 items) ====================
  // Sub-menu: Board Portal & Papers
  {
    id: 'bise-sargodha',
    label: 'BISE Sargodha (Matric / Inter)',
    shortLabel: 'BISE Sargodha',
    icon: Building,
    iconBg: 'bg-blue-600 text-white',
    menuGroup: 'bise',
    subMenu: 'Board Portal & Papers',
    tag: 'Press Note 24',
    desc: 'Sargodha Board 9th, 10th, 11th & 12th schedules, fees & QR challans',
  },
  {
    id: 'paper-maker',
    label: 'Punjab Boards Paper Maker (9th–12th)',
    shortLabel: 'Paper Maker',
    icon: Printer,
    iconBg: 'bg-emerald-700 text-amber-300',
    menuGroup: 'bise',
    subMenu: 'Board Portal & Papers',
    tag: 'All 9 Boards',
    desc: 'Create 9th, 10th, 11th & 12th Punjab Board question papers (MCQs, Short, Long, Practical) + Word/PDF',
  },
  {
    id: 'bise-notes',
    label: 'BISE Sargodha 9th & 10th Notes (EN/اردو)',
    shortLabel: '9th/10th Notes',
    icon: BookOpen,
    iconBg: 'bg-emerald-800 text-amber-300',
    menuGroup: 'bise',
    subMenu: 'Board Portal & Papers',
    tag: 'English & Urdu',
    desc: 'BISE Sargodha Matric 9th & 10th chapter notes, formulas, solved Q/A & MCQs in English & Urdu',
  },
  // Sub-menu: Exam Prep & Resources
  {
    id: 'test-session',
    label: '9th & 10th Test Session, Date Sheet & Guess Papers',
    shortLabel: 'Test Session',
    icon: CalendarDays,
    iconBg: 'bg-emerald-950 text-amber-300',
    menuGroup: 'bise',
    subMenu: 'Exam Prep & Resources',
    tag: '2027 Prep Hub',
    desc: 'Chapter-wise, 1st/2nd Half, Full Book test schedule, Smart Syllabus, 2027 Date Sheet, Guess Papers & Exam Tips',
  },
  {
    id: 'exam-countdown',
    label: 'Exam Countdown & 30-Day Plan',
    shortLabel: 'Exam Countdown',
    icon: Clock,
    iconBg: 'bg-rose-700 text-white',
    menuGroup: 'bise',
    subMenu: 'Exam Prep & Resources',
    tag: '2026–2027',
    desc: 'Live exam timers & structured 30-day preparation timetable',
  },
  {
    id: 'study-resources',
    label: 'Past Papers & Study Notes',
    shortLabel: 'Study Resources',
    icon: BookMarked,
    iconBg: 'bg-indigo-600 text-white',
    menuGroup: 'bise',
    subMenu: 'Exam Prep & Resources',
    desc: 'Past 5-year question papers, exam guides & tutor tips',
  },

  // ==================== 4. SKILLS & CAREER (6 items) ====================
  // Sub-menu: Skills Training
  {
    id: 'spoken-english',
    label: 'Spoken English & Grammar',
    shortLabel: 'Spoken English',
    icon: Languages,
    iconBg: 'bg-emerald-700 text-white',
    menuGroup: 'career',
    subMenu: 'Skills Training',
    tag: 'Instructor Nusrat Waqar',
    desc: 'Spoken lessons, audio pronunciation, notes & grammar rules',
  },
  {
    id: 'typing-test',
    label: 'Typing Speed Test & Notes',
    shortLabel: 'Typing Test',
    icon: Keyboard,
    iconBg: 'bg-amber-500 text-slate-950',
    menuGroup: 'career',
    subMenu: 'Skills Training',
    tag: 'PPSC / Clerk',
    desc: 'Timed WPM typing tests with touch-typing lessons & drills',
  },
  // Sub-menu: Jobs & Student Schemes
  {
    id: 'jobs',
    label: 'Govt Jobs (PPSC / Police / DEO)',
    shortLabel: 'Govt Jobs',
    icon: Briefcase,
    iconBg: 'bg-amber-500 text-slate-950',
    menuGroup: 'career',
    subMenu: 'Jobs & Student Schemes',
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
    subMenu: 'Jobs & Student Schemes',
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
    subMenu: 'Jobs & Student Schemes',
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
    subMenu: 'Jobs & Student Schemes',
    desc: 'Punjab Education Foundation QAT, admissions & partner notices',
  },

  // ==================== 5. FORMS & DESK (6 items) ====================
  // Sub-menu: Portals & Downloads
  {
    id: 'forms-download',
    label: 'Forms & NOC Download Desk',
    shortLabel: 'Forms Desk',
    icon: FileDown,
    iconBg: 'bg-emerald-700 text-white',
    menuGroup: 'desk',
    subMenu: 'Portals & Downloads',
    tag: 'All Forms',
    desc: 'Download Degree, Admission, NOC, Birth, Job & Bank forms',
  },
  {
    id: 'portals',
    label: 'CMS & AAGHI LMS Portals',
    shortLabel: 'CMS & LMS',
    icon: Globe,
    iconBg: 'bg-sky-600 text-white',
    menuGroup: 'desk',
    subMenu: 'Portals & Downloads',
    desc: 'Direct links to AAGHI LMS, CMS enrollment, Result & Official Facebook',
  },
  {
    id: 'faqs',
    label: 'AIOU & Exam FAQs',
    shortLabel: 'FAQs',
    icon: HelpCircle,
    iconBg: 'bg-violet-700 text-white',
    menuGroup: 'desk',
    subMenu: 'Portals & Downloads',
    desc: 'Common questions, workshop rules & degree delivery answers',
  },
  // Sub-menu: Educare Desk & Records
  {
    id: 'about-desk',
    label: 'About Educare Help Desk',
    shortLabel: 'About Desk',
    icon: Sparkles,
    iconBg: 'bg-amber-500 text-slate-950',
    menuGroup: 'desk',
    subMenu: 'Educare Desk & Records',
    desc: 'Mission overview, services showcase & student support charter',
  },
  {
    id: 'contact',
    label: 'Contact & Helpline Desk',
    shortLabel: 'Contact',
    icon: Phone,
    iconBg: 'bg-slate-900 text-amber-300',
    menuGroup: 'desk',
    subMenu: 'Educare Desk & Records',
    desc: 'Helplines 0345-1291610 / 0300-1291610, Ali Town Notak campus, timings & online inquiry form',
  },
  {
    id: 'student-sheet',
    label: 'Students Detail Sheet (Owner Login)',
    shortLabel: 'Students Sheet',
    icon: FileSpreadsheet,
    iconBg: 'bg-emerald-900 text-amber-300',
    menuGroup: 'desk',
    subMenu: 'Educare Desk & Records',
    tag: 'Owner Only',
    desc: 'Owner-locked AIOU student ledger, live formulas & Excel/PDF/JPG exports',
  },
];

export interface MegaMenuCategoryMeta {
  key: MegaMenuKey;
  label: string;
  headline: string;
  subtext: string;
  accentColor: string;
  subMenus: string[];
  isSeparateSection?: boolean;
}

export const MEGA_MENU_CATEGORIES: MegaMenuCategoryMeta[] = [
  {
    key: 'aiou',
    label: 'AIOU',
    headline: 'Allama Iqbal Open University',
    subtext: 'Spring 2027 admissions, Spring 2026 results, degree programs, AI solver & fee estimator.',
    accentColor: 'text-emerald-800',
    subMenus: ['Admissions & Updates', 'Assignments & Tools'],
  },
  {
    key: 'bise',
    label: 'BISE & Exams',
    headline: 'Punjab Boards, Papers & Exam Prep',
    subtext: 'BISE Sargodha schedules, Paper Maker (9th–12th), bilingual notes, test sessions & timers.',
    accentColor: 'text-blue-800',
    subMenus: ['Board Portal & Papers', 'Exam Prep & Resources'],
  },
  {
    key: 'career',
    label: 'Skills & Career',
    headline: 'Skills Training, Jobs & CM Schemes',
    subtext: 'Spoken English, touch typing, PPSC/Police jobs, Honhaar scholarships & PEF updates.',
    accentColor: 'text-amber-800',
    subMenus: ['Skills Training', 'Jobs & Student Schemes'],
  },
  {
    key: 'desk',
    label: 'Forms & Desk',
    headline: 'Official Forms, Portals & Help Desk',
    subtext: 'Downloadable forms & NOCs, CMS/LMS portals, FAQs, contact desk & owner records.',
    accentColor: 'text-slate-800',
    subMenus: ['Portals & Downloads', 'Educare Desk & Records'],
  },
  {
    key: 'school',
    label: 'School System',
    headline: 'Educare Kids Grammar School System Notak',
    subtext: 'Playgroup to Grade 5 · Ali Town, Notak · Regular 08:00 AM–2:00 PM · Pre & Fri 08:00 AM–12:00 PM',
    accentColor: 'text-emerald-950',
    subMenus: ['Campus, Prospectus & ERP'],
    isSeparateSection: true,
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
  const [expandedDrawerGroups, setExpandedDrawerGroups] = useState<Record<MegaMenuKey, boolean>>({
    school: true,
    aiou: true,
    bise: false,
    career: false,
    desk: false,
  });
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

  // Automatically expand the drawer group containing activeTab
  useEffect(() => {
    const current = PORTAL_NAV_ITEMS.find((i) => i.id === activeTab);
    if (current) {
      setExpandedDrawerGroups((prev) =>
        prev[current.menuGroup] ? prev : { ...prev, [current.menuGroup]: true }
      );
    }
  }, [activeTab]);

  const whatsappUrl = `https://wa.me/${HELPDESK_WHATSAPP}?text=${encodeURIComponent(
    'Hello Educare Help Desk (03451291610), I need assistance regarding BISE Sargodha / AIOU / School System programs.'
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

  const toggleDrawerGroup = (key: MegaMenuKey) => {
    setExpandedDrawerGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const mainHelpDeskCategories = MEGA_MENU_CATEGORIES.filter((c) => !c.isSeparateSection);
  const schoolCategory = MEGA_MENU_CATEGORIES.find((c) => c.isSeparateSection)!;
  const activeMegaMeta = MEGA_MENU_CATEGORIES.find((m) => m.key === openMegaMenu);

  const normalizedMenuSearch = menuSearch.trim().toLowerCase();
  const megaSearchMatches = normalizedMenuSearch
    ? PORTAL_NAV_ITEMS.filter(
        (item) =>
          item.label.toLowerCase().includes(normalizedMenuSearch) ||
          item.desc.toLowerCase().includes(normalizedMenuSearch) ||
          item.subMenu.toLowerCase().includes(normalizedMenuSearch) ||
          (item.tag && item.tag.toLowerCase().includes(normalizedMenuSearch))
      )
    : [];

  const normalizedDrawerSearch = drawerSearch.trim().toLowerCase();
  const filteredDrawerItems = normalizedDrawerSearch
    ? PORTAL_NAV_ITEMS.filter(
        (item) =>
          item.label.toLowerCase().includes(normalizedDrawerSearch) ||
          item.desc.toLowerCase().includes(normalizedDrawerSearch) ||
          item.subMenu.toLowerCase().includes(normalizedDrawerSearch) ||
          (item.tag && item.tag.toLowerCase().includes(normalizedDrawerSearch))
      )
    : PORTAL_NAV_ITEMS;

  const isSchoolActive =
    openMegaMenu === 'school' ||
    PORTAL_NAV_ITEMS.some((i) => i.menuGroup === 'school' && i.id === activeTab);

  return (
    <header ref={headerRef} className="sticky top-0 z-50 bg-white border-b border-sky-200 shadow-xs">
      {/* Colorful Brand Accent Strip */}
      <div className="h-1 w-full bg-blue-600 bg-gradient-to-r from-blue-600 via-teal-500 to-amber-400" aria-hidden="true" />
      {/* Live Academic News Ticker */}
      <NewsTicker onSelectTab={handleSelectTab} />

      {/* Main 3-Zone Top Bar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-5 xl:px-6 h-14 sm:h-[70px] flex items-center justify-between gap-2 sm:gap-3 xl:gap-6">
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

        {/* Zone 2: Desktop Main Menu (4 Help Desk Groups + Separated School System Portion) */}
        <nav aria-label="Primary Mega Menu Navigation" className="hidden lg:flex items-center gap-3 xl:gap-5">
          {mainHelpDeskCategories.map((cat) => {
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

          {/* Clear Divider + Separate School System Main Menu Button */}
          <span className="h-5 w-px bg-slate-300 shrink-0" aria-hidden="true" />
          <button
            type="button"
            aria-expanded={openMegaMenu === 'school'}
            onClick={() => {
              setMenuSearch('');
              setOpenMegaMenu((prev) => (prev === 'school' ? null : 'school'));
            }}
            className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs xl:text-sm font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
              isSchoolActive
                ? 'bg-emerald-950 text-amber-300 border-emerald-950'
                : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-950 border-emerald-300'
            }`}
          >
            <GraduationCap className="w-4 h-4 shrink-0" />
            <span>School System</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-150 ${
                openMegaMenu === 'school' ? 'rotate-180' : ''
              }`}
            />
          </button>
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

      {/* Desktop Dropdown & Mega Menu Panel (Organized by Sub-Menu) */}
      {openMegaMenu && activeMegaMeta && (
        <div
          role="region"
          aria-label={`${activeMegaMeta.label} Mega Menu`}
          className="hidden lg:block absolute left-0 right-0 top-full bg-white border-t border-b border-slate-200 shadow-2xl z-50"
        >
          <div className="max-w-7xl mx-auto p-6 grid grid-cols-12 gap-6">
            {/* Left Columns: Category Title, Search & Sub-Menus */}
            <div className="col-span-9 space-y-5">
              <div className="flex items-center justify-between gap-4 pb-3 border-b border-slate-200">
                <div>
                  <p className="text-xs font-semibold text-slate-500">
                    {activeMegaMeta.isSeparateSection ? 'Dedicated School Portion' : 'Educare Help Desk Main Menu'}
                  </p>
                  <h3 className={`text-lg font-extrabold font-serif ${activeMegaMeta.accentColor}`}>
                    {activeMegaMeta.headline}
                  </h3>
                  <p className="text-xs text-slate-600">{activeMegaMeta.subtext}</p>
                </div>

                {/* Instant Search Across All 28 Items */}
                <div className="relative w-72 shrink-0">
                  <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={menuSearch}
                    onChange={(e) => setMenuSearch(e.target.value)}
                    placeholder="Search all 28 pages & tools..."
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

              {normalizedMenuSearch ? (
                megaSearchMatches.length === 0 ? (
                  <div className="py-8 text-center text-xs text-slate-500">
                    No portals matching &ldquo;{menuSearch}&rdquo;.
                  </div>
                ) : (
                  <div className="grid grid-cols-2 xl:grid-cols-3 gap-3 max-h-[55vh] overflow-y-auto pr-1">
                    {megaSearchMatches.map((item) => {
                      const Icon = item.icon;
                      const isActive = activeTab === item.id;
                      const parentMeta = MEGA_MENU_CATEGORIES.find((m) => m.key === item.menuGroup);
                      return (
                        <button
                          key={item.id}
                          onClick={() => handleSelectTab(item.id)}
                          className={`text-left p-3.5 rounded-xl border transition-all flex items-start gap-3 cursor-pointer ${
                            isActive
                              ? 'bg-sky-50 border-blue-500 ring-1 ring-blue-500'
                              : 'bg-white hover:bg-sky-50/50 border-slate-200 hover:border-sky-300'
                          }`}
                        >
                          <div className={`w-9 h-9 rounded-lg ${item.iconBg} flex items-center justify-center shrink-0`}>
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="min-w-0 flex-1 space-y-0.5">
                            <span className="text-[11px] font-semibold text-slate-500 block truncate">
                              {parentMeta?.label} · {item.subMenu}
                            </span>
                            <span className="text-xs font-extrabold text-slate-900 block truncate">
                              {item.label}
                            </span>
                            <p className="text-xs text-slate-600 line-clamp-1">{item.desc}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )
              ) : activeMegaMeta.isSeparateSection ? (
                /* Dedicated Separate Layout for Educare Kids Grammar School System */
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    {PORTAL_NAV_ITEMS.filter((i) => i.menuGroup === 'school').map((item) => {
                      const Icon = item.icon;
                      const isActive = activeTab === item.id;
                      return (
                        <button
                          key={item.id}
                          onClick={() => handleSelectTab(item.id)}
                          className={`text-left p-4 rounded-2xl border transition-all flex items-start gap-3.5 cursor-pointer ${
                            isActive
                              ? 'bg-emerald-50 border-emerald-700 ring-1 ring-emerald-700'
                              : 'bg-emerald-50/50 hover:bg-emerald-50 border-emerald-200 hover:border-emerald-500'
                          }`}
                        >
                          <div className={`w-11 h-11 rounded-xl ${item.iconBg} flex items-center justify-center shrink-0`}>
                            <Icon className="w-5 h-5" />
                          </div>
                          <div className="min-w-0 flex-1 space-y-1">
                            <span className="text-sm font-extrabold font-serif text-emerald-950 block">
                              {item.label}
                            </span>
                            <p className="text-xs text-slate-700 leading-relaxed">{item.desc}</p>
                            {item.tag && (
                              <span className="inline-block text-xs font-bold text-emerald-800 pt-0.5">
                                {item.tag}
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 pt-2 border-t border-slate-100">
                    <span><strong>Regular:</strong> 08:00 AM – 2:00 PM</span>
                    <span aria-hidden="true">·</span>
                    <span><strong>Pre-Classes &amp; Friday:</strong> 08:00 AM – 12:00 PM</span>
                    <span aria-hidden="true">·</span>
                    <span><strong>Campus:</strong> Ali Town, Notak</span>
                  </div>
                </div>
              ) : (
                /* Sub-Menu Columns for Main Help Desk Categories */
                <div className="grid grid-cols-2 gap-6 max-h-[58vh] overflow-y-auto pr-1">
                  {activeMegaMeta.subMenus.map((subName) => {
                    const subItems = PORTAL_NAV_ITEMS.filter(
                      (item) => item.menuGroup === activeMegaMeta.key && item.subMenu === subName
                    );
                    return (
                      <div key={subName} className="space-y-2.5">
                        <div className="flex items-center justify-between pb-1.5 border-b border-slate-200">
                          <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-wide">
                            {subName}
                          </h4>
                          <span className="text-[11px] font-mono text-slate-500 tabular-nums">
                            {subItems.length}
                          </span>
                        </div>
                        <div className="space-y-2">
                          {subItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = activeTab === item.id;
                            return (
                              <button
                                key={item.id}
                                onClick={() => handleSelectTab(item.id)}
                                className={`w-full text-left p-3 rounded-xl border transition-all flex items-start gap-3 cursor-pointer ${
                                  isActive
                                    ? 'bg-sky-50 border-blue-500 ring-1 ring-blue-500'
                                    : 'bg-white hover:bg-sky-50/50 border-slate-200 hover:border-sky-300'
                                }`}
                              >
                                <div className={`w-9 h-9 rounded-lg ${item.iconBg} flex items-center justify-center shrink-0`}>
                                  <Icon className="w-4 h-4" />
                                </div>
                                <div className="min-w-0 flex-1 space-y-0.5">
                                  <span className="text-xs font-extrabold text-slate-900 block truncate">
                                    {item.label}
                                  </span>
                                  <p className="text-xs text-slate-600 line-clamp-1 leading-snug">
                                    {item.desc}
                                  </p>
                                  {item.tag && (
                                    <span className="inline-block text-[11px] font-bold text-teal-700">
                                      {item.tag}
                                    </span>
                                  )}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Right Column: Helpline & Utility Card */}
            <div
              className={`col-span-3 text-white rounded-2xl p-5 flex flex-col justify-between gap-4 ${
                activeMegaMeta.isSeparateSection
                  ? 'bg-emerald-950 bg-gradient-to-br from-emerald-950 via-teal-900 to-slate-900'
                  : 'bg-blue-900 bg-gradient-to-br from-blue-900 via-teal-800 to-emerald-800'
              }`}
            >
              <div className="space-y-2">
                <span className="text-xs font-bold text-amber-300">
                  {activeMegaMeta.isSeparateSection ? 'EKGS Notak Campus' : 'Student Support'}
                </span>
                <h4 className="text-base font-extrabold font-serif text-white">
                  {activeMegaMeta.isSeparateSection
                    ? 'Admissions 2027 & Prospectus Desk'
                    : 'Direct Helpline & Print Utilities'}
                </h4>
                <p className="text-xs text-sky-100 leading-relaxed">
                  {activeMegaMeta.isSeparateSection
                    ? 'Call or WhatsApp for Playgroup to Grade 5 admission, monthly tuition, uniform & prospectus.'
                    : 'Need urgent guidance on AIOU course codes, CMS challans, or BISE Sargodha admissions?'}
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
                  <span>WhatsApp Desk</span>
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

      {/* Mobile Drawer Overlay (Separated School System + Collapsible Main/Sub-Menus) */}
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
                  placeholder="Search all 28 pages & tools..."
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

            {/* Scrollable Accordion Menus (Separate School System + 4 Main Help Desk Menus) */}
            <div className="flex-1 overflow-y-auto p-3 space-y-3">
              {normalizedDrawerSearch ? (
                filteredDrawerItems.length === 0 ? (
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
                  <div className="space-y-2">
                    {filteredDrawerItems.map((item) => {
                      const Icon = item.icon;
                      const isActive = activeTab === item.id;
                      const parentMeta = MEGA_MENU_CATEGORIES.find((m) => m.key === item.menuGroup);
                      return (
                        <button
                          key={item.id}
                          onClick={() => handleSelectTab(item.id)}
                          className={`w-full min-h-[52px] text-left p-3 rounded-xl border transition-all flex items-center justify-between gap-3 cursor-pointer ${
                            isActive
                              ? 'bg-blue-700 bg-gradient-to-r from-blue-700 to-teal-600 text-white border-blue-800 shadow-sm'
                              : 'bg-white hover:bg-sky-50/70 text-slate-900 border-slate-200'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div
                              className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                                isActive ? 'bg-amber-400 text-slate-950' : item.iconBg
                              }`}
                            >
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <span
                                className={`block text-[10px] font-semibold truncate ${
                                  isActive ? 'text-sky-100' : 'text-slate-500'
                                }`}
                              >
                                {parentMeta?.label} · {item.subMenu}
                              </span>
                              <span className="block text-xs font-bold truncate">{item.label}</span>
                            </div>
                          </div>
                          <ChevronRight className={`w-4 h-4 shrink-0 ${isActive ? 'text-amber-300' : 'text-slate-500'}`} />
                        </button>
                      );
                    })}
                  </div>
                )
              ) : (
                <>
                  {/* Main Help Desk Menu Accordions */}
                  <div className="space-y-2">
                    <p className="px-1 text-[11px] font-extrabold text-slate-500 uppercase tracking-wider">
                      Educare Help Desk (26 Pages)
                    </p>
                    {mainHelpDeskCategories.map((cat) => {
                      const isExpanded = expandedDrawerGroups[cat.key];
                      const catItems = PORTAL_NAV_ITEMS.filter((i) => i.menuGroup === cat.key);
                      return (
                        <div key={cat.key} className="border border-slate-200 rounded-2xl overflow-hidden bg-white">
                          <button
                            type="button"
                            onClick={() => toggleDrawerGroup(cat.key)}
                            className="w-full min-h-[46px] px-3.5 py-2.5 flex items-center justify-between gap-2 text-left hover:bg-slate-50 cursor-pointer"
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <span className={`text-sm font-extrabold truncate ${cat.accentColor}`}>
                                {cat.label}
                              </span>
                              <span className="text-[11px] font-mono text-slate-500 tabular-nums">
                                ({catItems.length})
                              </span>
                            </div>
                            <ChevronDown
                              className={`w-4 h-4 text-slate-500 transition-transform shrink-0 ${
                                isExpanded ? 'rotate-180' : ''
                              }`}
                            />
                          </button>

                          {isExpanded && (
                            <div className="px-2.5 pb-2.5 pt-1 space-y-3 border-t border-slate-100 bg-slate-50/60">
                              {cat.subMenus.map((subName) => {
                                const subItems = catItems.filter((i) => i.subMenu === subName);
                                return (
                                  <div key={subName} className="space-y-1.5">
                                    <p className="px-1.5 text-[10px] font-bold text-slate-500 uppercase tracking-wide">
                                      {subName}
                                    </p>
                                    {subItems.map((item) => {
                                      const Icon = item.icon;
                                      const isActive = activeTab === item.id;
                                      return (
                                        <button
                                          key={item.id}
                                          onClick={() => handleSelectTab(item.id)}
                                          className={`w-full min-h-[44px] text-left px-2.5 py-2 rounded-xl border transition-all flex items-center justify-between gap-2.5 cursor-pointer ${
                                            isActive
                                              ? 'bg-blue-700 text-white border-blue-800'
                                              : 'bg-white hover:bg-sky-50 text-slate-900 border-slate-200'
                                          }`}
                                        >
                                          <div className="flex items-center gap-2.5 min-w-0">
                                            <div
                                              className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                                                isActive ? 'bg-amber-400 text-slate-950' : item.iconBg
                                              }`}
                                            >
                                              <Icon className="w-4 h-4" />
                                            </div>
                                            <span className="text-xs font-bold truncate">{item.shortLabel}</span>
                                          </div>
                                          <ChevronRight className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-amber-300' : 'text-slate-400'}`} />
                                        </button>
                                      );
                                    })}
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Separate School System Portion with Main Title */}
                  <div className="pt-2 border-t border-slate-200 space-y-2">
                    <p className="px-1 text-[11px] font-extrabold text-emerald-900 uppercase tracking-wider">
                      School System
                    </p>
                    <div className="border border-emerald-300 rounded-2xl overflow-hidden bg-emerald-50/60">
                      <button
                        type="button"
                        onClick={() => toggleDrawerGroup('school')}
                        className="w-full min-h-[50px] px-3.5 py-2.5 flex items-center justify-between gap-2 text-left bg-emerald-950 text-white cursor-pointer"
                      >
                        <div className="min-w-0">
                          <span className="block text-xs font-extrabold font-serif text-amber-300 truncate">
                            {schoolCategory.headline}
                          </span>
                          <span className="block text-[10px] text-emerald-200">
                            Playgroup–Grade 5 · Ali Town, Notak
                          </span>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-amber-300 transition-transform shrink-0 ${
                            expandedDrawerGroups.school ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {expandedDrawerGroups.school && (
                        <div className="p-2.5 space-y-1.5">
                          {PORTAL_NAV_ITEMS.filter((i) => i.menuGroup === 'school').map((item) => {
                            const Icon = item.icon;
                            const isActive = activeTab === item.id;
                            return (
                              <button
                                key={item.id}
                                onClick={() => handleSelectTab(item.id)}
                                className={`w-full min-h-[46px] text-left px-2.5 py-2 rounded-xl border transition-all flex items-center justify-between gap-2.5 cursor-pointer ${
                                  isActive
                                    ? 'bg-emerald-800 text-white border-emerald-900'
                                    : 'bg-white hover:bg-emerald-50 text-slate-900 border-emerald-200'
                                }`}
                              >
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <div
                                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                                      isActive ? 'bg-amber-400 text-slate-950' : item.iconBg
                                    }`}
                                  >
                                    <Icon className="w-4 h-4" />
                                  </div>
                                  <div className="min-w-0">
                                    <span className="block text-xs font-bold truncate">{item.shortLabel}</span>
                                    <span className={`block text-[10px] truncate ${isActive ? 'text-emerald-100' : 'text-slate-500'}`}>
                                      {item.tag}
                                    </span>
                                  </div>
                                </div>
                                <ChevronRight className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-amber-300' : 'text-emerald-700'}`} />
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                </>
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

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Header,
  PORTAL_NAV_ITEMS,
  MEGA_MENU_CATEGORIES,
  FEATURED_NAV_IDS,
  MegaMenuKey,
} from './components/Header';
import {
  buildPortalTabHref,
  resolveInitialTabFromLocation,
  syncUrlWithTab,
} from './utils/portalLinks';
import { ProgramsGrid } from './components/ProgramsGrid';
import { AiAssignmentSolver } from './components/AiAssignmentSolver';
import { SolvedAssignmentsHub } from './components/SolvedAssignmentsHub';
import { CoverPageMaker } from './components/CoverPageMaker';
import { FeeCalculator } from './components/FeeCalculator';
import { PortalsAndLinks } from './components/PortalsAndLinks';
import { ContactEducare } from './components/ContactEducare';
import { JobsPortal } from './components/JobsPortal';
import { ExamCountdown } from './components/ExamCountdown';
import { BiseSargodhaPortal } from './components/BiseSargodhaPortal';
import { FaqSection } from './components/FaqSection';
import { StudyResources } from './components/StudyResources';
import { AcademicUpdates } from './components/AcademicUpdates';
import { AcademicCalendar } from './components/AcademicCalendar';
import { AiouAdmissionsResultsHub } from './components/AiouAdmissionsResultsHub';
import { FormsDownloadHub } from './components/FormsDownloadHub';
import { TypingPortal } from './components/TypingPortal';
import { SpokenEnglishPortal } from './components/SpokenEnglishPortal';
import { WebsiteDescriptionCard } from './components/WebsiteDescriptionCard';
import { StudentsSheetPortal } from './components/StudentsSheetPortal';
import { PunjabPaperMaker, PaperMakerLaunchPreset } from './components/PunjabPaperMaker';
import { BiseSargodhaNotes } from './components/BiseSargodhaNotes';
import { PunjabTestSessionPortal } from './components/PunjabTestSessionPortal';
import { SchoolManagementPortal } from './components/SchoolManagementPortal';
import { OnlineAdmissionForm } from './components/school/OnlineAdmissionForm';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { InquiryModal } from './components/InquiryModal';
import { LiveChatWidget } from './components/LiveChatWidget';
import { ProgramLevel } from './types';
import {
  GraduationCap,
  CalendarDays,
  FileDown,
  Sparkles,
  Menu,
} from 'lucide-react';

type NavGroupFilter = 'top' | MegaMenuKey | 'all';
const VALID_TAB_IDS = PORTAL_NAV_ITEMS.map((item) => item.id);
const FEATURED_ID_SET = new Set<string>(FEATURED_NAV_IDS);

export default function App() {
  const [activeTab, setActiveTabState] = useState<string>(() =>
    resolveInitialTabFromLocation(VALID_TAB_IDS, 'programs')
  );
  const [selectedLevel, setSelectedLevel] = useState<ProgramLevel | undefined>(undefined);
  const [selectedCode, setSelectedCode] = useState<string | undefined>(undefined);
  const [isInquiryModalOpen, setIsInquiryModalOpen] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [paperPreset, setPaperPreset] = useState<PaperMakerLaunchPreset | null>(null);
  const [navGroup, setNavGroup] = useState<NavGroupFilter>(() => {
    const initial = resolveInitialTabFromLocation(VALID_TAB_IDS, 'programs');
    if (FEATURED_ID_SET.has(initial)) return 'top';
    const match = PORTAL_NAV_ITEMS.find((i) => i.id === initial);
    return match ? match.menuGroup : 'top';
  });

  const setActiveTab = useCallback((tab: string) => {
    setActiveTabState(tab);
    syncUrlWithTab(tab);
    setNavGroup((prev) => {
      if (prev === 'all') return prev;
      if (FEATURED_ID_SET.has(tab)) return prev === 'top' ? prev : prev;
      const match = PORTAL_NAV_ITEMS.find((i) => i.id === tab);
      return match ? match.menuGroup : prev;
    });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      const next = resolveInitialTabFromLocation(VALID_TAB_IDS, 'programs');
      setActiveTabState(next);
      if (!FEATURED_ID_SET.has(next)) {
        const match = PORTAL_NAV_ITEMS.find((i) => i.id === next);
        if (match) setNavGroup(match.menuGroup);
      }
    };
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, []);

  const visibleNavItems = useMemo(() => {
    if (navGroup === 'all') return PORTAL_NAV_ITEMS;
    if (navGroup === 'top') {
      return FEATURED_NAV_IDS.map((id) => PORTAL_NAV_ITEMS.find((i) => i.id === id)).filter(
        (item): item is (typeof PORTAL_NAV_ITEMS)[number] => Boolean(item)
      );
    }
    return PORTAL_NAV_ITEMS.filter((item) => item.menuGroup === navGroup);
  }, [navGroup]);

  const handleLaunchPaperMaker = (preset: PaperMakerLaunchPreset) => {
    setPaperPreset({ ...preset, nonce: Date.now() });
    setActiveTab('paper-maker');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProgramForAi = (level: ProgramLevel, code?: string) => {
    setSelectedLevel(level);
    setSelectedCode(code);
    setActiveTab('ai-solver');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenInquiry = (level?: ProgramLevel, code?: string) => {
    if (level) setSelectedLevel(level);
    if (code) setSelectedCode(code);
    setIsInquiryModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-sky-50 bg-gradient-to-br from-sky-50 via-white to-emerald-50/70 text-slate-900 font-sans flex flex-col selection:bg-amber-200 selection:text-slate-900">
      {/* Top Header with Dropdown & Mega Menu */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenInquiry={() => handleOpenInquiry()}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />

      {/* Organized Main Menu + Sub-Menus + Dedicated School System Portion */}
      <nav
        aria-label="Quick portal navigation bar"
        className="bg-white/95 border-b border-sky-200 no-print shadow-2xs"
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-3 space-y-3">
          {/* Row 1: Main Help Desk Menu Tabs (Left) + Separate School System Portion (Right) */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
            {/* Educare Help Desk Main Menu Tabs */}
            <div className="flex items-center gap-1 bg-sky-50 border border-sky-200 rounded-xl p-1 overflow-x-auto scrollbar-none">
              <button
                type="button"
                onClick={() => setNavGroup('top')}
                className={`min-h-[32px] px-2.5 py-1 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  navGroup === 'top'
                    ? 'bg-white text-blue-900 shadow-2xs'
                    : 'text-slate-600 hover:text-blue-900'
                }`}
              >
                Quick Access ({FEATURED_NAV_IDS.length})
              </button>
              {MEGA_MENU_CATEGORIES.filter((c) => !c.isSeparateSection).map((cat) => {
                const count = PORTAL_NAV_ITEMS.filter((i) => i.menuGroup === cat.key).length;
                const active = navGroup === cat.key;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => setNavGroup(cat.key)}
                    className={`min-h-[32px] px-2.5 py-1 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? 'bg-white text-blue-900 shadow-2xs'
                        : 'text-slate-600 hover:text-blue-900'
                    }`}
                  >
                    {cat.label} ({count})
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => setNavGroup('all')}
                className={`min-h-[32px] px-2.5 py-1 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  navGroup === 'all'
                    ? 'bg-blue-700 text-white shadow-2xs'
                    : 'text-blue-800 hover:bg-white'
                }`}
              >
                All ({PORTAL_NAV_ITEMS.length})
              </button>
            </div>

            {/* Separate School System Portion with Main Title */}
            <div className="flex flex-wrap items-center gap-2 bg-emerald-950 text-white px-3 py-1.5 rounded-xl border border-emerald-800 shrink-0">
              <div className="flex items-center gap-1.5 pr-1">
                <GraduationCap className="w-4 h-4 text-amber-300 shrink-0" />
                <span className="text-xs font-extrabold font-serif text-amber-300 whitespace-nowrap">
                  Educare Kids Grammar School System
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <a
                  href={buildPortalTabHref('school-system')}
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
                      e.preventDefault();
                      setActiveTab('school-system');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                  className={`min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    activeTab === 'school-system'
                      ? 'bg-amber-400 text-slate-950'
                      : 'bg-emerald-800 hover:bg-emerald-700 text-white'
                  }`}
                >
                  School Portal
                </a>
                <a
                  href={buildPortalTabHref('school-admission-form')}
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
                      e.preventDefault();
                      setActiveTab('school-admission-form');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                  className={`min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    activeTab === 'school-admission-form'
                      ? 'bg-amber-400 text-slate-950'
                      : 'bg-white/10 hover:bg-white/20 text-emerald-100'
                  }`}
                >
                  Admission Form
                </a>
              </div>
            </div>
          </div>

          {/* Row 2: Active Category Sub-Menus OR Full 28-Item Organized Directory */}
          {navGroup === 'top' ? (
            <div className="flex flex-wrap items-center gap-1.5">
              {visibleNavItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <a
                    key={item.id}
                    href={buildPortalTabHref(item.id)}
                    onClick={(e) => {
                      if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
                        e.preventDefault();
                        setActiveTab(item.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }
                    }}
                    className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors border cursor-pointer ${
                      isActive
                        ? 'bg-blue-700 bg-gradient-to-r from-blue-700 to-teal-600 text-white border-blue-800 shadow-xs'
                        : 'bg-sky-50/70 hover:bg-amber-50 text-slate-800 hover:text-blue-900 border-sky-200 hover:border-amber-300'
                    }`}
                  >
                    <Icon
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isActive ? 'text-amber-300' : 'text-teal-700'
                      }`}
                    />
                    <span>{item.shortLabel}</span>
                  </a>
                );
              })}
            </div>
          ) : navGroup === 'all' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 pt-1">
              {MEGA_MENU_CATEGORIES.map((cat) => {
                const catItems = PORTAL_NAV_ITEMS.filter((i) => i.menuGroup === cat.key);
                return (
                  <div
                    key={cat.key}
                    className={`rounded-xl border p-3 space-y-2.5 ${
                      cat.isSeparateSection
                        ? 'bg-emerald-50 border-emerald-300'
                        : 'bg-slate-50/80 border-slate-200'
                    }`}
                  >
                    <div className="pb-1.5 border-b border-slate-200/80 flex items-center justify-between gap-2">
                      <span
                        className={`text-xs font-extrabold ${
                          cat.isSeparateSection ? 'font-serif text-emerald-950' : cat.accentColor
                        }`}
                      >
                        {cat.isSeparateSection ? cat.headline : cat.label}
                      </span>
                      <span className="text-[11px] font-mono text-slate-500 tabular-nums shrink-0">
                        {catItems.length}
                      </span>
                    </div>
                    <div className="space-y-2">
                      {cat.subMenus.map((subName) => {
                        const subItems = catItems.filter((i) => i.subMenu === subName);
                        return (
                          <div key={subName} className="space-y-1">
                            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">
                              {subName}
                            </p>
                            <div className="flex flex-wrap gap-1">
                              {subItems.map((item) => {
                                const Icon = item.icon;
                                const isActive = activeTab === item.id;
                                return (
                                  <a
                                    key={item.id}
                                    href={buildPortalTabHref(item.id)}
                                    onClick={(e) => {
                                      if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
                                        e.preventDefault();
                                        setActiveTab(item.id);
                                        window.scrollTo({ top: 0, behavior: 'smooth' });
                                      }
                                    }}
                                    className={`min-h-[30px] px-2.5 py-1 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1 whitespace-nowrap border transition-colors cursor-pointer ${
                                      isActive
                                        ? 'bg-blue-700 text-white border-blue-800'
                                        : 'bg-white hover:bg-sky-50 text-slate-800 border-slate-200 hover:border-sky-300'
                                    }`}
                                  >
                                    <Icon className={`w-3 h-3 shrink-0 ${isActive ? 'text-amber-300' : 'text-teal-700'}`} />
                                    <span>{item.shortLabel}</span>
                                  </a>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            (() => {
              const cat = MEGA_MENU_CATEGORIES.find((c) => c.key === navGroup);
              if (!cat) return null;
              return (
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 pt-0.5">
                  {cat.subMenus.map((subName) => {
                    const subItems = PORTAL_NAV_ITEMS.filter(
                      (i) => i.menuGroup === cat.key && i.subMenu === subName
                    );
                    return (
                      <div key={subName} className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] font-extrabold text-slate-500 uppercase tracking-wide pr-1">
                          {subName}:
                        </span>
                        {subItems.map((item) => {
                          const Icon = item.icon;
                          const isActive = activeTab === item.id;
                          return (
                            <a
                              key={item.id}
                              href={buildPortalTabHref(item.id)}
                              onClick={(e) => {
                                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
                                  e.preventDefault();
                                  setActiveTab(item.id);
                                  window.scrollTo({ top: 0, behavior: 'smooth' });
                                }
                              }}
                              className={`min-h-[34px] px-3 py-1 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors border cursor-pointer ${
                                isActive
                                  ? 'bg-blue-700 bg-gradient-to-r from-blue-700 to-teal-600 text-white border-blue-800 shadow-xs'
                                  : 'bg-sky-50/70 hover:bg-amber-50 text-slate-800 hover:text-blue-900 border-sky-200 hover:border-amber-300'
                              }`}
                            >
                              <Icon
                                className={`w-3.5 h-3.5 shrink-0 ${
                                  isActive ? 'text-amber-300' : 'text-teal-700'
                                }`}
                              />
                              <span>{item.shortLabel}</span>
                            </a>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              );
            })()
          )}
        </div>
      </nav>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 pt-5 sm:pt-7 pb-24 md:pb-12">
        {activeTab === 'programs' && (
          <ProgramsGrid
            onSelectProgramForAi={handleSelectProgramForAi}
            onOpenInquiry={handleOpenInquiry}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'aiou-hub' && (
          <AiouAdmissionsResultsHub
            variant="full"
            onNavigateTab={(tab) => setActiveTab(tab)}
            onOpenInquiry={() => handleOpenInquiry()}
          />
        )}

        {activeTab === 'academic-updates' && (
          <AcademicUpdates
            onNavigateTab={(tab) => setActiveTab(tab)}
            onOpenInquiry={() => handleOpenInquiry()}
          />
        )}

        {activeTab === 'academic-calendar' && (
          <AcademicCalendar
            onNavigateTab={(tab) => setActiveTab(tab)}
            onOpenInquiry={handleOpenInquiry}
          />
        )}

        {activeTab === 'forms-download' && (
          <FormsDownloadHub
            onNavigateTab={(tab) => setActiveTab(tab)}
            onOpenInquiry={(title) => handleOpenInquiry(undefined, title)}
          />
        )}

        {activeTab === 'ai-solver' && (
          <AiAssignmentSolver
            initialLevel={selectedLevel}
            initialCode={selectedCode}
          />
        )}

        {activeTab === 'solved-assignments' && (
          <SolvedAssignmentsHub
            onSelectForAi={handleSelectProgramForAi}
            onOpenInquiry={handleOpenInquiry}
          />
        )}

        {activeTab === 'cover-page' && <CoverPageMaker />}

        {activeTab === 'fee-calculator' && <FeeCalculator />}

        {activeTab === 'faqs' && (
          <FaqSection onNavigateTab={(tab) => setActiveTab(tab)} />
        )}

        {activeTab === 'portals' && <PortalsAndLinks />}

        {activeTab === 'bise-sargodha' && (
          <BiseSargodhaPortal
            onOpenInquiry={() => handleOpenInquiry()}
            onNavigateTab={(tab) => setActiveTab(tab)}
            onLaunchPaperMaker={handleLaunchPaperMaker}
          />
        )}

        {(activeTab === 'jobs' ||
          activeTab === 'schemes' ||
          activeTab === 'scholarships' ||
          activeTab === 'pef') && (
          <JobsPortal
            onNavigateTab={(tab) => setActiveTab(tab)}
            initialTab={
              activeTab === 'schemes'
                ? 'schemes'
                : activeTab === 'scholarships'
                ? 'scholarships'
                : activeTab === 'pef'
                ? 'pef'
                : 'jobs'
            }
          />
        )}

        {activeTab === 'exam-countdown' && (
          <div className="space-y-8">
            <ExamCountdown onNavigateTab={(tab) => setActiveTab(tab)} />
          </div>
        )}

        {activeTab === 'typing-test' && (
          <TypingPortal onNavigateTab={(tab) => setActiveTab(tab)} />
        )}

        {activeTab === 'spoken-english' && (
          <SpokenEnglishPortal
            onNavigateTab={(tab) => setActiveTab(tab)}
            onOpenInquiry={() => handleOpenInquiry()}
          />
        )}

        {activeTab === 'study-resources' && (
          <StudyResources
            onSelectProgramForAi={handleSelectProgramForAi}
            onOpenInquiry={handleOpenInquiry}
          />
        )}

        {activeTab === 'contact' && (
          <ContactEducare
            initialLevel={selectedLevel}
            initialCode={selectedCode}
          />
        )}

        {activeTab === 'about-desk' && (
          <div className="space-y-8 pb-12">
            <WebsiteDescriptionCard
              onOpenInquiry={() => handleOpenInquiry()}
              onNavigateTab={(tab) => {
                setActiveTab(tab);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          </div>
        )}

        {activeTab === 'paper-maker' && (
          <ErrorBoundary>
            <PunjabPaperMaker initialPreset={paperPreset} />
          </ErrorBoundary>
        )}

        {activeTab === 'bise-notes' && (
          <ErrorBoundary>
            <BiseSargodhaNotes onNavigateToPaperMaker={() => setActiveTab('paper-maker')} />
          </ErrorBoundary>
        )}

        {activeTab === 'test-session' && (
          <ErrorBoundary>
            <PunjabTestSessionPortal
              onLaunchPaperMaker={handleLaunchPaperMaker}
              onNavigateTab={(tab) => {
                setActiveTab(tab);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          </ErrorBoundary>
        )}

        {activeTab === 'student-sheet' && (
          <ErrorBoundary>
            <StudentsSheetPortal />
          </ErrorBoundary>
        )}

        {activeTab === 'school-system' && (
          <ErrorBoundary>
            <SchoolManagementPortal
              onOpenOnlineAdmission={() => {
                setActiveTab('school-admission-form');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          </ErrorBoundary>
        )}

        {activeTab === 'school-admission-form' && (
          <ErrorBoundary>
            <OnlineAdmissionForm
              onOpenSchoolPortal={() => {
                setActiveTab('school-system');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          </ErrorBoundary>
        )}
      </main>

      {/* Interactive Live Chat & WhatsApp Widget */}
      <LiveChatWidget
        onNavigateTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenInquiry={() => handleOpenInquiry()}
      />

      {/* Mobile Sticky Bottom Navigation Bar */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-slate-950/95 backdrop-blur-md border-t border-slate-800 text-white px-2 py-1 shadow-2xl"
        aria-label="Mobile Bottom Navigation"
      >
        <div className="flex items-center justify-around">
          <button
            onClick={() => {
              setActiveTab('programs');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`min-h-[44px] flex-1 flex flex-col items-center justify-center py-1 rounded-xl transition-colors ${
              activeTab === 'programs' ? 'text-amber-400 font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <GraduationCap className="w-4 h-4 mb-0.5" />
            <span className="text-[10px]">Programs</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('academic-calendar');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`min-h-[44px] flex-1 flex flex-col items-center justify-center py-1 rounded-xl transition-colors ${
              activeTab === 'academic-calendar' ? 'text-amber-400 font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <CalendarDays className="w-4 h-4 mb-0.5" />
            <span className="text-[10px]">Calendar</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('forms-download');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`min-h-[44px] flex-1 flex flex-col items-center justify-center py-1 rounded-xl transition-colors ${
              activeTab === 'forms-download' ? 'text-amber-400 font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileDown className="w-4 h-4 mb-0.5" />
            <span className="text-[10px]">Forms</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('ai-solver');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`min-h-[44px] flex-1 flex flex-col items-center justify-center py-1 rounded-xl transition-colors ${
              activeTab === 'ai-solver' ? 'text-amber-400 font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sparkles className="w-4 h-4 mb-0.5 text-purple-300" />
            <span className="text-[10px]">AI Solver</span>
          </button>

          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="min-h-[44px] flex-1 flex flex-col items-center justify-center py-1 rounded-xl text-emerald-300 font-semibold"
            aria-label="Open Full Menu Drawer"
          >
            <Menu className="w-4 h-4 mb-0.5" />
            <span className="text-[10px]">More</span>
          </button>
        </div>
      </nav>

      {/* Inquiry Modal */}
      <InquiryModal
        isOpen={isInquiryModalOpen}
        onClose={() => setIsInquiryModalOpen(false)}
        initialLevel={selectedLevel}
        initialCode={selectedCode}
      />

      {/* Footer */}
      <Footer setActiveTab={setActiveTab} />
    </div>
  );
}

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Header, PORTAL_NAV_ITEMS } from './components/Header';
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
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

const VALID_TAB_IDS = PORTAL_NAV_ITEMS.map((item) => item.id);

export default function App() {
  const [activeTab, setActiveTabState] = useState<string>(() =>
    resolveInitialTabFromLocation(VALID_TAB_IDS, 'programs')
  );
  const [selectedLevel, setSelectedLevel] = useState<ProgramLevel | undefined>(undefined);
  const [selectedCode, setSelectedCode] = useState<string | undefined>(undefined);
  const [isInquiryModalOpen, setIsInquiryModalOpen] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [paperPreset, setPaperPreset] = useState<PaperMakerLaunchPreset | null>(null);
  const quickBarRef = useRef<HTMLDivElement>(null);

  const setActiveTab = useCallback((tab: string) => {
    setActiveTabState(tab);
    syncUrlWithTab(tab);
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setActiveTabState(resolveInitialTabFromLocation(VALID_TAB_IDS, 'programs'));
    };
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, []);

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

  const scrollQuickBar = (dir: 'left' | 'right') => {
    quickBarRef.current?.scrollBy({
      left: dir === 'left' ? -260 : 260,
      behavior: 'smooth',
    });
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

      {/* Non-Sticky Quick Portal Ribbon for 1-Click Access Across All Tools */}
      <nav
        aria-label="Quick portal navigation bar"
        className="bg-white/95 border-b border-sky-200 no-print shadow-2xs"
      >
        <div className="max-w-7xl mx-auto px-2 sm:px-6 relative flex items-center gap-1 py-2">
          <button
            type="button"
            onClick={() => scrollQuickBar('left')}
            className="hidden md:flex w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 items-center justify-center shrink-0 border border-slate-200 cursor-pointer"
            aria-label="Scroll quick links left"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div
            ref={quickBarRef}
            onWheel={(e) => {
              if (e.deltaY !== 0) {
                e.currentTarget.scrollLeft += e.deltaY;
              }
            }}
            className="flex-1 flex items-center gap-1.5 overflow-x-auto scrollbar-none scroll-smooth"
          >
            {PORTAL_NAV_ITEMS.map((item) => {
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
                  className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors border cursor-pointer ${
                    isActive
                      ? 'bg-blue-700 bg-gradient-to-r from-blue-700 to-teal-600 text-white border-blue-800 shadow-xs'
                      : 'bg-sky-50/80 hover:bg-amber-50 text-slate-800 hover:text-blue-900 border-sky-200 hover:border-amber-300'
                  }`}
                >
                  <Icon
                    className={`w-3.5 h-3.5 ${
                      isActive ? 'text-amber-300' : 'text-teal-700'
                    }`}
                  />
                  <span>{item.shortLabel}</span>
                </a>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollQuickBar('right')}
            className="hidden md:flex w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 items-center justify-center shrink-0 border border-slate-200 cursor-pointer"
            aria-label="Scroll quick links right"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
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

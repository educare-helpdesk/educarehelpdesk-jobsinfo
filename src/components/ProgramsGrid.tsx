import React, { useState, useMemo, useEffect } from 'react';
import { ProgramLevel, ProgramInfo } from '../types';
import { AIOU_PROGRAMS, HELPDESK_PHONE, HELPDESK_WHATSAPP } from '../data/aiouData';
import {
  BookOpen,
  Clock,
  Layers,
  Sparkles,
  Phone,
  MessageCircle,
  ArrowRight,
  Search,
  SlidersHorizontal,
  X,
  RotateCcw,
  GraduationCap,
  CheckCircle2,
  Eye,
} from 'lucide-react';
import { HeroSpotlightCarousel } from './HeroSpotlightCarousel';
import { QuickExamTipsCarousel } from './QuickExamTipsCarousel';
import { StudentQuickStats } from './StudentQuickStats';
import { WebsiteDescriptionCard } from './WebsiteDescriptionCard';
import { QuickGuidanceForm } from './QuickGuidanceForm';
import { VisualLearningGallery } from './VisualLearningGallery';
import { AiouAdmissionsResultsHub } from './AiouAdmissionsResultsHub';

interface ProgramsGridProps {
  onSelectProgramForAi: (level: ProgramLevel, code?: string) => void;
  onOpenInquiry: (level?: ProgramLevel) => void;
  setActiveTab: (tab: string) => void;
}

type SortOption = 'recommended' | 'fee-asc' | 'fee-desc' | 'semesters-asc' | 'alpha';
type DurationFilter = 'all' | 'short' | 'medium' | 'long';

export const ProgramsGrid: React.FC<ProgramsGridProps> = ({
  onSelectProgramForAi,
  onOpenInquiry,
  setActiveTab,
}) => {
  const [selectedLevel, setSelectedLevel] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<SortOption>('recommended');
  const [durationFilter, setDurationFilter] = useState<DurationFilter>('all');
  const [expandedProgram, setExpandedProgram] = useState<string | null>(null);
  const [modalProgram, setModalProgram] = useState<ProgramInfo | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalProgram(null);
    };
    if (modalProgram) {
      window.addEventListener('keydown', onKeyDown);
      return () => window.removeEventListener('keydown', onKeyDown);
    }
  }, [modalProgram]);

  const levels: (ProgramLevel | 'All')[] = [
    'All',
    'Matric',
    'FA / Intermediate',
    'BA / AD',
    'BS (4-Year)',
    'B.Ed',
    'Master / PGD',
    'M.Phil / MS',
    'Ph.D.',
  ];

  const filteredAndSortedPrograms = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = AIOU_PROGRAMS.filter((p) => {
      if (selectedLevel !== 'All' && p.level !== selectedLevel) return false;

      if (durationFilter === 'short' && p.semesters > 2) return false;
      if (durationFilter === 'medium' && (p.semesters < 3 || p.semesters > 4)) return false;
      if (durationFilter === 'long' && p.semesters < 5) return false;

      if (q) {
        const matchesTitle = p.title.toLowerCase().includes(q);
        const matchesLevel = p.level.toLowerCase().includes(q);
        const matchesDesc = p.description.toLowerCase().includes(q);
        const matchesCode = p.popularCodes.some((c) => c.toLowerCase().includes(q));
        const matchesCourse = p.coursesSample.some(
          (c) => c.code.toLowerCase().includes(q) || c.name.toLowerCase().includes(q)
        );
        if (!matchesTitle && !matchesLevel && !matchesDesc && !matchesCode && !matchesCourse) {
          return false;
        }
      }

      return true;
    });

    const sorted = [...list];
    if (sortBy === 'fee-asc') {
      sorted.sort((a, b) => a.estimatedFeePerSemester - b.estimatedFeePerSemester);
    } else if (sortBy === 'fee-desc') {
      sorted.sort((a, b) => b.estimatedFeePerSemester - a.estimatedFeePerSemester);
    } else if (sortBy === 'semesters-asc') {
      sorted.sort((a, b) => a.semesters - b.semesters);
    } else if (sortBy === 'alpha') {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    }
    return sorted;
  }, [selectedLevel, searchQuery, sortBy, durationFilter]);

  const hasActiveFilters =
    selectedLevel !== 'All' || searchQuery.trim() !== '' || sortBy !== 'recommended' || durationFilter !== 'all';

  const resetFilters = () => {
    setSelectedLevel('All');
    setSearchQuery('');
    setSortBy('recommended');
    setDurationFilter('all');
  };

  const getLevelTheme = (lvl: string) => {
    if (lvl.includes('Matric')) {
      return {
        topBar: 'border-t-2 border-t-emerald-600',
        accentText: 'text-emerald-800',
        btn: 'bg-emerald-700 hover:bg-emerald-800 text-white',
        codeBg: 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100',
      };
    }
    if (lvl.includes('Intermediate') || lvl.includes('FA')) {
      return {
        topBar: 'border-t-2 border-t-blue-600',
        accentText: 'text-blue-800',
        btn: 'bg-blue-700 hover:bg-blue-800 text-white',
        codeBg: 'bg-blue-50 text-blue-900 border-blue-200 hover:bg-blue-100',
      };
    }
    if (lvl.includes('Associate') || lvl.includes('BA')) {
      return {
        topBar: 'border-t-2 border-t-indigo-600',
        accentText: 'text-indigo-800',
        btn: 'bg-indigo-700 hover:bg-indigo-800 text-white',
        codeBg: 'bg-indigo-50 text-indigo-900 border-indigo-200 hover:bg-indigo-100',
      };
    }
    if (lvl.includes('BS')) {
      return {
        topBar: 'border-t-2 border-t-teal-600',
        accentText: 'text-teal-800',
        btn: 'bg-teal-700 hover:bg-teal-800 text-white',
        codeBg: 'bg-teal-50 text-teal-900 border-teal-200 hover:bg-teal-100',
      };
    }
    if (lvl.includes('B.Ed')) {
      return {
        topBar: 'border-t-2 border-t-amber-500',
        accentText: 'text-amber-800',
        btn: 'bg-amber-600 hover:bg-amber-700 text-white',
        codeBg: 'bg-amber-50 text-amber-900 border-amber-200 hover:bg-amber-100',
      };
    }
    if (lvl.includes('Master') || lvl.includes('PGD')) {
      return {
        topBar: 'border-t-2 border-t-rose-600',
        accentText: 'text-rose-800',
        btn: 'bg-rose-700 hover:bg-rose-800 text-white',
        codeBg: 'bg-rose-50 text-rose-900 border-rose-200 hover:bg-rose-100',
      };
    }
    if (lvl.includes('M.Phil')) {
      return {
        topBar: 'border-t-2 border-t-purple-600',
        accentText: 'text-purple-800',
        btn: 'bg-purple-700 hover:bg-purple-800 text-white',
        codeBg: 'bg-purple-50 text-purple-900 border-purple-200 hover:bg-purple-100',
      };
    }
    if (lvl.includes('Ph.D')) {
      return {
        topBar: 'border-t-2 border-t-fuchsia-600',
        accentText: 'text-fuchsia-900',
        btn: 'bg-fuchsia-800 hover:bg-fuchsia-900 text-white',
        codeBg: 'bg-fuchsia-50 text-fuchsia-900 border-fuchsia-200 hover:bg-fuchsia-100',
      };
    }
    return {
      topBar: 'border-t-2 border-t-sky-600',
      accentText: 'text-sky-800',
      btn: 'bg-sky-700 hover:bg-sky-800 text-white',
      codeBg: 'bg-sky-50 text-sky-900 border-sky-200 hover:bg-sky-100',
    };
  };

  return (
    <div className="space-y-10 pb-12">
      {/* 1. Editorial Hero + Quick Launch Strip + Featured Showcase Slider */}
      <HeroSpotlightCarousel
        onSelectTab={setActiveTab}
        onOpenInquiry={(lvl) => onOpenInquiry(lvl)}
      />

      {/* 1b. Easy-Access AIOU Spring 2027 Admission Ad & All-Program Results Hub */}
      <AiouAdmissionsResultsHub
        variant="home"
        onNavigateTab={setActiveTab}
        onOpenInquiry={() => onOpenInquiry()}
      />

      {/* 2. AIOU Academic Programs Explorer with Filter & Sort Controls */}
      <section id="programs-explorer" className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold text-emerald-800">
              Allama Iqbal Open University · Complete Catalog
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 font-serif">
              Explore Academic Programs
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              Filter by level, search any course code, sort by semester fee, or preview full course outlines.
            </p>
          </div>
          <div className="text-xs font-semibold text-slate-600 tabular-nums whitespace-nowrap">
            Showing <strong className="text-slate-950">{filteredAndSortedPrograms.length}</strong> of{' '}
            {AIOU_PROGRAMS.length} programs
          </div>
        </div>

        {/* Filter & Sort Control Bar */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-2xs space-y-3.5">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            {/* Search Box */}
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search program, degree, or course code (e.g. 8601)..."
                aria-label="Search AIOU programs and course codes"
                className="w-full pl-10 pr-8 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-base sm:text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
                  aria-label="Clear search query"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Duration Filter */}
            <div className="md:col-span-3">
              <label className="sr-only" htmlFor="program-duration-filter">
                Filter by duration
              </label>
              <div className="relative flex items-center">
                <Clock className="w-3.5 h-3.5 text-slate-500 absolute left-3 pointer-events-none" />
                <select
                  id="program-duration-filter"
                  value={durationFilter}
                  onChange={(e) => setDurationFilter(e.target.value as DurationFilter)}
                  className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-base sm:text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                >
                  <option value="all">Duration: All Semesters</option>
                  <option value="short">Short (1–2 Semesters)</option>
                  <option value="medium">Standard (3–4 Semesters)</option>
                  <option value="long">Degree Track (5+ Semesters)</option>
                </select>
              </div>
            </div>

            {/* Sort Selector */}
            <div className="md:col-span-3">
              <label className="sr-only" htmlFor="program-sort-select">
                Sort programs
              </label>
              <div className="relative flex items-center">
                <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500 absolute left-3 pointer-events-none" />
                <select
                  id="program-sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-base sm:text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                >
                  <option value="recommended">Sort: Recommended</option>
                  <option value="fee-asc">Fee: Low to High</option>
                  <option value="fee-desc">Fee: High to Low</option>
                  <option value="semesters-asc">Semesters: Fewest First</option>
                  <option value="alpha">Title: A to Z</option>
                </select>
              </div>
            </div>

            {/* Reset Button */}
            <div className="md:col-span-1 flex justify-end">
              <button
                type="button"
                onClick={resetFilters}
                disabled={!hasActiveFilters}
                title="Reset all filters and sorting"
                className="w-full md:w-auto min-h-[40px] px-3 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 disabled:opacity-40 text-slate-700 text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="md:hidden lg:inline">Reset</span>
              </button>
            </div>
          </div>

          {/* Interactive Level Filter Buttons */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none pt-1 border-t border-slate-100">
            {levels.map((lvl) => {
              const isSelected = selectedLevel === lvl;
              return (
                <button
                  key={lvl}
                  onClick={() => setSelectedLevel(lvl)}
                  className={`min-h-[36px] px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-emerald-900 text-white shadow-2xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-emerald-50 hover:text-emerald-950'
                  }`}
                >
                  {lvl}
                </button>
              );
            })}
          </div>
        </div>

        {/* Programs Cards Grid */}
        {filteredAndSortedPrograms.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-3">
            <GraduationCap className="w-10 h-10 text-slate-400 mx-auto" />
            <h3 className="text-lg font-bold text-slate-900 font-serif">
              No Programs Matched Your Filter
            </h3>
            <p className="text-xs text-slate-600 max-w-md mx-auto">
              Try clearing your search keyword or switching back to &ldquo;All&rdquo; academic levels.
            </p>
            <button
              onClick={resetFilters}
              className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold rounded-xl cursor-pointer"
            >
              Show All Programs
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAndSortedPrograms.map((program) => {
              const isExpanded = expandedProgram === program.id;
              const theme = getLevelTheme(program.level);

              return (
                <div
                  key={program.id}
                  className={`bg-white rounded-2xl border border-slate-200 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group ${theme.topBar}`}
                >
                  <div className="p-6 space-y-3.5">
                    {/* Clean Unboxed Metadata Header */}
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span className={`font-bold ${theme.accentText}`}>{program.level}</span>
                      <span className="font-mono font-bold text-slate-900 tabular-nums">
                        PKR {program.estimatedFeePerSemester.toLocaleString()} / sem
                      </span>
                    </div>

                    <h3 className="text-lg font-extrabold text-slate-950 font-serif leading-snug">
                      {program.title}
                    </h3>

                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                      {program.description}
                    </p>

                    {/* Clean Program Meta Line */}
                    <div className="grid grid-cols-2 gap-2 text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                        <span>{program.duration}</span>
                      </div>
                      <div className="flex items-center gap-1.5 tabular-nums">
                        <Layers className="w-3.5 h-3.5 text-blue-700 shrink-0" />
                        <span>{program.semesters} Semesters</span>
                      </div>
                    </div>

                    <div className="text-xs text-slate-700">
                      <span className="font-bold text-slate-900">Eligibility: </span>
                      {program.eligibility}
                    </div>

                    {/* Interactive Course Code Buttons */}
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-bold text-slate-500 block">
                        Quick AI Solver Codes
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {program.popularCodes.map((code) => (
                          <button
                            key={code}
                            onClick={() => onSelectProgramForAi(program.level, code)}
                            className={`${theme.codeBg} text-xs font-mono font-bold px-2.5 py-1 rounded-lg border transition-colors inline-flex items-center gap-1 cursor-pointer`}
                            title={`Open AI Assignment Solver for Code ${code}`}
                          >
                            <span>{code}</span>
                            <Sparkles className="w-3 h-3 text-amber-500" />
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Inline Expandable Curriculum */}
                    {isExpanded && (
                      <div className="pt-3 border-t border-slate-100 space-y-2 text-xs">
                        <h4 className="font-bold text-slate-900">Sample Course Curriculum:</h4>
                        <div className="space-y-1 bg-slate-50 p-2.5 rounded-xl border border-slate-200/80">
                          {program.coursesSample.map((course) => (
                            <div
                              key={course.code}
                              className="flex justify-between items-center text-slate-700 py-1 border-b border-slate-200/50 last:border-0"
                            >
                              <div className="pr-2">
                                <span className="font-mono font-bold text-emerald-800">[{course.code}]</span>{' '}
                                {course.name}
                              </div>
                              <span className="text-[11px] font-mono text-slate-600 shrink-0 tabular-nums">
                                {course.credits} Cr
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Card Footer Actions */}
                  <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 space-y-2.5">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onSelectProgramForAi(program.level)}
                        className={`flex-1 min-h-[40px] ${theme.btn} text-xs font-bold py-2 px-3 rounded-xl transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer`}
                      >
                        <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                        <span>AI Helper</span>
                      </button>

                      <button
                        onClick={() => setModalProgram(program)}
                        className="min-h-[40px] bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 text-xs font-bold py-2 px-3 rounded-xl transition-colors inline-flex items-center gap-1 cursor-pointer"
                        title="Open full Curriculum & Fee modal"
                      >
                        <Eye className="w-3.5 h-3.5 text-emerald-700" />
                        <span>Preview</span>
                      </button>

                      <button
                        onClick={() => setExpandedProgram(isExpanded ? null : program.id)}
                        className="min-h-[40px] bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-semibold py-2 px-3 rounded-xl transition-colors cursor-pointer"
                      >
                        {isExpanded ? 'Less' : 'Courses'}
                      </button>
                    </div>

                    <div className="flex justify-between items-center text-xs pt-0.5">
                      <button
                        onClick={() => onOpenInquiry(program.level)}
                        className="text-emerald-800 hover:text-emerald-950 font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <span>Inquire Admission</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>

                      <a
                        href={`https://wa.me/${HELPDESK_WHATSAPP}?text=${encodeURIComponent(
                          `Hello Educare Help Desk, I need assistance for AIOU ${program.title}`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-700 hover:text-emerald-900 font-bold inline-flex items-center gap-1"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* 3. Student Quick-Stats Dashboard Widget */}
      <StudentQuickStats
        onSelectProgramForAi={onSelectProgramForAi}
        onOpenInquiry={onOpenInquiry}
        setActiveTab={setActiveTab}
      />

      {/* 4. Visual Study Posters, Keyboard Chart & Campus Gallery */}
      <VisualLearningGallery onNavigateTab={setActiveTab} />

      {/* 5. Interactive Quick Exam Tips Carousel */}
      <QuickExamTipsCarousel onNavigateTab={setActiveTab} onOpenInquiry={onOpenInquiry} />

      {/* 6. Inline Forms & Contact Widget */}
      <QuickGuidanceForm />

      {/* 7. Official Educare Mission & Service Pillars */}
      <WebsiteDescriptionCard onOpenInquiry={() => onOpenInquiry()} onNavigateTab={setActiveTab} />

      {/* Program Quick-View Modal / Pop-up */}
      {modalProgram && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${modalProgram.title} Curriculum and Fee Details`}
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
          onClick={() => setModalProgram(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[88vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-emerald-950 to-slate-900 text-white p-5 flex items-start justify-between gap-4 border-b border-emerald-800">
              <div className="space-y-1">
                <p className="text-xs font-bold text-amber-300">
                  {modalProgram.level} · {modalProgram.duration} · {modalProgram.semesters} Semesters
                </p>
                <h3 className="text-xl font-extrabold font-serif text-white">
                  {modalProgram.title}
                </h3>
              </div>
              <button
                onClick={() => setModalProgram(null)}
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer"
                aria-label="Close program preview modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 overflow-y-auto space-y-5 text-xs sm:text-sm">
              <p className="text-slate-700 leading-relaxed">{modalProgram.description}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 space-y-1">
                  <span className="text-xs font-bold text-emerald-800 block">
                    Estimated Semester Fee
                  </span>
                  <span className="text-xl font-extrabold font-mono text-emerald-950 tabular-nums">
                    PKR {modalProgram.estimatedFeePerSemester.toLocaleString()}
                  </span>
                  <span className="text-[11px] text-emerald-700 block">
                    Exact challan varies by credit hours &amp; admission fee
                  </span>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-1">
                  <span className="text-xs font-bold text-slate-600 block">
                    Entry Eligibility
                  </span>
                  <span className="text-sm font-bold text-slate-900 block">
                    {modalProgram.eligibility}
                  </span>
                </div>
              </div>

              <div className="space-y-2.5">
                <h4 className="text-sm font-extrabold text-slate-950 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-emerald-700" />
                  <span>Sample Courses &amp; Credit Hours</span>
                </h4>
                <div className="border border-slate-200 rounded-2xl divide-y divide-slate-100 overflow-hidden">
                  {modalProgram.coursesSample.map((course) => (
                    <div
                      key={course.code}
                      className="px-4 py-2.5 bg-white flex items-center justify-between gap-3 text-xs"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="font-mono font-bold text-emerald-800 shrink-0">
                          {course.code}
                        </span>
                        <span className="font-medium text-slate-800 truncate">{course.name}</span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="font-mono text-slate-500 tabular-nums">
                          {course.credits} Cr
                        </span>
                        <button
                          onClick={() => {
                            const lvl = modalProgram.level;
                            setModalProgram(null);
                            onSelectProgramForAi(lvl, course.code);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-purple-50 hover:bg-purple-100 text-purple-800 font-bold border border-purple-200 cursor-pointer"
                        >
                          Solve AI
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-2.5 text-xs text-amber-950">
                <CheckCircle2 className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <span>
                  Need full semester admission form assistance or solved assignments for{' '}
                  <strong>{modalProgram.title}</strong>? Call or WhatsApp Educare Help Desk at{' '}
                  <strong className="font-mono">{HELPDESK_PHONE}</strong>.
                </span>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2.5">
              <button
                onClick={() => {
                  const lvl = modalProgram.level;
                  setModalProgram(null);
                  onOpenInquiry(lvl);
                }}
                className="min-h-[42px] px-4 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs rounded-xl border border-amber-500 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>Inquire Admission for {modalProgram.level}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setModalProgram(null);
                    setActiveTab('fee-calculator');
                  }}
                  className="min-h-[42px] px-4 py-2 bg-white hover:bg-slate-100 text-slate-800 font-bold text-xs rounded-xl border border-slate-300 cursor-pointer"
                >
                  Open Fee Estimator
                </button>
                <button
                  onClick={() => setModalProgram(null)}
                  className="min-h-[42px] px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

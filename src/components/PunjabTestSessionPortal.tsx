import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Clock,
  FileDown,
  FileSpreadsheet,
  FileText,
  GraduationCap,
  Layers,
  Lightbulb,
  Printer,
  Sparkles,
  Target,
} from 'lucide-react';
import {
  BoardClassLevel,
  QuestionPaperType,
  SUBJECTS_BY_CLASS,
  SyllabusMode,
} from '../data/punjabPaperBank';
import {
  PRE_EXAM_REVISION_CHECKLIST,
  PUNJAB_BOARD_DATE_SHEET_2027,
  PUNJAB_EXAM_TIPS_GUIDELINES,
  PUNJAB_GUESS_PAPERS_2027,
  PUNJAB_SMART_SYLLABUS,
  STUDY_MATERIAL_PACKS,
  TEST_SESSION_SCHEDULE,
  TestSessionPhase,
  mapTestRowToPaperConfig,
} from '../data/punjabTestSessionData';
import {
  TestSessionMedium,
  downloadGuessPaperWord,
  downloadTestSessionScheduleWord,
  printGuessPaper,
  printTestSessionSchedule,
} from '../utils/testSessionExport';

export interface PaperMakerLaunchPreset {
  classLevel: BoardClassLevel;
  subject: string;
  syllabusMode: SyllabusMode;
  paperType: QuestionPaperType;
  nonce?: number;
}

interface PunjabTestSessionPortalProps {
  compact?: boolean;
  onLaunchPaperMaker: (preset: PaperMakerLaunchPreset) => void;
  onNavigateTab: (tab: string) => void;
}

type TestSessionSubTab = 'schedule' | 'syllabus' | 'guess' | 'tips' | 'material';

const CHECKLIST_STORAGE_KEY = 'educare_punjab_test_checklist_v1';
const GUESS_MASTERED_STORAGE_KEY = 'educare_punjab_guess_mastered_v1';

const PHASE_FILTERS: Array<{ id: TestSessionPhase | 'all'; label: string }> = [
  { id: 'all', label: 'All Phases' },
  { id: 'chapter-wise', label: 'Chapter-Wise' },
  { id: 'half-book-1', label: '1st Half Book' },
  { id: 'half-book-2', label: '2nd Half Book' },
  { id: 'full-book', label: 'Full Book / Send-Up' },
];

const PHASE_NAMES: Record<TestSessionPhase, string> = {
  'chapter-wise': 'Chapter-Wise',
  'half-book-1': '1st Half Book',
  'half-book-2': '2nd Half Book',
  'full-book': 'Full Book Send-Up',
};

const TIP_CATEGORIES: Array<
  'All' | 'Paper Presentation' | 'Time Management' | 'Study Guideline' | 'Subject Strategy'
> = ['All', 'Paper Presentation', 'Time Management', 'Study Guideline', 'Subject Strategy'];

function normalizePaperSubject(
  classLevel: '9th' | '10th',
  rawSubject: string
): string {
  const validList = SUBJECTS_BY_CLASS[classLevel] || [];
  if (validList.includes(rawSubject)) return rawSubject;
  const lower = rawSubject.toLowerCase();
  if (lower.includes('english')) return 'English';
  if (lower.includes('urdu')) return 'Urdu';
  if (lower.includes('math')) return 'Mathematics (Science)';
  if (lower.includes('chemistry')) return 'Chemistry';
  if (lower.includes('biology')) return 'Biology';
  if (lower.includes('physics')) return 'Physics';
  return validList[0] || 'Physics';
}

export const PunjabTestSessionPortal: React.FC<PunjabTestSessionPortalProps> = ({
  compact = false,
  onLaunchPaperMaker,
  onNavigateTab,
}) => {
  const [classLevel, setClassLevel] = useState<'9th' | '10th'>('10th');
  const [medium, setMedium] = useState<TestSessionMedium>('both');
  const [activeSubTab, setActiveSubTab] = useState<TestSessionSubTab>('schedule');
  const [phaseFilter, setPhaseFilter] = useState<TestSessionPhase | 'all'>('all');

  // Paper Quick Launcher subject state (Tab 2)
  const [launcherSubject, setLauncherSubject] = useState<string>('Mathematics (Science)');

  // Guess paper subject filter (Tab 3)
  const [selectedGuessId, setSelectedGuessId] = useState<string>('guess-10-phy');
  const [hideMcqAnswers, setHideMcqAnswers] = useState<boolean>(false);

  // Exam tips category filter (Tab 4)
  const [tipCategory, setTipCategory] = useState<(typeof TIP_CATEGORIES)[number]>('All');

  // Persisted Revision Checklist
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Persisted Guess Questions Revised state
  const [masteredQuestions, setMasteredQuestions] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(GUESS_MASTERED_STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checkedSteps));
    } catch {
      // Ignore storage write errors
    }
  }, [checkedSteps]);

  useEffect(() => {
    try {
      localStorage.setItem(GUESS_MASTERED_STORAGE_KEY, JSON.stringify(masteredQuestions));
    } catch {
      // Ignore storage write errors
    }
  }, [masteredQuestions]);

  // Keep launcher & guess subjects synced with active class
  const classSubjects = useMemo(() => SUBJECTS_BY_CLASS[classLevel] || [], [classLevel]);

  const classGuessPapers = useMemo(
    () => PUNJAB_GUESS_PAPERS_2027.filter((g) => g.classLevel === classLevel),
    [classLevel]
  );

  useEffect(() => {
    if (!classSubjects.includes(launcherSubject)) {
      setLauncherSubject(classSubjects[0] || 'Physics');
    }
  }, [classSubjects, launcherSubject]);

  useEffect(() => {
    if (!classGuessPapers.some((g) => g.id === selectedGuessId)) {
      setSelectedGuessId(classGuessPapers[0]?.id || '');
    }
  }, [classGuessPapers, selectedGuessId]);

  const filteredSchedule = useMemo(() => {
    return TEST_SESSION_SCHEDULE.filter(
      (row) =>
        row.classLevel === classLevel &&
        (phaseFilter === 'all' || row.phase === phaseFilter)
    );
  }, [classLevel, phaseFilter]);

  const filteredDateSheet = useMemo(() => {
    return PUNJAB_BOARD_DATE_SHEET_2027.filter((row) => row.classLevel === classLevel);
  }, [classLevel]);

  const filteredSmartSyllabus = useMemo(() => {
    return PUNJAB_SMART_SYLLABUS.filter((entry) => entry.classLevel === classLevel);
  }, [classLevel]);

  const activeGuessPaper = useMemo(
    () =>
      classGuessPapers.find((g) => g.id === selectedGuessId) || classGuessPapers[0] || null,
    [classGuessPapers, selectedGuessId]
  );

  const filteredTips = useMemo(() => {
    if (tipCategory === 'All') return PUNJAB_EXAM_TIPS_GUIDELINES;
    return PUNJAB_EXAM_TIPS_GUIDELINES.filter((t) => t.category === tipCategory);
  }, [tipCategory]);

  const completedChecklistCount = PRE_EXAM_REVISION_CHECKLIST.filter(
    (item) => Boolean(checkedSteps[item.id])
  ).length;

  const showEn = medium === 'both' || medium === 'english';
  const showUr = medium === 'both' || medium === 'urdu';

  const handleToggleChecklist = (id: string) => {
    setCheckedSteps((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleToggleMastered = (key: string) => {
    setMasteredQuestions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const launchModePaper = (
    subjectName: string,
    syllabusMode: SyllabusMode,
    paperType: QuestionPaperType
  ) => {
    onLaunchPaperMaker({
      classLevel,
      subject: normalizePaperSubject(classLevel, subjectName),
      syllabusMode,
      paperType,
    });
  };

  return (
    <div className={compact ? 'space-y-5' : 'space-y-6 pb-12'}>
      {/* Hero Header Banner */}
      <section className="bg-emerald-950 text-white rounded-3xl p-5 sm:p-7 border border-emerald-800 shadow-sm space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="text-xs font-semibold text-amber-300 tracking-wide uppercase">
              BISE Sargodha &amp; All 9 Punjab Boards · PBCC 2027 Session
            </div>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold font-serif text-white">
              9th &amp; 10th Test Session, Date Sheet &amp; Exam Prep Hub
            </h1>
            <p className="text-xs sm:text-sm text-emerald-100/90 max-w-3xl leading-relaxed">
              Chapter-Wise, 1st Half, 2nd Half, Smart Syllabus (ALP) &amp; Full Book Test Series with
              1-click Question Paper Generator, 2027 Date Sheet, Guess Papers, Study Guidelines &amp; Bilingual Notes.
            </p>
          </div>

          {/* Class & Medium Controls */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <div
              className="bg-slate-900 p-1 rounded-xl border border-emerald-800 inline-flex items-center gap-1"
              role="group"
              aria-label="Select Class"
            >
              {(['9th', '10th'] as const).map((cls) => (
                <button
                  key={cls}
                  type="button"
                  onClick={() => setClassLevel(cls)}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                    classLevel === cls
                      ? 'bg-amber-400 text-slate-950'
                      : 'text-emerald-100 hover:bg-emerald-900'
                  }`}
                >
                  Class {cls}
                </button>
              ))}
            </div>

            <div
              className="bg-slate-900 p-1 rounded-xl border border-emerald-800 inline-flex items-center gap-1"
              role="group"
              aria-label="Select Medium"
            >
              {(
                [
                  { id: 'both', label: 'EN + اردو' },
                  { id: 'english', label: 'English' },
                  { id: 'urdu', label: 'اردو' },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMedium(m.id)}
                  className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                    medium === m.id
                      ? 'bg-emerald-600 text-white'
                      : 'text-emerald-100 hover:bg-emerald-900'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Key PBCC 2027 Official Timeline Strip (Tabular, Zero-Pill) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
          <div className="bg-slate-900/80 border border-emerald-800/70 rounded-2xl p-3">
            <div className="text-[11px] font-semibold text-emerald-300">Single Fee Extended</div>
            <div className="text-xs sm:text-sm font-extrabold text-white tabular-nums mt-0.5">
              10-11-2026 to 21-12-2026
            </div>
          </div>
          <div className="bg-slate-900/80 border border-emerald-800/70 rounded-2xl p-3">
            <div className="text-[11px] font-semibold text-emerald-300">Triple Fee Last Date</div>
            <div className="text-xs sm:text-sm font-extrabold text-white tabular-nums mt-0.5">
              29-12-2026 to 11-01-2027
            </div>
          </div>
          <div className="bg-slate-900/80 border border-emerald-800/70 rounded-2xl p-3">
            <div className="text-[11px] font-semibold text-amber-300">10th Annual Exam Start</div>
            <div className="text-xs sm:text-sm font-extrabold text-white tabular-nums mt-0.5">
              16-03-2027 (08:30 AM)
            </div>
          </div>
          <div className="bg-slate-900/80 border border-emerald-800/70 rounded-2xl p-3">
            <div className="text-[11px] font-semibold text-amber-300">10th Result Declaration</div>
            <div className="text-xs sm:text-sm font-extrabold text-white tabular-nums mt-0.5">
              20-07-2027 (PBCC Verified)
            </div>
          </div>
        </div>
      </section>

      {/* Workspace Sub-Navigation Tabs */}
      <div className="bg-white border border-slate-200 rounded-2xl p-2 flex items-center gap-2 overflow-x-auto scrollbar-none shadow-2xs">
        {(
          [
            { id: 'schedule', label: 'Test Session & Date Sheet', icon: CalendarDays },
            { id: 'syllabus', label: 'Smart Syllabus & Paper Launch', icon: Layers },
            { id: 'guess', label: 'Guess Papers & Important Qs', icon: Target },
            { id: 'tips', label: 'Exam Tips & Guidelines', icon: Lightbulb },
            { id: 'material', label: 'Notes & Study Material', icon: BookOpen },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveSubTab(tab.id)}
              className={`min-h-[42px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                active
                  ? 'bg-emerald-900 text-white border-emerald-950'
                  : 'bg-slate-50 hover:bg-emerald-50 text-slate-700 hover:text-emerald-950 border-slate-200'
              }`}
            >
              <Icon className={`w-4 h-4 ${active ? 'text-amber-300' : 'text-emerald-700'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ==================== TAB 1: TEST SESSION SCHEDULE & BOARD DATE SHEET ==================== */}
      {activeSubTab === 'schedule' && (
        <div className="space-y-6">
          {/* Test Session Card */}
          <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 space-y-5 shadow-2xs">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <h2 className="text-lg sm:text-xl font-extrabold font-serif text-slate-900">
                  Class {classLevel} Test Session Schedule (2027 Prep)
                </h2>
                <p className="text-xs text-slate-600 mt-0.5 tabular-nums">
                  {filteredSchedule.length} scheduled papers · Launch any test directly in Punjab Boards Question Paper Maker
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    printTestSessionSchedule(
                      classLevel,
                      phaseFilter,
                      medium,
                      filteredSchedule,
                      filteredDateSheet
                    )
                  }
                  className="min-h-[38px] px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5 text-amber-300" />
                  <span>Print Schedule &amp; Date Sheet</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    downloadTestSessionScheduleWord(
                      classLevel,
                      phaseFilter,
                      medium,
                      filteredSchedule,
                      filteredDateSheet
                    )
                  }
                  className="min-h-[38px] px-3.5 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <FileDown className="w-3.5 h-3.5 text-amber-300" />
                  <span>Word (.doc)</span>
                </button>
              </div>
            </div>

            {/* Phase Filters */}
            <div className="flex flex-wrap items-center gap-2">
              {PHASE_FILTERS.map((pf) => {
                const isSelected = phaseFilter === pf.id;
                return (
                  <button
                    key={pf.id}
                    type="button"
                    onClick={() => setPhaseFilter(pf.id)}
                    className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-bold border whitespace-nowrap transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-emerald-900 text-white border-emerald-950'
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                    }`}
                  >
                    {pf.label}
                  </button>
                );
              })}
            </div>

            {/* Schedule Table */}
            <div className="overflow-x-auto border border-slate-200 rounded-2xl">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-700 text-xs">
                    <th className="py-3 px-4 font-bold whitespace-nowrap">Code &amp; Date</th>
                    <th className="py-3 px-4 font-bold">Phase &amp; Subject</th>
                    <th className="py-3 px-4 font-bold">Syllabus Covered</th>
                    <th className="py-3 px-4 font-bold whitespace-nowrap">Marks &amp; Time</th>
                    <th className="py-3 px-4 font-bold text-right whitespace-nowrap">Question Paper</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredSchedule.map((row) => (
                    <tr key={row.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3.5 px-4 align-top whitespace-nowrap">
                        <div className="font-mono font-extrabold text-emerald-900 text-xs">
                          {row.testCode}
                        </div>
                        <div className="text-xs font-semibold text-slate-900 tabular-nums mt-0.5">
                          {row.dateLabel}
                        </div>
                        <div className="text-[11px] text-slate-500">{row.dayLabel}</div>
                      </td>
                      <td className="py-3.5 px-4 align-top">
                        <div className="text-[11px] font-semibold text-emerald-800">
                          {PHASE_NAMES[row.phase]}
                        </div>
                        {showEn && (
                          <div className="font-bold text-slate-900 mt-0.5">{row.subject}</div>
                        )}
                        {showUr && (
                          <div className="font-urdu text-sm font-bold text-emerald-900 mt-0.5" dir="rtl" lang="ur">
                            {row.subjectUr}
                          </div>
                        )}
                      </td>
                      <td className="py-3.5 px-4 align-top max-w-md">
                        {showEn && (
                          <div className="text-xs sm:text-sm text-slate-700 leading-snug">
                            {row.syllabusCoveredEn}
                          </div>
                        )}
                        {showUr && (
                          <div
                            className="font-urdu text-sm text-emerald-900 leading-relaxed mt-1"
                            dir="rtl"
                            lang="ur"
                          >
                            {row.syllabusCoveredUr}
                          </div>
                        )}
                      </td>
                      <td className="py-3.5 px-4 align-top whitespace-nowrap tabular-nums">
                        <div className="font-bold text-slate-900">{row.marks} Marks</div>
                        <div className="text-xs text-slate-500 mt-0.5">{row.duration}</div>
                      </td>
                      <td className="py-3.5 px-4 align-top text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onLaunchPaperMaker(mapTestRowToPaperConfig(row))}
                          className="min-h-[36px] px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs inline-flex items-center gap-1.5 border border-amber-500 whitespace-nowrap cursor-pointer"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>Create Paper</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Punjab Boards Date Sheet Card */}
          <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 space-y-4 shadow-2xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-3">
              <div>
                <h2 className="text-lg sm:text-xl font-extrabold font-serif text-slate-900">
                  Punjab Boards SSC ({classLevel}) Annual Date Sheet 2027
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Aligned with PBCC Dec 11, 2026 Notification · SSC Part-II starts 16-03-2027 followed by Part-I (9th)
                </p>
              </div>
              <div className="text-xs font-semibold text-emerald-900 tabular-nums">
                Morning: 08:30 AM · Evening: 01:30 PM (Fri 02:30 PM)
              </div>
            </div>

            <div className="overflow-x-auto border border-slate-200 rounded-2xl">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-700 text-xs">
                    <th className="py-3 px-4 font-bold whitespace-nowrap">Date</th>
                    <th className="py-3 px-4 font-bold whitespace-nowrap">Day</th>
                    <th className="py-3 px-4 font-bold">Subject</th>
                    <th className="py-3 px-4 font-bold whitespace-nowrap">Morning</th>
                    <th className="py-3 px-4 font-bold whitespace-nowrap">Evening</th>
                    <th className="py-3 px-4 font-bold text-right whitespace-nowrap">Marks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredDateSheet.map((ds) => (
                    <tr key={ds.id} className="hover:bg-slate-50/70">
                      <td className="py-3 px-4 font-bold text-emerald-900 tabular-nums whitespace-nowrap">
                        {ds.dateLabel}
                      </td>
                      <td className="py-3 px-4 text-slate-700 whitespace-nowrap">{ds.dayLabel}</td>
                      <td className="py-3 px-4">
                        {showEn && <div className="font-bold text-slate-900">{ds.subjectEn}</div>}
                        {showUr && (
                          <div className="font-urdu text-sm text-emerald-900 mt-0.5" dir="rtl" lang="ur">
                            {ds.subjectUr}
                          </div>
                        )}
                        {ds.notes && (
                          <div className="text-[11px] font-semibold text-amber-800 mt-0.5">
                            {ds.notes}
                          </div>
                        )}
                      </td>
                      <td className="py-3 px-4 tabular-nums text-slate-800 whitespace-nowrap">
                        {ds.morningTime}
                      </td>
                      <td className="py-3 px-4 tabular-nums text-slate-800 whitespace-nowrap">
                        {ds.eveningTime}
                      </td>
                      <td className="py-3 px-4 text-right font-bold text-slate-900 tabular-nums whitespace-nowrap">
                        {ds.paperMarks}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 2: SMART SYLLABUS & PAPER LAUNCHER ==================== */}
      {activeSubTab === 'syllabus' && (
        <div className="space-y-6">
          {/* 5-Mode Paper Launcher Panel */}
          <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 space-y-4 shadow-2xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-lg sm:text-xl font-extrabold font-serif text-slate-900">
                  1-Click Question Paper Launcher (Class {classLevel})
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Pick any subject and generate Chapter-Wise, 1st Half, 2nd Half, Smart Syllabus (ALP), or Full Book papers immediately.
                </p>
              </div>
              <div className="w-full sm:w-64 shrink-0">
                <label className="sr-only" htmlFor="launcher-subject-select">
                  Select Subject for Question Paper
                </label>
                <select
                  id="launcher-subject-select"
                  value={launcherSubject}
                  onChange={(e) => setLauncherSubject(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm font-bold text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-emerald-700"
                >
                  {classSubjects.map((subj) => (
                    <option key={subj} value={subj}>
                      {subj}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
              {(
                [
                  {
                    mode: 'chapter-wise' as SyllabusMode,
                    type: 'chapter-test' as QuestionPaperType,
                    title: 'Chapter-Wise Paper',
                    sub: 'Single chapter unit test',
                  },
                  {
                    mode: 'half-book-1' as SyllabusMode,
                    type: 'half-book' as QuestionPaperType,
                    title: '1st Half Book Paper',
                    sub: 'First 50% chapters',
                  },
                  {
                    mode: 'half-book-2' as SyllabusMode,
                    type: 'half-book' as QuestionPaperType,
                    title: '2nd Half Book Paper',
                    sub: 'Remaining 50% chapters',
                  },
                  {
                    mode: 'smart-syllabus' as SyllabusMode,
                    type: 'full-board' as QuestionPaperType,
                    title: 'Smart Syllabus (ALP)',
                    sub: 'Core SLO priority topics',
                  },
                  {
                    mode: 'full-book' as SyllabusMode,
                    type: 'full-board' as QuestionPaperType,
                    title: 'Full Book Board Paper',
                    sub: '100% PBCC annual pattern',
                  },
                ]
              ).map((btn) => (
                <button
                  key={btn.mode}
                  type="button"
                  onClick={() => launchModePaper(launcherSubject, btn.mode, btn.type)}
                  className="text-left p-3.5 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-emerald-900 hover:text-white hover:border-emerald-950 transition-colors group cursor-pointer"
                >
                  <div className="text-xs font-extrabold text-slate-900 group-hover:text-amber-300">
                    {btn.title}
                  </div>
                  <div className="text-[11px] text-slate-600 group-hover:text-emerald-100 mt-0.5">
                    {btn.sub}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Subject-by-Subject ALP Smart Syllabus Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {filteredSmartSyllabus.map((entry) => (
              <article
                key={entry.id}
                className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 space-y-4 shadow-2xs flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
                    <div>
                      <div className="text-xs font-semibold text-emerald-800 tabular-nums">
                        Class {entry.classLevel} · {entry.totalChapters} Chapters Total
                      </div>
                      <h3 className="text-lg font-extrabold font-serif text-slate-900 mt-0.5">
                        {entry.subject}
                      </h3>
                      {showUr && (
                        <div className="font-urdu text-base font-bold text-emerald-900" dir="rtl" lang="ur">
                          {entry.subjectUr}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Half Book Split */}
                  <div className="grid grid-cols-2 gap-2.5 text-xs">
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-2.5">
                      <div className="text-[11px] font-semibold text-slate-500">1st Half Book</div>
                      <div className="font-bold text-slate-900 mt-0.5">
                        {entry.firstHalfChaptersEn}
                      </div>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-2.5">
                      <div className="text-[11px] font-semibold text-slate-500">2nd Half Book</div>
                      <div className="font-bold text-slate-900 mt-0.5">
                        {entry.secondHalfChaptersEn}
                      </div>
                    </div>
                  </div>

                  {showEn && (
                    <div className="space-y-2">
                      <div className="text-xs font-bold text-slate-900">
                        ALP Smart Syllabus Focus: {entry.smartSyllabusChaptersEn}
                      </div>
                      <ul className="space-y-1.5 text-xs text-slate-700 list-disc pl-4">
                        {entry.smartSyllabusTopicsEn.map((topic, idx) => (
                          <li key={idx} className="leading-relaxed">
                            {topic}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {showUr && (
                    <div
                      className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-3 font-urdu text-sm text-emerald-950 leading-loose"
                      dir="rtl"
                      lang="ur"
                    >
                      {entry.smartSyllabusSummaryUr}
                    </div>
                  )}

                  <p className="text-[11px] text-slate-500 leading-snug">{entry.excludedNoteEn}</p>
                </div>

                {/* Quick Action Bar */}
                <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => launchModePaper(entry.subject, 'smart-syllabus', 'full-board')}
                    className="min-h-[36px] px-3 py-1.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-white text-xs font-bold whitespace-nowrap cursor-pointer"
                  >
                    Smart Syllabus Paper
                  </button>
                  <button
                    type="button"
                    onClick={() => launchModePaper(entry.subject, 'half-book-1', 'half-book')}
                    className="min-h-[36px] px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold whitespace-nowrap cursor-pointer"
                  >
                    1st Half Paper
                  </button>
                  <button
                    type="button"
                    onClick={() => launchModePaper(entry.subject, 'half-book-2', 'half-book')}
                    className="min-h-[36px] px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold whitespace-nowrap cursor-pointer"
                  >
                    2nd Half Paper
                  </button>
                  <button
                    type="button"
                    onClick={() => launchModePaper(entry.subject, 'full-book', 'full-board')}
                    className="min-h-[36px] px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold whitespace-nowrap cursor-pointer"
                  >
                    Full Book Paper
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* ==================== TAB 3: GUESS PAPERS & IMPORTANT QUESTIONS ==================== */}
      {activeSubTab === 'guess' && (
        <div className="space-y-5">
          {/* Subject Selector + Export Bar */}
          <div className="bg-white border border-slate-200 rounded-3xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-2xs">
            <div className="flex flex-wrap items-center gap-2">
              {classGuessPapers.map((gp) => {
                const isSelected = activeGuessPaper?.id === gp.id;
                return (
                  <button
                    key={gp.id}
                    type="button"
                    onClick={() => setSelectedGuessId(gp.id)}
                    className={`min-h-[38px] px-3.5 py-2 rounded-xl text-xs font-bold border whitespace-nowrap transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-emerald-900 text-white border-emerald-950'
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200'
                    }`}
                  >
                    {gp.subject}
                  </button>
                );
              })}
            </div>

            {activeGuessPaper && (
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => printGuessPaper(activeGuessPaper, medium)}
                  className="min-h-[38px] px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5 text-amber-300" />
                  <span>Print Guess Paper</span>
                </button>
                <button
                  type="button"
                  onClick={() => downloadGuessPaperWord(activeGuessPaper, medium)}
                  className="min-h-[38px] px-3.5 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <FileDown className="w-3.5 h-3.5 text-amber-300" />
                  <span>Word (.doc)</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    launchModePaper(activeGuessPaper.subject, 'full-book', 'full-board')
                  }
                  className="min-h-[38px] px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap border border-amber-500 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Generate Practice Paper</span>
                </button>
              </div>
            )}
          </div>

          {activeGuessPaper && (
            <div className="space-y-5">
              {/* Repeated Short Questions */}
              <section className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 space-y-4 shadow-2xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div>
                    <h2 className="text-lg font-extrabold font-serif text-slate-900">
                      Most Repeated Short Questions — Class {activeGuessPaper.classLevel}{' '}
                      {activeGuessPaper.subject}
                    </h2>
                    <p className="text-xs text-slate-600">{activeGuessPaper.targetBoard}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {activeGuessPaper.importantShortQuestions.map((sq, idx) => {
                    const key = `${activeGuessPaper.id}_sq_${idx}`;
                    const mastered = Boolean(masteredQuestions[key]);
                    return (
                      <div
                        key={key}
                        className={`p-4 rounded-2xl border transition-colors flex flex-col justify-between gap-3 ${
                          mastered
                            ? 'bg-emerald-50/70 border-emerald-300'
                            : 'bg-slate-50/60 border-slate-200'
                        }`}
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between gap-2 text-xs text-emerald-800 font-bold tabular-nums">
                            <span>Short Q#{idx + 1}</span>
                            <span>{sq.chapterRef}</span>
                          </div>
                          {showEn && (
                            <p className="text-sm font-semibold text-slate-900 leading-snug">
                              {sq.qEn}
                            </p>
                          )}
                          {showUr && (
                            <p
                              className="font-urdu text-sm font-bold text-emerald-950 leading-loose"
                              dir="rtl"
                              lang="ur"
                            >
                              {sq.qUr}
                            </p>
                          )}
                        </div>
                        <div className="flex justify-end">
                          <button
                            type="button"
                            onClick={() => handleToggleMastered(key)}
                            className={`min-h-[32px] px-2.5 py-1 rounded-lg text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer ${
                              mastered
                                ? 'bg-emerald-800 text-white'
                                : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>{mastered ? 'Revised' : 'Mark Revised'}</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Guaranteed Long Questions & Theorems */}
              <section className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 space-y-4 shadow-2xs">
                <h2 className="text-lg font-extrabold font-serif text-slate-900 border-b border-slate-100 pb-3">
                  Guaranteed Long Questions, Numericals &amp; Theorems
                </h2>
                <div className="space-y-3">
                  {activeGuessPaper.importantLongQuestions.map((lq, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl border border-slate-200 bg-slate-50/60 space-y-1.5"
                    >
                      <div className="text-xs font-extrabold text-amber-800 tabular-nums">
                        Long Question {idx + 1} · {lq.marksNote}
                      </div>
                      {showEn && (
                        <p className="text-sm font-bold text-slate-900 leading-snug">{lq.qEn}</p>
                      )}
                      {showUr && (
                        <p
                          className="font-urdu text-sm font-bold text-emerald-950 leading-loose"
                          dir="rtl"
                          lang="ur"
                        >
                          {lq.qUr}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              {/* Repeated MCQs Hints */}
              <section className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 space-y-4 shadow-2xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <h2 className="text-lg font-extrabold font-serif text-slate-900">
                    High-Frequency Board MCQs Quick Drill
                  </h2>
                  <button
                    type="button"
                    onClick={() => setHideMcqAnswers((prev) => !prev)}
                    className="min-h-[34px] px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold whitespace-nowrap cursor-pointer"
                  >
                    {hideMcqAnswers ? 'Show MCQ Answers' : 'Hide Answers (Self-Test)'}
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {activeGuessPaper.repeatedMcqHints.map((m, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-1.5"
                    >
                      {showEn && (
                        <div className="text-xs sm:text-sm text-slate-900 font-semibold">
                          {idx + 1}. {m.statementEn}{' '}
                          <span className="font-extrabold text-emerald-800">
                            {hideMcqAnswers ? '[•••••]' : m.answerEn}
                          </span>
                        </div>
                      )}
                      {showUr && (
                        <div className="font-urdu text-sm text-emerald-950" dir="rtl" lang="ur">
                          {idx + 1}. {m.statementUr}{' '}
                          <strong className="text-emerald-800">
                            {hideMcqAnswers ? '[•••••]' : m.answerUr}
                          </strong>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}
        </div>
      )}

      {/* ==================== TAB 4: EXAM TIPS & STUDY GUIDELINES ==================== */}
      {activeSubTab === 'tips' && (
        <div className="space-y-6">
          {/* Interactive Pre-Exam Checklist */}
          <section className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 space-y-4 shadow-2xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-lg sm:text-xl font-extrabold font-serif text-slate-900">
                  5-Step Matric 2027 Pre-Exam Revision Checklist
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Progress saves automatically on your browser for daily exam prep tracking.
                </p>
              </div>
              <div className="text-xs font-extrabold text-emerald-900 tabular-nums">
                {completedChecklistCount} / {PRE_EXAM_REVISION_CHECKLIST.length} Completed
              </div>
            </div>

            <div className="space-y-2.5">
              {PRE_EXAM_REVISION_CHECKLIST.map((item) => {
                const done = Boolean(checkedSteps[item.id]);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleToggleChecklist(item.id)}
                    className={`w-full text-left p-3.5 rounded-2xl border flex items-start gap-3 transition-colors cursor-pointer ${
                      done
                        ? 'bg-emerald-50/70 border-emerald-300'
                        : 'bg-slate-50 hover:bg-slate-100 border-slate-200'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 ${
                        done
                          ? 'bg-emerald-800 border-emerald-900 text-white'
                          : 'bg-white border-slate-300'
                      }`}
                    >
                      {done && <CheckCircle2 className="w-3.5 h-3.5" />}
                    </div>
                    <div className="flex-1 space-y-1">
                      {showEn && (
                        <div
                          className={`text-xs sm:text-sm font-semibold ${
                            done ? 'line-through text-slate-500' : 'text-slate-900'
                          }`}
                        >
                          {item.stepEn}
                        </div>
                      )}
                      {showUr && (
                        <div
                          className={`font-urdu text-sm ${
                            done ? 'line-through text-slate-500' : 'text-emerald-950'
                          }`}
                          dir="rtl"
                          lang="ur"
                        >
                          {item.stepUr}
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Category Filters */}
          <div className="flex flex-wrap items-center gap-2">
            {TIP_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setTipCategory(cat)}
                className={`min-h-[36px] px-3.5 py-1.5 rounded-xl text-xs font-bold border whitespace-nowrap transition-colors cursor-pointer ${
                  tipCategory === cat
                    ? 'bg-emerald-900 text-white border-emerald-950'
                    : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Guidelines Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {filteredTips.map((tip) => (
              <article
                key={tip.id}
                className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 space-y-3 shadow-2xs"
              >
                <div className="text-xs font-bold text-emerald-800">{tip.category}</div>
                {showEn && (
                  <h3 className="text-base sm:text-lg font-extrabold font-serif text-slate-900">
                    {tip.titleEn}
                  </h3>
                )}
                {showUr && (
                  <h4
                    className="font-urdu text-base font-bold text-emerald-900 leading-loose"
                    dir="rtl"
                    lang="ur"
                  >
                    {tip.titleUr}
                  </h4>
                )}

                {showEn && (
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-700 list-disc pl-4">
                    {tip.pointsEn.map((pt, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {pt}
                      </li>
                    ))}
                  </ul>
                )}

                {showUr && (
                  <ul
                    className="space-y-2 font-urdu text-sm text-emerald-950 list-disc pr-5 pt-2 border-t border-slate-100 leading-loose"
                    dir="rtl"
                    lang="ur"
                  >
                    {tip.pointsUr.map((pt, idx) => (
                      <li key={idx}>{pt}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>
      )}

      {/* ==================== TAB 5: NOTES & STUDY MATERIAL ==================== */}
      {activeSubTab === 'material' && (
        <div className="space-y-6">
          {/* Direct Tool Bridges */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-emerald-950 text-white rounded-3xl p-5 sm:p-6 border border-emerald-800 flex flex-col justify-between gap-4">
              <div className="space-y-1.5">
                <div className="text-xs font-semibold text-amber-300">
                  Bilingual Chapter Study Hub
                </div>
                <h2 className="text-xl font-extrabold font-serif text-white">
                  BISE Sargodha 9th &amp; 10th Complete Notes
                </h2>
                <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
                  Open chapter-by-chapter Definitions, Formulas, Solved Short &amp; Long Questions,
                  and interactive Self-Check MCQs in English &amp; Urdu.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigateTab('bise-notes')}
                className="self-start min-h-[40px] px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>Open 9th &amp; 10th Notes Hub</span>
              </button>
            </div>

            <div className="bg-slate-900 text-white rounded-3xl p-5 sm:p-6 border border-slate-800 flex flex-col justify-between gap-4">
              <div className="space-y-1.5">
                <div className="text-xs font-semibold text-emerald-300">
                  PBCC Pattern Paper Engine
                </div>
                <h2 className="text-xl font-extrabold font-serif text-white">
                  Punjab Boards Question Paper Maker
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Build custom Chapter-Wise, 1st/2nd Half, Smart Syllabus &amp; Full Board Question Papers
                  with Answer Keys, OMR Bubble Sheet, Word (.doc) and PDF downloads.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigateTab('paper-maker')}
                className="self-start min-h-[40px] px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <ClipboardList className="w-4 h-4" />
                <span>Open Question Paper Maker</span>
              </button>
            </div>
          </div>

          {/* Curated Study Material Packs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {STUDY_MATERIAL_PACKS.map((pack) => (
              <article
                key={pack.id}
                className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 space-y-3 shadow-2xs flex flex-col justify-between"
              >
                <div className="space-y-2.5">
                  <div className="text-xs font-bold text-emerald-800 tabular-nums">
                    {pack.category} · Class {pack.classRange}
                  </div>
                  {showEn && (
                    <h3 className="text-base sm:text-lg font-extrabold font-serif text-slate-900">
                      {pack.titleEn}
                    </h3>
                  )}
                  {showUr && (
                    <h4
                      className="font-urdu text-base font-bold text-emerald-900 leading-loose"
                      dir="rtl"
                      lang="ur"
                    >
                      {pack.titleUr}
                    </h4>
                  )}
                  {showEn && (
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {pack.summaryEn}
                    </p>
                  )}
                  {showUr && (
                    <p
                      className="font-urdu text-sm text-emerald-950 leading-loose"
                      dir="rtl"
                      lang="ur"
                    >
                      {pack.summaryUr}
                    </p>
                  )}

                  <ul className="space-y-1 text-xs text-slate-700 list-disc pl-4 pt-1">
                    {pack.highlightsEn.map((hl, idx) => (
                      <li key={idx}>{hl}</li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-2">
                  {pack.targetAction === 'notes' ? (
                    <button
                      type="button"
                      onClick={() => onNavigateTab('bise-notes')}
                      className="min-h-[36px] px-3.5 py-1.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                    >
                      <GraduationCap className="w-3.5 h-3.5 text-amber-300" />
                      <span>Study in Notes Hub</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => launchModePaper('Physics', 'full-book', 'practical-viva')}
                      className="min-h-[36px] px-3.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                    >
                      <Award className="w-3.5 h-3.5" />
                      <span>Launch Practical Paper</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveSubTab('guess')}
                    className="min-h-[36px] px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                  >
                    <Clock className="w-3.5 h-3.5" />
                    <span>View Guess Papers</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigateTab('study-resources')}
                    className="min-h-[36px] px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                  >
                    <FileSpreadsheet className="w-3.5 h-3.5" />
                    <span>Past Papers Vault</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

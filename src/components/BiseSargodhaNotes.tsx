import React, { useState, useMemo, useEffect } from 'react';
import {
  BookOpen,
  Search,
  Printer,
  FileDown,
  CheckCircle2,
  Check,
  Languages,
  Award,
  BookMarked,
  ListChecks,
  HelpCircle,
  MessageCircle,
  Phone,
  RotateCcw,
  X,
} from 'lucide-react';
import {
  ALL_BISE_NOTE_SUBJECTS,
  NotesClassLevel,
  NotesMedium,
  SubjectStream,
} from '../data/biseNotesData';
import {
  printBiseNotes,
  downloadBiseNotesWord,
  downloadBiseNotesPdfEnglish,
} from '../utils/biseNotesExport';
import { HELPDESK_PHONE, HELPDESK_WHATSAPP } from '../data/aiouData';

type NoteSectionFilter = 'all' | 'definitions' | 'short' | 'long' | 'mcqs';

const PROGRESS_STORAGE_KEY = 'educare_bise_notes_completed_v1';

interface BiseSargodhaNotesProps {
  compact?: boolean;
  onNavigateToPaperMaker?: () => void;
}

export const BiseSargodhaNotes: React.FC<BiseSargodhaNotesProps> = ({
  compact = false,
  onNavigateToPaperMaker,
}) => {
  const [classLevel, setClassLevel] = useState<NotesClassLevel>('9th');
  const [medium, setMedium] = useState<NotesMedium>('both');
  const [streamFilter, setStreamFilter] = useState<'All' | SubjectStream>('All');
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('9th-physics');
  const [selectedChapterId, setSelectedChapterId] = useState<string>('9-phy-ch1');
  const [sectionFilter, setSectionFilter] = useState<NoteSectionFilter>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Interactive MCQ self-check state: { [mcqKey]: selectedOptionIndex }
  const [mcqSelections, setMcqSelections] = useState<Record<string, number>>({});
  const [showAllAnswers, setShowAllAnswers] = useState<boolean>(false);

  // Revised chapter tracker persisted in localStorage
  const [completedChapters, setCompletedChapters] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(completedChapters));
    } catch {
      // Ignore storage quota issues
    }
  }, [completedChapters]);

  const classSubjects = useMemo(() => {
    return ALL_BISE_NOTE_SUBJECTS.filter((s) => {
      const matchesClass = s.classLevel === classLevel;
      const matchesStream = streamFilter === 'All' || s.stream === streamFilter;
      return matchesClass && matchesStream;
    });
  }, [classLevel, streamFilter]);

  // Keep active subject valid when class or stream changes
  const activeSubject = useMemo(() => {
    return (
      classSubjects.find((s) => s.id === selectedSubjectId) ||
      classSubjects[0] ||
      ALL_BISE_NOTE_SUBJECTS[0]
    );
  }, [classSubjects, selectedSubjectId]);

  useEffect(() => {
    if (activeSubject && activeSubject.id !== selectedSubjectId) {
      setSelectedSubjectId(activeSubject.id);
      setSelectedChapterId(activeSubject.chapters[0]?.id || '');
    }
  }, [activeSubject, selectedSubjectId]);

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return activeSubject.chapters;
    return activeSubject.chapters.filter((ch) => {
      const haystack = [
        ch.titleEn,
        ch.titleUr,
        ch.summaryEn,
        ch.summaryUr,
        ...ch.definitions.map((d) => `${d.termEn} ${d.defEn} ${d.termUr} ${d.defUr}`),
        ...ch.shortQuestions.map((sq) => `${sq.qEn} ${sq.aEn} ${sq.qUr} ${sq.aUr}`),
        ...ch.longQuestions.map((lq) => `${lq.qEn} ${lq.qUr}`),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeSubject, searchQuery]);

  const activeChapter = useMemo(() => {
    return (
      filteredChapters.find((c) => c.id === selectedChapterId) ||
      filteredChapters[0] ||
      activeSubject.chapters[0]
    );
  }, [filteredChapters, selectedChapterId, activeSubject]);

  const showEn = medium === 'both' || medium === 'english';
  const showUr = medium === 'both' || medium === 'urdu';

  const toggleChapterDone = (chapterId: string) => {
    setCompletedChapters((prev) => ({
      ...prev,
      [chapterId]: !prev[chapterId],
    }));
  };

  const subjectDoneCount = activeSubject.chapters.filter(
    (c) => completedChapters[c.id]
  ).length;

  const handleClassSwitch = (nextClass: NotesClassLevel) => {
    setClassLevel(nextClass);
    setStreamFilter('All');
    const first = ALL_BISE_NOTE_SUBJECTS.find((s) => s.classLevel === nextClass);
    if (first) {
      setSelectedSubjectId(first.id);
      setSelectedChapterId(first.chapters[0]?.id || '');
    }
    setSearchQuery('');
  };

  const handleSubjectSwitch = (subjId: string) => {
    setSelectedSubjectId(subjId);
    const subj = ALL_BISE_NOTE_SUBJECTS.find((s) => s.id === subjId);
    if (subj && subj.chapters[0]) {
      setSelectedChapterId(subj.chapters[0].id);
    }
    setSearchQuery('');
  };

  const letters = ['A', 'B', 'C', 'D'];

  const whatsappUrl = `https://wa.me/${HELPDESK_WHATSAPP}?text=${encodeURIComponent(
    `Hello Educare Help Desk (${HELPDESK_PHONE}), I need BISE Sargodha Class ${classLevel} ${activeSubject.subjectEn} (${medium.toUpperCase()} medium) solved notes & past papers.`
  )}`;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      {!compact && (
        <section className="rounded-3xl bg-slate-900 text-white p-6 sm:p-8 border border-emerald-800 shadow-lg space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="space-y-2.5 max-w-3xl">
              <div className="text-xs font-bold text-amber-300 tracking-wide">
                BISE Sargodha · PCTB Syllabus · English &amp; Urdu Medium (نویں و دسویں کلاس نوٹس)
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold font-serif text-white tracking-tight leading-tight">
                BISE Sargodha 9th &amp; 10th Class Study Notes
              </h1>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                Complete chapter-wise board exam notes in both <strong>English Medium</strong> and{' '}
                <span className="font-urdu text-amber-200" dir="rtl" lang="ur">
                  اردو میڈیم
                </span>
                —covering key definitions, formulas, solved short &amp; long questions, compulsory theorems, essays, and self-check MCQs with Word &amp; Print export.
              </p>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap gap-2.5 shrink-0">
              {onNavigateToPaperMaker && (
                <button
                  type="button"
                  onClick={onNavigateToPaperMaker}
                  className="min-h-[42px] px-4 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs sm:text-sm rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Open Paper Maker</span>
                </button>
              )}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[42px] px-4 py-2 bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs sm:text-sm rounded-xl border border-emerald-500 transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Request Full PDF Pack</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1 text-xs text-slate-200">
            <div className="bg-slate-800/80 border border-slate-700 rounded-xl px-3.5 py-2.5">
              <div className="text-slate-400 text-[11px]">Board Alignment</div>
              <div className="font-bold text-white mt-0.5">BISE Sargodha / PBCC</div>
            </div>
            <div className="bg-slate-800/80 border border-slate-700 rounded-xl px-3.5 py-2.5">
              <div className="text-slate-400 text-[11px]">Classes Covered</div>
              <div className="font-bold text-white mt-0.5 tabular-nums">9th &amp; 10th (SSC I &amp; II)</div>
            </div>
            <div className="bg-slate-800/80 border border-slate-700 rounded-xl px-3.5 py-2.5">
              <div className="text-slate-400 text-[11px]">Study Mediums</div>
              <div className="font-bold text-amber-300 mt-0.5">English &amp; Urdu (RTL)</div>
            </div>
            <div className="bg-slate-800/80 border border-slate-700 rounded-xl px-3.5 py-2.5">
              <div className="text-slate-400 text-[11px]">Offline Exports</div>
              <div className="font-bold text-white mt-0.5">Print · Word .doc · PDF</div>
            </div>
          </div>
        </section>
      )}

      {/* Primary Filter Controls: Class, Medium, Stream, Search */}
      <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Class Switcher */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center p-1 bg-slate-100 rounded-xl border border-slate-200">
              <button
                type="button"
                onClick={() => handleClassSwitch('9th')}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-extrabold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  classLevel === '9th'
                    ? 'bg-emerald-800 text-white shadow-xs'
                    : 'text-slate-700 hover:text-slate-950'
                }`}
              >
                9th Class (SSC-I)
              </button>
              <button
                type="button"
                onClick={() => handleClassSwitch('10th')}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-extrabold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  classLevel === '10th'
                    ? 'bg-emerald-800 text-white shadow-xs'
                    : 'text-slate-700 hover:text-slate-950'
                }`}
              >
                10th Class (SSC-II)
              </button>
            </div>

            {/* Medium Switcher */}
            <div className="inline-flex items-center p-1 bg-slate-100 rounded-xl border border-slate-200">
              <button
                type="button"
                onClick={() => setMedium('both')}
                className={`px-3 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5 ${
                  medium === 'both'
                    ? 'bg-slate-900 text-amber-300 shadow-xs'
                    : 'text-slate-700 hover:text-slate-950'
                }`}
              >
                <Languages className="w-3.5 h-3.5" />
                <span>Both Mediums</span>
              </button>
              <button
                type="button"
                onClick={() => setMedium('english')}
                className={`px-3 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  medium === 'english'
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'text-slate-700 hover:text-slate-950'
                }`}
              >
                English Only
              </button>
              <button
                type="button"
                onClick={() => setMedium('urdu')}
                className={`px-3 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  medium === 'urdu'
                    ? 'bg-slate-900 text-amber-300 shadow-xs'
                    : 'text-slate-700 hover:text-slate-950'
                }`}
              >
                اردو میڈیم
              </button>
            </div>
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search chapter, formula, or topic..."
              className="w-full pl-9 pr-8 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Stream Filter & Subject Selector */}
        <div className="pt-3 border-t border-slate-100 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-600">
              Select {classLevel} Class Subject ({classSubjects.length} available)
            </span>
            <div className="flex items-center gap-1.5 flex-wrap">
              {(['All', 'Science', 'Compulsory', 'Arts / General'] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStreamFilter(st)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                    streamFilter === st
                      ? 'bg-emerald-50 text-emerald-900 border-emerald-500'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            {classSubjects.map((subj) => {
              const isSelected = subj.id === activeSubject.id;
              return (
                <button
                  key={subj.id}
                  type="button"
                  onClick={() => handleSubjectSwitch(subj.id)}
                  className={`text-left p-3 rounded-xl border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-emerald-900 text-white border-emerald-950 shadow-xs'
                      : 'bg-slate-50 hover:bg-emerald-50/70 text-slate-900 border-slate-200'
                  }`}
                >
                  <div className="text-xs sm:text-sm font-extrabold truncate">
                    {subj.subjectEn}
                  </div>
                  <div
                    className={`font-urdu text-xs mt-0.5 truncate ${
                      isSelected ? 'text-amber-300' : 'text-emerald-800'
                    }`}
                    dir="rtl"
                    lang="ur"
                  >
                    {subj.subjectUr}
                  </div>
                  <div
                    className={`text-[11px] mt-1 tabular-nums ${
                      isSelected ? 'text-emerald-200' : 'text-slate-500'
                    }`}
                  >
                    {subj.totalMarks} Marks · {subj.chapters.length}{' '}
                    {subj.chapters.length === 1 ? 'Unit' : 'Chapters'}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Two-Zone Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Sidebar: Chapter Navigator + Pairing + Export */}
        <aside className="lg:col-span-4 space-y-5">
          {/* Subject Pairing Summary & Progress */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-extrabold font-serif text-slate-900">
                {activeSubject.classLevel} {activeSubject.subjectEn}
              </h2>
              <span className="text-xs font-bold text-emerald-800 tabular-nums">
                {subjectDoneCount}/{activeSubject.chapters.length} Revised
              </span>
            </div>

            <div className="text-xs text-slate-500 tabular-nums">
              Total {activeSubject.totalMarks} Marks · Objective {activeSubject.objectiveMarks} · Subjective{' '}
              {activeSubject.subjectiveMarks}
              {activeSubject.practicalMarks ? ` · Practical ${activeSubject.practicalMarks}` : ''}
            </div>

            {showEn && (
              <p className="text-xs text-slate-700 leading-relaxed pt-2 border-t border-slate-100">
                <strong className="text-slate-900">BISE Sargodha Pairing:</strong>{' '}
                {activeSubject.pairingSummaryEn}
              </p>
            )}

            {showUr && (
              <p
                className="font-urdu text-xs text-slate-800 pt-2 border-t border-slate-100"
                dir="rtl"
                lang="ur"
              >
                <strong className="text-emerald-900">بورڈ پیئرنگ سکیم:</strong>{' '}
                {activeSubject.pairingSummaryUr}
              </p>
            )}
          </div>

          {/* Chapter List */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-2.5">
            <div className="flex items-center justify-between px-1">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
                Chapters / Units ({filteredChapters.length})
              </h3>
              <span className="text-[11px] text-slate-500">Click to open</span>
            </div>

            {filteredChapters.length === 0 ? (
              <div className="p-4 text-center text-xs text-slate-500">
                No chapters match "{searchQuery}".
              </div>
            ) : (
              <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
                {filteredChapters.map((ch) => {
                  const isActive = activeChapter && ch.id === activeChapter.id;
                  const isDone = Boolean(completedChapters[ch.id]);
                  return (
                    <div
                      key={ch.id}
                      className={`rounded-xl border transition-colors flex items-start gap-2 p-3 ${
                        isActive
                          ? 'bg-emerald-50 border-emerald-600'
                          : 'bg-slate-50 hover:bg-slate-100 border-slate-200'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedChapterId(ch.id)}
                        className="flex-1 text-left min-w-0 cursor-pointer space-y-1"
                      >
                        <div className="text-[11px] font-bold text-slate-500 tabular-nums">
                          Chapter {ch.chapterNo} · {ch.definitions.length + ch.shortQuestions.length + ch.longQuestions.length} Key Items
                        </div>
                        {showEn && (
                          <div className="text-xs font-bold text-slate-900 leading-snug">
                            {ch.titleEn}
                          </div>
                        )}
                        {showUr && (
                          <div
                            className="font-urdu text-xs font-semibold text-emerald-900"
                            dir="rtl"
                            lang="ur"
                          >
                            {ch.titleUr}
                          </div>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleChapterDone(ch.id)}
                        title={isDone ? 'Marked as Revised' : 'Mark Chapter Revised'}
                        aria-label={isDone ? 'Marked as Revised' : 'Mark Chapter Revised'}
                        className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                          isDone
                            ? 'bg-emerald-700 text-white border-emerald-800'
                            : 'bg-white text-slate-400 border-slate-300 hover:text-emerald-700'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Print & Offline Downloads */}
          {activeChapter && (
            <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
                Print &amp; Offline Notes Export
              </h3>
              <div className="grid grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={() => printBiseNotes(activeSubject, [activeChapter], medium)}
                  className="min-h-[40px] w-full px-3.5 py-2 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4 text-amber-300" />
                  <span>Print Active Chapter ({medium === 'both' ? 'EN + اردو' : medium})</span>
                </button>

                <button
                  type="button"
                  onClick={() => downloadBiseNotesWord(activeSubject, [activeChapter], medium)}
                  className="min-h-[40px] w-full px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <FileDown className="w-4 h-4 text-amber-300" />
                  <span>Download Chapter Word (.doc)</span>
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => downloadBiseNotesWord(activeSubject, activeSubject.chapters, medium)}
                    className="min-h-[38px] px-2.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-[11px] font-bold rounded-xl border border-slate-300 flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <FileDown className="w-3.5 h-3.5" />
                    <span>Full Book .doc</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadBiseNotesPdfEnglish(activeSubject, [activeChapter])}
                    className="min-h-[38px] px-2.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-[11px] font-bold rounded-xl border border-slate-300 flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <FileDown className="w-3.5 h-3.5" />
                    <span>Chapter PDF (EN)</span>
                  </button>
                </div>
              </div>
              <p className="text-[11px] text-slate-500 leading-snug">
                Word (.doc) &amp; Print preserve full Urdu Nastaliq/Naskh script and English formatting cleanly on Windows 7/10/11.
              </p>
            </div>
          )}
        </aside>

        {/* Right Content Stage: Chapter Study Notes */}
        <div className="lg:col-span-8 space-y-5">
          {activeChapter ? (
            <>
              {/* Active Chapter Header */}
              <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1 flex-1 min-w-0">
                    <div className="text-xs font-semibold text-slate-500 tabular-nums">
                      BISE Sargodha · Class {activeSubject.classLevel} · {activeSubject.subjectEn} · Chapter{' '}
                      {activeChapter.chapterNo} · {activeChapter.boardWeightage}
                    </div>
                    {showEn && (
                      <h2 className="text-xl sm:text-2xl font-extrabold font-serif text-slate-900">
                        Chapter {activeChapter.chapterNo}: {activeChapter.titleEn}
                      </h2>
                    )}
                    {showUr && (
                      <h3
                        className="font-urdu text-lg sm:text-xl font-bold text-emerald-900"
                        dir="rtl"
                        lang="ur"
                      >
                        باب نمبر {activeChapter.chapterNo}: {activeChapter.titleUr}
                      </h3>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleChapterDone(activeChapter.id)}
                    className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5 ${
                      completedChapters[activeChapter.id]
                        ? 'bg-emerald-800 text-white border-emerald-900'
                        : 'bg-slate-50 text-slate-700 border-slate-300 hover:bg-emerald-50'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>
                      {completedChapters[activeChapter.id] ? 'Chapter Revised' : 'Mark as Revised'}
                    </span>
                  </button>
                </div>

                {/* Chapter Overview */}
                <div className="pt-3 border-t border-slate-100 space-y-2">
                  {showEn && (
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {activeChapter.summaryEn}
                    </p>
                  )}
                  {showUr && (
                    <p
                      className="font-urdu text-sm text-slate-800 bg-slate-50 rounded-xl p-3 border border-slate-200"
                      dir="rtl"
                      lang="ur"
                    >
                      {activeChapter.summaryUr}
                    </p>
                  )}
                </div>

                {/* Section Filter Tabs */}
                <div className="flex items-center gap-1.5 overflow-x-auto pt-2 border-t border-slate-100 scrollbar-none">
                  {[
                    { id: 'all', label: 'All Notes', icon: BookOpen },
                    { id: 'definitions', label: `Definitions & Formulas (${activeChapter.definitions.length})`, icon: BookMarked },
                    { id: 'short', label: `Short Q/A (${activeChapter.shortQuestions.length})`, icon: HelpCircle },
                    { id: 'long', label: `Long / Theorems (${activeChapter.longQuestions.length})`, icon: Award },
                    { id: 'mcqs', label: `MCQs Quiz (${activeChapter.mcqs.length})`, icon: ListChecks },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    const active = sectionFilter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setSectionFilter(tab.id as NoteSectionFilter)}
                        className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors border cursor-pointer ${
                          active
                            ? 'bg-emerald-800 text-white border-emerald-950'
                            : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 1. Key Definitions & Formulas */}
              {(sectionFilter === 'all' || sectionFilter === 'definitions') &&
                activeChapter.definitions.length > 0 && (
                  <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <h3 className="text-base sm:text-lg font-extrabold font-serif text-slate-900">
                        01. Key Definitions &amp; Formulas
                      </h3>
                      {showUr && (
                        <span className="font-urdu text-sm font-bold text-emerald-900" dir="rtl" lang="ur">
                          اہم تعریفیں اور کلیات
                        </span>
                      )}
                    </div>

                    <div className="space-y-4">
                      {activeChapter.definitions.map((def, idx) => (
                        <div
                          key={idx}
                          className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5"
                        >
                          {showEn && (
                            <div className="space-y-1">
                              <div className="text-sm font-extrabold text-slate-900">{def.termEn}</div>
                              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                                {def.defEn}
                              </p>
                            </div>
                          )}

                          {showUr && (
                            <div
                              className={`space-y-1 ${showEn ? 'pt-2.5 border-t border-slate-200' : ''}`}
                              dir="rtl"
                              lang="ur"
                            >
                              <div className="font-urdu text-sm font-bold text-emerald-900">
                                {def.termUr}
                              </div>
                              <p className="font-urdu text-sm text-slate-800">{def.defUr}</p>
                            </div>
                          )}

                          {def.formula && (
                            <div className="bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 text-xs font-mono font-bold text-slate-900 overflow-x-auto">
                              Formula / Rule: {def.formula}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </section>
                )}

              {/* 2. Solved Short Questions */}
              {(sectionFilter === 'all' || sectionFilter === 'short') &&
                activeChapter.shortQuestions.length > 0 && (
                  <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <h3 className="text-base sm:text-lg font-extrabold font-serif text-slate-900">
                        02. Solved Short Questions (2 Marks Each)
                      </h3>
                      {showUr && (
                        <span className="font-urdu text-sm font-bold text-emerald-900" dir="rtl" lang="ur">
                          مختصر سوالات مع جوابات
                        </span>
                      )}
                    </div>

                    <div className="space-y-4">
                      {activeChapter.shortQuestions.map((sq, idx) => (
                        <div
                          key={idx}
                          className="rounded-xl border border-slate-200 p-4 space-y-2.5"
                        >
                          {sq.boardTag && (
                            <div className="text-[11px] font-bold text-emerald-800">
                              {sq.boardTag}
                            </div>
                          )}

                          {showEn && (
                            <div className="space-y-1">
                              <div className="text-xs sm:text-sm font-extrabold text-slate-900">
                                Q{idx + 1}. {sq.qEn}
                              </div>
                              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                                <strong className="text-emerald-900">Ans:</strong> {sq.aEn}
                              </p>
                            </div>
                          )}

                          {showUr && (
                            <div
                              className={`space-y-1 ${showEn ? 'pt-2.5 border-t border-slate-100' : ''}`}
                              dir="rtl"
                              lang="ur"
                            >
                              <div className="font-urdu text-sm font-bold text-slate-950">
                                سوال {idx + 1}: {sq.qUr}
                              </div>
                              <p className="font-urdu text-sm text-slate-800">
                                <strong className="text-emerald-900">جواب:</strong> {sq.aUr}
                              </p>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </section>
                )}

              {/* 3. Solved Long Questions / Theorems / Essays */}
              {(sectionFilter === 'all' || sectionFilter === 'long') &&
                activeChapter.longQuestions.length > 0 && (
                  <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <h3 className="text-base sm:text-lg font-extrabold font-serif text-slate-900">
                        03. Long Questions, Theorems &amp; Board Outlines
                      </h3>
                      {showUr && (
                        <span className="font-urdu text-sm font-bold text-emerald-900" dir="rtl" lang="ur">
                          تفصیلی سوالات و مسائل
                        </span>
                      )}
                    </div>

                    <div className="space-y-4">
                      {activeChapter.longQuestions.map((lq, idx) => (
                        <div
                          key={idx}
                          className="rounded-xl border border-slate-200 p-4 sm:p-5 space-y-3"
                        >
                          {lq.marks && (
                            <div className="text-xs font-bold text-slate-500 tabular-nums">
                              Long Question {idx + 1} · {lq.marks} Marks Pattern
                            </div>
                          )}

                          {showEn && (
                            <div className="space-y-2">
                              <h4 className="text-sm sm:text-base font-extrabold text-slate-900">
                                {lq.qEn}
                              </h4>
                              <ul className="space-y-1.5 list-disc list-inside text-xs sm:text-sm text-slate-700">
                                {lq.aPointsEn.map((pt, pi) => (
                                  <li key={pi} className="leading-relaxed">
                                    {pt}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {showUr && (
                            <div
                              className={`space-y-2 ${showEn ? 'pt-3 border-t border-slate-100' : ''}`}
                              dir="rtl"
                              lang="ur"
                            >
                              <h4 className="font-urdu text-base font-bold text-emerald-900">
                                {lq.qUr}
                              </h4>
                              <ul className="space-y-1.5 list-disc list-inside font-urdu text-sm text-slate-800">
                                {lq.aPointsUr.map((pt, pi) => (
                                  <li key={pi}>{pt}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </section>
                )}

              {/* 4. Interactive Solved MCQs */}
              {(sectionFilter === 'all' || sectionFilter === 'mcqs') &&
                activeChapter.mcqs.length > 0 && (
                  <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                      <div>
                        <h3 className="text-base sm:text-lg font-extrabold font-serif text-slate-900">
                          04. Interactive Board MCQs Practice
                        </h3>
                        <p className="text-xs text-slate-500">
                          Click any option to check your answer immediately.
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setShowAllAnswers((v) => !v)}
                          className="min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 cursor-pointer"
                        >
                          {showAllAnswers ? 'Hide Answer Key' : 'Reveal All Answers'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setMcqSelections({});
                            setShowAllAnswers(false);
                          }}
                          className="min-h-[36px] px-2.5 py-1.5 rounded-lg text-xs font-bold bg-white hover:bg-slate-50 text-slate-600 border border-slate-200 cursor-pointer inline-flex items-center gap-1"
                          title="Reset quiz attempts"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Reset</span>
                        </button>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {activeChapter.mcqs.map((m, idx) => {
                        const mcqKey = `${activeChapter.id}-mcq-${idx}`;
                        const picked = mcqSelections[mcqKey];
                        const hasPicked = picked !== undefined;
                        const isCorrect = picked === m.correctIndex;

                        return (
                          <div
                            key={mcqKey}
                            className="rounded-xl border border-slate-200 p-4 space-y-3"
                          >
                            {showEn && (
                              <div className="text-xs sm:text-sm font-extrabold text-slate-900">
                                {idx + 1}. {m.qEn}
                              </div>
                            )}
                            {showUr && (
                              <div className="font-urdu text-sm font-bold text-emerald-900" dir="rtl" lang="ur">
                                {idx + 1}۔ {m.qUr}
                              </div>
                            )}

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {m.optionsEn.map((optEn, oi) => {
                                const optUr = m.optionsUr[oi];
                                const isThisPicked = picked === oi;
                                const isThisCorrect = oi === m.correctIndex;

                                let btnStyle =
                                  'bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200';
                                if (showAllAnswers && isThisCorrect) {
                                  btnStyle = 'bg-emerald-50 text-emerald-950 border-emerald-600';
                                } else if (hasPicked) {
                                  if (isThisCorrect) {
                                    btnStyle = 'bg-emerald-50 text-emerald-950 border-emerald-600';
                                  } else if (isThisPicked) {
                                    btnStyle = 'bg-rose-50 text-rose-950 border-rose-500';
                                  }
                                }

                                return (
                                  <button
                                    key={oi}
                                    type="button"
                                    onClick={() =>
                                      setMcqSelections((prev) => ({
                                        ...prev,
                                        [mcqKey]: oi,
                                      }))
                                    }
                                    className={`text-left p-2.5 rounded-xl border text-xs transition-colors cursor-pointer flex items-center justify-between gap-2 ${btnStyle}`}
                                  >
                                    <div className="min-w-0 flex-1">
                                      {showEn && (
                                        <span className="font-semibold">
                                          ({letters[oi]}) {optEn}
                                        </span>
                                      )}
                                      {showUr && (
                                        <span
                                          className={`font-urdu block ${showEn ? 'text-emerald-900' : 'font-semibold'}`}
                                          dir="rtl"
                                          lang="ur"
                                        >
                                          {!showEn ? `(${letters[oi]}) ` : ''}
                                          {optUr}
                                        </span>
                                      )}
                                    </div>
                                    {(hasPicked || showAllAnswers) && isThisCorrect && (
                                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                                    )}
                                  </button>
                                );
                              })}
                            </div>

                            {(hasPicked || showAllAnswers) && (
                              <div className="text-xs font-bold pt-1 text-emerald-900">
                                {hasPicked && !isCorrect ? (
                                  <span className="text-rose-700">
                                    Incorrect selection — Correct Option is ({letters[m.correctIndex]}){' '}
                                    {showEn ? m.optionsEn[m.correctIndex] : m.optionsUr[m.correctIndex]}.
                                  </span>
                                ) : (
                                  <span>
                                    Correct Option: ({letters[m.correctIndex]}){' '}
                                    {showEn ? m.optionsEn[m.correctIndex] : m.optionsUr[m.correctIndex]}
                                  </span>
                                )}
                                {showEn && m.explanationEn && (
                                  <p className="font-normal text-slate-600 mt-1">{m.explanationEn}</p>
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </section>
                )}

              {/* Help Desk Footer Card */}
              <div className="bg-slate-900 text-white rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-sm font-extrabold font-serif text-amber-300">
                    Need Complete Solved Notes Booklets or Past 5-Year Papers?
                  </div>
                  <p className="text-xs text-slate-300">
                    Contact Educare Help Desk Sargodha for full printed or PDF notes bundles (9th &amp; 10th English &amp; Urdu Medium).
                  </p>
                </div>
                <a
                  href={`tel:${HELPDESK_PHONE}`}
                  className="min-h-[40px] px-4 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs rounded-xl inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call {HELPDESK_PHONE}</span>
                </a>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
};

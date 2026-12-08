import React, { useState, useEffect, useMemo } from 'react';
import {
  FileText,
  Printer,
  FileDown,
  Sparkles,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  RefreshCw,
  CheckCircle2,
  Eye,
  Edit3,
  Sliders,
  BookOpen,
  RotateCcw,
} from 'lucide-react';
import {
  PUNJAB_BOARDS_LIST,
  BOARD_CLASS_OPTIONS,
  PAPER_TYPE_OPTIONS,
  SUBJECTS_BY_CLASS,
  PunjabBoardName,
  BoardClassLevel,
  QuestionPaperType,
  PaperMedium,
  GeneratedPaperData,
  McqItem,
  ShortQuestionGroup,
  LongQuestionItem,
  buildPresetBoardPaper,
} from '../data/punjabPaperBank';
import {
  PaperRenderOptions,
  computePaperMarksSummary,
  printPunjabPaper,
  downloadPunjabPaperWord,
  downloadPunjabPaperPDF,
} from '../utils/punjabPaperExports';

const STORAGE_KEY = 'educare_punjab_paper_draft_v1';

type WorkspaceTab = 'setup' | 'editor' | 'preview';

export const PunjabPaperMaker: React.FC = () => {
  const [workspaceTab, setWorkspaceTab] = useState<WorkspaceTab>('setup');

  // Paper Configuration
  const [boardName, setBoardName] = useState<PunjabBoardName>('BISE Sargodha');
  const [classLevel, setClassLevel] = useState<BoardClassLevel>('9th');
  const [subject, setSubject] = useState<string>('Physics');
  const [paperType, setPaperType] = useState<QuestionPaperType>('full-board');
  const [medium, setMedium] = useState<PaperMedium>('English Medium');
  const [instituteName, setInstituteName] = useState<string>(
    'Educare Help Desk Model Test Academy'
  );
  const [syllabusScope, setSyllabusScope] = useState<string>(
    'Full Prescribed Punjab Curriculum (PBCC / PCTB)'
  );
  const [groupShift, setGroupShift] = useState<
    'Group-I (Morning)' | 'Group-II (Evening)' | 'Test Series'
  >('Group-I (Morning)');
  const [difficulty, setDifficulty] = useState<string>('Board Standard (PBCC + SLO)');

  // Render Options
  const [renderOptions, setRenderOptions] = useState<PaperRenderOptions>({
    mcqColumns: 2,
    includeBubbleSheet: true,
    includeAnswerKey: true,
    showHeaderRollSlip: true,
    fontSizePt: 11,
  });

  // Active Paper Document
  const [paper, setPaper] = useState<GeneratedPaperData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.boardName && Array.isArray(parsed.mcqs)) {
          return parsed;
        }
      }
    } catch {
      // Ignore storage read errors
    }
    return buildPresetBoardPaper({
      boardName: 'BISE Sargodha',
      instituteName: 'Educare Help Desk Model Test Academy',
      classLevel: '9th',
      subject: 'Physics',
      paperType: 'full-board',
      medium: 'English Medium',
      syllabusScope: 'Full Prescribed Punjab Curriculum (PBCC / PCTB)',
      groupShift: 'Group-I (Morning)',
    });
  });

  const [generatingAi, setGeneratingAi] = useState<boolean>(false);
  const [statusNotice, setStatusNotice] = useState<string>('');

  // Persist draft automatically in localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(paper));
    } catch {
      // Ignore storage quota errors
    }
  }, [paper]);

  // Keep subject valid when switching class level
  const availableSubjects = useMemo(() => SUBJECTS_BY_CLASS[classLevel], [classLevel]);

  const handleClassChange = (nextClass: BoardClassLevel) => {
    setClassLevel(nextClass);
    const list = SUBJECTS_BY_CLASS[nextClass];
    if (!list.includes(subject)) {
      setSubject(list[0]);
    }
  };

  const marksSummary = useMemo(() => computePaperMarksSummary(paper), [paper]);

  const isUrduScript =
    paper.medium === 'Urdu Medium (RTL)' ||
    /[\u0600-\u06FF]/.test(
      `${paper.subject} ${paper.mcqs[0]?.question || ''} ${
        paper.shortGroups[0]?.questions[0]?.text || ''
      }`
    );

  const showTempStatus = (msg: string) => {
    setStatusNotice(msg);
    setTimeout(() => {
      setStatusNotice((prev) => (prev === msg ? '' : prev));
    }, 4000);
  };

  // Load curated instant PBCC/PCTB board preset
  const handleLoadBoardPreset = (goToPreview = false) => {
    const built = buildPresetBoardPaper({
      boardName,
      instituteName,
      classLevel,
      subject,
      paperType,
      medium,
      syllabusScope,
      groupShift,
    });
    setPaper(built);
    showTempStatus(
      `Loaded ${boardName} Class ${classLevel} ${subject} (${PAPER_TYPE_OPTIONS.find((p) => p.id === paperType)?.shortLabel || 'Board'}) template.`
    );
    if (goToPreview) {
      setWorkspaceTab('preview');
    }
  };

  // Call backend AI generator (with seamless fallback to PBCC preset)
  const handleGenerateWithAi = async () => {
    setGeneratingAi(true);
    setStatusNotice('');

    const basePreset = buildPresetBoardPaper({
      boardName,
      instituteName,
      classLevel,
      subject,
      paperType,
      medium,
      syllabusScope,
      groupShift,
    });

    try {
      const res = await fetch('/api/ai/generate-paper', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          boardName,
          classLevel,
          subject,
          paperType,
          medium,
          syllabusScope,
          difficulty,
          mcqCount: basePreset.mcqs.length,
          shortGroupsCount: basePreset.shortGroups.length,
          longQuestionsCount: basePreset.longQuestions.length,
        }),
      });
      const json = await res.json();

      if (res.ok && json.success && json.data) {
        const aiData = json.data;
        const uid = (p: string, i: number) => `${p}_ai_${Date.now()}_${i}`;

        const nextMcqs: McqItem[] = Array.isArray(aiData.mcqs) && aiData.mcqs.length > 0
          ? aiData.mcqs.map((m: any, idx: number) => ({
              id: uid('mcq', idx),
              question: String(m.question || ''),
              options: [
                String(m.options?.[0] ?? 'Option A'),
                String(m.options?.[1] ?? 'Option B'),
                String(m.options?.[2] ?? 'Option C'),
                String(m.options?.[3] ?? 'Option D'),
              ] as [string, string, string, string],
              correctIndex: ([0, 1, 2, 3].includes(Number(m.correctIndex))
                ? Number(m.correctIndex)
                : 0) as 0 | 1 | 2 | 3,
              chapter: String(m.chapter || ''),
            }))
          : basePreset.mcqs;

        const nextShortGroups: ShortQuestionGroup[] =
          Array.isArray(aiData.shortGroups) && aiData.shortGroups.length > 0
            ? aiData.shortGroups.map((g: any, gIdx: number) => ({
                id: uid('sg', gIdx),
                questionNumber: String(g.questionNumber || `Q.${gIdx + 2}`),
                instruction: String(g.instruction || 'Write short answers to any FIVE questions.'),
                attemptCount: Math.max(1, Number(g.attemptCount) || 5),
                marksPerQuestion: Math.max(1, Number(g.marksPerQuestion) || 2),
                questions: Array.isArray(g.questions)
                  ? g.questions.map((q: any, qIdx: number) => ({
                      id: uid(`sq_${gIdx}`, qIdx),
                      text: String(q.text || ''),
                      answerHint: String(q.answerHint || ''),
                    }))
                  : [],
              }))
            : basePreset.shortGroups;

        const nextLongs: LongQuestionItem[] =
          Array.isArray(aiData.longQuestions) && aiData.longQuestions.length > 0
            ? aiData.longQuestions.map((lq: any, lIdx: number) => {
                const aMarks = Number(lq.partAMarks) || 4;
                const bText = String(lq.partB || '');
                const bMarks = bText.trim() ? Number(lq.partBMarks) || 5 : 0;
                return {
                  id: uid('lq', lIdx),
                  questionNumber: String(lq.questionNumber || `Q.${nextShortGroups.length + 2 + lIdx}`),
                  marks: aMarks + bMarks,
                  partA: String(lq.partA || ''),
                  partAMarks: aMarks,
                  partB: bText,
                  partBMarks: bMarks,
                };
              })
            : basePreset.longQuestions;

        setPaper({
          ...basePreset,
          mcqs: paperType === 'short-questions' || paperType === 'long-essay' || paperType === 'practical-viva' ? [] : nextMcqs,
          shortGroups: paperType === 'objective-mcq' || paperType === 'long-essay' || paperType === 'practical-viva' ? [] : nextShortGroups,
          longQuestions: paperType === 'objective-mcq' || paperType === 'short-questions' ? [] : nextLongs,
        });
        showTempStatus(
          `AI generated ${boardName} Class ${classLevel} ${subject} question paper. Ready to edit or print!`
        );
        setWorkspaceTab('preview');
      } else {
        setPaper(basePreset);
        showTempStatus(
          json?.message || 'Loaded curated Punjab Board question bank template.'
        );
        setWorkspaceTab('preview');
      }
    } catch {
      setPaper(basePreset);
      showTempStatus('Loaded verified Punjab Board question bank template.');
      setWorkspaceTab('preview');
    } finally {
      setGeneratingAi(false);
    }
  };

  // Inline Paper Editing Helpers
  const updateMcq = (id: string, patch: Partial<McqItem>) => {
    setPaper((prev) => ({
      ...prev,
      mcqs: prev.mcqs.map((m) => (m.id === id ? { ...m, ...patch } : m)),
    }));
  };

  const addMcq = () => {
    const newItem: McqItem = {
      id: `mcq_${Date.now()}`,
      question: 'Enter new multiple-choice question statement here:',
      options: ['Option A', 'Option B', 'Option C', 'Option D'],
      correctIndex: 0,
      chapter: '',
    };
    setPaper((prev) => ({ ...prev, mcqs: [...prev.mcqs, newItem] }));
  };

  const removeMcq = (id: string) => {
    setPaper((prev) => ({
      ...prev,
      mcqs: prev.mcqs.filter((m) => m.id !== id),
    }));
  };

  const moveMcq = (idx: number, dir: -1 | 1) => {
    setPaper((prev) => {
      const target = idx + dir;
      if (target < 0 || target >= prev.mcqs.length) return prev;
      const copy = [...prev.mcqs];
      [copy[idx], copy[target]] = [copy[target], copy[idx]];
      return { ...prev, mcqs: copy };
    });
  };

  const addShortGroup = () => {
    const nextNum = paper.shortGroups.length + 2;
    const newGroup: ShortQuestionGroup = {
      id: `sg_${Date.now()}`,
      questionNumber: `Q.${nextNum}`,
      instruction: 'Write short answers to any FIVE (5) questions.',
      attemptCount: 5,
      marksPerQuestion: 2,
      questions: [
        { id: `sq_${Date.now()}_1`, text: 'Enter short question 1 here.', answerHint: '' },
        { id: `sq_${Date.now()}_2`, text: 'Enter short question 2 here.', answerHint: '' },
      ],
    };
    setPaper((prev) => ({ ...prev, shortGroups: [...prev.shortGroups, newGroup] }));
  };

  const updateShortGroup = (groupId: string, patch: Partial<ShortQuestionGroup>) => {
    setPaper((prev) => ({
      ...prev,
      shortGroups: prev.shortGroups.map((g) => (g.id === groupId ? { ...g, ...patch } : g)),
    }));
  };

  const addShortQuestionToGroup = (groupId: string) => {
    setPaper((prev) => ({
      ...prev,
      shortGroups: prev.shortGroups.map((g) =>
        g.id === groupId
          ? {
              ...g,
              questions: [
                ...g.questions,
                { id: `sq_${Date.now()}`, text: 'New short question:', answerHint: '' },
              ],
            }
          : g
      ),
    }));
  };

  const updateShortQuestionText = (
    groupId: string,
    qId: string,
    patch: { text?: string; answerHint?: string }
  ) => {
    setPaper((prev) => ({
      ...prev,
      shortGroups: prev.shortGroups.map((g) =>
        g.id === groupId
          ? {
              ...g,
              questions: g.questions.map((q) => (q.id === qId ? { ...q, ...patch } : q)),
            }
          : g
      ),
    }));
  };

  const removeShortQuestionFromGroup = (groupId: string, qId: string) => {
    setPaper((prev) => ({
      ...prev,
      shortGroups: prev.shortGroups.map((g) =>
        g.id === groupId
          ? { ...g, questions: g.questions.filter((q) => q.id !== qId) }
          : g
      ),
    }));
  };

  const addLongQuestion = () => {
    const nextNum = paper.shortGroups.length + 2 + paper.longQuestions.length;
    const newItem: LongQuestionItem = {
      id: `lq_${Date.now()}`,
      questionNumber: `Q.${nextNum}`,
      marks: 9,
      partA: 'State and explain the theory / principle in detail.',
      partAMarks: 4,
      partB: 'Solve the related numerical / analytical problem.',
      partBMarks: 5,
    };
    setPaper((prev) => ({ ...prev, longQuestions: [...prev.longQuestions, newItem] }));
  };

  const updateLongQuestion = (id: string, patch: Partial<LongQuestionItem>) => {
    setPaper((prev) => ({
      ...prev,
      longQuestions: prev.longQuestions.map((lq) => {
        if (lq.id !== id) return lq;
        const merged = { ...lq, ...patch };
        merged.marks = (Number(merged.partAMarks) || 0) + (Number(merged.partBMarks) || 0);
        return merged;
      }),
    }));
  };

  const removeLongQuestion = (id: string) => {
    setPaper((prev) => ({
      ...prev,
      longQuestions: prev.longQuestions.filter((lq) => lq.id !== id),
    }));
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Executive Banner */}
      <div className="bg-emerald-950 text-white rounded-2xl p-6 sm:p-8 border border-emerald-800 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold text-amber-300">
              All 9 Punjab Boards (PBCC) · Classes 9th, 10th, 11th &amp; 12th
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-white">
              Punjab Boards Question Paper Maker
            </h2>
            <p className="text-emerald-100 text-xs sm:text-sm leading-relaxed">
              Create printable board-pattern papers, MCQ tests, short/long question exams, SLO conceptual sheets, and practical papers for Lahore, Sargodha, Rawalpindi, Faisalabad, Multan, Gujranwala, Bahawalpur, Sahiwal &amp; D.G. Khan.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => printPunjabPaper(paper, renderOptions)}
              className="min-h-[42px] px-4 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold rounded-xl text-xs inline-flex items-center gap-1.5 border border-amber-500 cursor-pointer"
              title="Print A4 Paper or Save as PDF (Windows 7 Safe)"
            >
              <Printer className="w-4 h-4" />
              <span>Print A4 / Save PDF</span>
            </button>

            <button
              type="button"
              onClick={() => downloadPunjabPaperWord(paper, renderOptions)}
              className="min-h-[42px] px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs inline-flex items-center gap-1.5 border border-blue-500 cursor-pointer"
              title="Download editable Microsoft Word (.doc) file"
            >
              <FileDown className="w-4 h-4" />
              <span>MS Word (.doc)</span>
            </button>

            <button
              type="button"
              onClick={() => downloadPunjabPaperPDF(paper, renderOptions)}
              className="min-h-[42px] px-4 py-2 bg-emerald-800 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs inline-flex items-center gap-1.5 border border-emerald-600 cursor-pointer"
              title="Download direct PDF file"
            >
              <FileText className="w-4 h-4" />
              <span>Download PDF</span>
            </button>
          </div>
        </div>

        {/* Live Marks & Structure Summary Strip */}
        <div className="mt-5 pt-4 border-t border-emerald-800/80 flex flex-wrap items-center justify-between gap-3 text-xs text-emerald-100">
          <div className="flex flex-wrap items-center gap-3 font-medium tabular-nums">
            <span>{paper.boardName}</span>
            <span aria-hidden="true">·</span>
            <span>Class {paper.classLevel} — {paper.subject}</span>
            <span aria-hidden="true">·</span>
            <span>MCQs: {paper.mcqs.length} ({marksSummary.objectiveMarks} marks)</span>
            <span aria-hidden="true">·</span>
            <span>Short Groups: {paper.shortGroups.length} ({marksSummary.shortMarks} marks)</span>
            <span aria-hidden="true">·</span>
            <span>Long Attempt: {paper.longAttemptRequired} ({marksSummary.longMarks} marks)</span>
            <span aria-hidden="true">·</span>
            <span className="font-bold text-amber-300">Grand Total: {marksSummary.grandTotal} Marks</span>
          </div>

          {statusNotice && (
            <div className="inline-flex items-center gap-1.5 text-amber-200 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0" />
              <span>{statusNotice}</span>
            </div>
          )}
        </div>
      </div>

      {/* Mode Switcher Segmented Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-2 rounded-xl border border-slate-200">
        <div className="flex flex-wrap items-center gap-1 bg-slate-100 p-1 rounded-lg">
          <button
            type="button"
            onClick={() => setWorkspaceTab('setup')}
            className={`min-h-[40px] px-4 py-2 rounded-md text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              workspaceTab === 'setup'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-700 hover:text-slate-950'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>1. Board &amp; Paper Setup</span>
          </button>

          <button
            type="button"
            onClick={() => setWorkspaceTab('editor')}
            className={`min-h-[40px] px-4 py-2 rounded-md text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              workspaceTab === 'editor'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-700 hover:text-slate-950'
            }`}
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>2. Edit Questions ({paper.mcqs.length + paper.shortGroups.reduce((s, g) => s + g.questions.length, 0) + paper.longQuestions.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setWorkspaceTab('preview')}
            className={`min-h-[40px] px-4 py-2 rounded-md text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              workspaceTab === 'preview'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-700 hover:text-slate-950'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>3. Live A4 Paper Preview</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => handleLoadBoardPreset(false)}
          className="min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:text-slate-950 bg-slate-50 hover:bg-slate-100 border border-slate-200 inline-flex items-center gap-1.5 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset to Board Template</span>
        </button>
      </div>

      {/* TAB 1: BOARD & PAPER SETUP */}
      {workspaceTab === 'setup' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
            <h3 className="text-lg font-bold font-serif text-slate-900 border-b border-slate-100 pb-3">
              Select Punjab Board, Class &amp; Question Paper Type
            </h3>

            {/* 9 Punjab Boards Grid */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">
                Punjab Board (BISE):
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {PUNJAB_BOARDS_LIST.map((b) => (
                  <button
                    key={b.name}
                    type="button"
                    onClick={() => setBoardName(b.name)}
                    className={`min-h-[42px] px-3 py-2 rounded-xl text-xs font-bold border text-left transition-colors cursor-pointer ${
                      boardName === b.name
                        ? 'bg-emerald-900 text-white border-emerald-950'
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200'
                    }`}
                  >
                    <span className="block truncate">{b.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Class Level Selector */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">
                Class / Level (9th to 12th):
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {BOARD_CLASS_OPTIONS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleClassChange(c.id)}
                    className={`min-h-[44px] px-3 py-2 rounded-xl border text-left transition-colors cursor-pointer ${
                      classLevel === c.id
                        ? 'bg-emerald-900 text-white border-emerald-950'
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200'
                    }`}
                  >
                    <span className="block text-sm font-bold">{c.id} Class</span>
                    <span
                      className={`block text-[11px] ${
                        classLevel === c.id ? 'text-amber-300' : 'text-slate-500'
                      }`}
                    >
                      {c.streamLabel}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Subject & Medium & Shift */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Subject:</label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl font-semibold text-slate-900"
                >
                  {availableSubjects.map((sub) => (
                    <option key={sub} value={sub}>
                      {sub}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Medium:</label>
                <select
                  value={medium}
                  onChange={(e) => setMedium(e.target.value as PaperMedium)}
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl font-semibold text-slate-900"
                >
                  <option value="English Medium">English Medium</option>
                  <option value="Urdu / Bilingual">Urdu / Bilingual</option>
                  <option value="Urdu Medium (RTL)">Urdu Medium (RTL)</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Group / Shift:</label>
                <select
                  value={groupShift}
                  onChange={(e) =>
                    setGroupShift(
                      e.target.value as 'Group-I (Morning)' | 'Group-II (Evening)' | 'Test Series'
                    )
                  }
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl font-semibold text-slate-900"
                >
                  <option value="Group-I (Morning)">Group-I (Morning)</option>
                  <option value="Group-II (Evening)">Group-II (Evening)</option>
                  <option value="Test Series">Academy Test Series</option>
                </select>
              </div>
            </div>

            {/* Institute & Syllabus */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  School / College / Academy Name:
                </label>
                <input
                  type="text"
                  value={instituteName}
                  onChange={(e) => {
                    setInstituteName(e.target.value);
                    setPaper((prev) => ({ ...prev, instituteName: e.target.value }));
                  }}
                  placeholder="Enter your school or academy header"
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl font-medium text-slate-900"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Chapters / Syllabus Scope:
                </label>
                <input
                  type="text"
                  value={syllabusScope}
                  onChange={(e) => {
                    setSyllabusScope(e.target.value);
                    setPaper((prev) => ({ ...prev, syllabusScope: e.target.value }));
                  }}
                  placeholder="e.g. Chapters 1 to 4, or Full Book"
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl font-medium text-slate-900"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Paper Types & Actions */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
              <h3 className="text-lg font-bold font-serif text-slate-900 border-b border-slate-100 pb-3">
                Question Paper Format (All Types)
              </h3>

              <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1">
                {PAPER_TYPE_OPTIONS.map((pt) => (
                  <button
                    key={pt.id}
                    type="button"
                    onClick={() => setPaperType(pt.id)}
                    className={`w-full text-left p-3 rounded-xl border transition-colors cursor-pointer ${
                      paperType === pt.id
                        ? 'bg-emerald-50 border-emerald-700 text-slate-950'
                        : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800'
                    }`}
                  >
                    <div className="text-xs font-bold text-slate-900">{pt.label}</div>
                    <div className="text-[11px] text-slate-600 mt-0.5">{pt.desc}</div>
                  </button>
                ))}
              </div>

              <div className="text-xs">
                <label className="block font-bold text-slate-700 mb-1">
                  Question Standard / Difficulty:
                </label>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl font-semibold text-slate-900"
                >
                  <option value="Board Standard (PBCC + SLO)">Board Standard (PBCC + SLO)</option>
                  <option value="Conceptual / Analytical (SLO 2026)">
                    Conceptual / Analytical (SLO 2026)
                  </option>
                  <option value="Easy / Revision Test">Easy / Classroom Revision</option>
                  <option value="Challenging / Distinction Prep">
                    Challenging / Top-Position Prep
                  </option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => handleLoadBoardPreset(true)}
                  className="min-h-[44px] px-4 py-2.5 bg-emerald-800 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <BookOpen className="w-4 h-4 text-amber-300" />
                  <span>Build Board Preset</span>
                </button>

                <button
                  type="button"
                  disabled={generatingAi}
                  onClick={handleGenerateWithAi}
                  className="min-h-[44px] px-4 py-2.5 bg-amber-400 hover:bg-amber-300 disabled:opacity-60 text-slate-950 font-extrabold rounded-xl text-xs inline-flex items-center justify-center gap-1.5 border border-amber-500 cursor-pointer"
                >
                  {generatingAi ? (
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  ) : (
                    <Sparkles className="w-4 h-4" />
                  )}
                  <span>{generatingAi ? 'Generating...' : 'AI Generate Paper'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: INTERACTIVE QUESTION EDITOR */}
      {workspaceTab === 'editor' && (
        <div className="space-y-6">
          {/* Paper Meta Quick Edit */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Exam Title:</label>
              <input
                type="text"
                value={paper.examTitle}
                onChange={(e) => setPaper((p) => ({ ...p, examTitle: e.target.value }))}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg font-semibold"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Paper Code:</label>
              <input
                type="text"
                value={paper.paperCode}
                onChange={(e) => setPaper((p) => ({ ...p, paperCode: e.target.value }))}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg font-mono"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Objective Time:</label>
              <input
                type="text"
                value={paper.objectiveTime}
                onChange={(e) => setPaper((p) => ({ ...p, objectiveTime: e.target.value }))}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Subjective Time:</label>
              <input
                type="text"
                value={paper.subjectiveTime}
                onChange={(e) => setPaper((p) => ({ ...p, subjectiveTime: e.target.value }))}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg"
              />
            </div>
          </div>

          {/* Part-I MCQs Editor */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold font-serif text-slate-900">
                  Part - I: Multiple Choice Questions ({paper.mcqs.length} MCQs)
                </h3>
                <p className="text-xs text-slate-500">
                  Add, reorder, or customize A/B/C/D options and mark the right answer for the Teacher Key.
                </p>
              </div>
              <button
                type="button"
                onClick={addMcq}
                className="min-h-[40px] px-3.5 py-2 bg-emerald-800 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add MCQ</span>
              </button>
            </div>

            {paper.mcqs.length === 0 ? (
              <p className="text-xs text-slate-500 py-4 text-center">
                No MCQs in this paper format. Click "Add MCQ" to include an Objective section.
              </p>
            ) : (
              <div className="space-y-3">
                {paper.mcqs.map((mcq, idx) => (
                  <div
                    key={mcq.id}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5 text-xs"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-mono font-bold text-slate-800 pt-2">#{idx + 1}</span>
                      <input
                        type="text"
                        dir={isUrduScript ? 'rtl' : 'ltr'}
                        value={mcq.question}
                        onChange={(e) => updateMcq(mcq.id, { question: e.target.value })}
                        className="flex-1 px-3 py-2 bg-white border border-slate-300 rounded-lg font-semibold text-slate-900"
                      />
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => moveMcq(idx, -1)}
                          className="p-2 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 cursor-pointer"
                          title="Move up"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveMcq(idx, 1)}
                          className="p-2 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 cursor-pointer"
                          title="Move down"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeMcq(mcq.id)}
                          className="p-2 rounded-lg bg-white border border-rose-200 hover:bg-rose-50 text-rose-700 cursor-pointer"
                          title="Delete MCQ"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 pl-6">
                      {(['A', 'B', 'C', 'D'] as const).map((letter, oi) => (
                        <div key={letter} className="flex items-center gap-1.5">
                          <input
                            type="radio"
                            name={`correct_${mcq.id}`}
                            checked={mcq.correctIndex === oi}
                            onChange={() =>
                              updateMcq(mcq.id, { correctIndex: oi as 0 | 1 | 2 | 3 })
                            }
                            title={`Mark Option ${letter} as correct answer`}
                          />
                          <span className="font-bold text-slate-700">{letter})</span>
                          <input
                            type="text"
                            dir={isUrduScript ? 'rtl' : 'ltr'}
                            value={mcq.options[oi]}
                            onChange={(e) => {
                              const nextOpts = [...mcq.options] as [
                                string,
                                string,
                                string,
                                string
                              ];
                              nextOpts[oi] = e.target.value;
                              updateMcq(mcq.id, { options: nextOpts });
                            }}
                            className={`flex-1 px-2 py-1.5 rounded-lg border text-xs ${
                              mcq.correctIndex === oi
                                ? 'bg-emerald-50 border-emerald-400 font-semibold text-emerald-950'
                                : 'bg-white border-slate-300 text-slate-800'
                            }`}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Part-II Short Question Groups Editor */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold font-serif text-slate-900">
                  Part - II Section I: Short Questions ({paper.shortGroups.length} Groups)
                </h3>
                <p className="text-xs text-slate-500">
                  Configure PBCC question groups (Q.2, Q.3, Q.4) with required attempt counts and marks per question.
                </p>
              </div>
              <button
                type="button"
                onClick={addShortGroup}
                className="min-h-[40px] px-3.5 py-2 bg-emerald-800 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Short Group</span>
              </button>
            </div>

            {paper.shortGroups.map((grp) => (
              <div
                key={grp.id}
                className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3 text-xs"
              >
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-end">
                  <div className="sm:col-span-2">
                    <label className="block font-bold text-slate-700 mb-1">Group #</label>
                    <input
                      type="text"
                      value={grp.questionNumber}
                      onChange={(e) =>
                        updateShortGroup(grp.id, { questionNumber: e.target.value })
                      }
                      className="w-full px-2.5 py-2 bg-white border border-slate-300 rounded-lg font-bold"
                    />
                  </div>
                  <div className="sm:col-span-5">
                    <label className="block font-bold text-slate-700 mb-1">Instruction</label>
                    <input
                      type="text"
                      dir={isUrduScript ? 'rtl' : 'ltr'}
                      value={grp.instruction}
                      onChange={(e) =>
                        updateShortGroup(grp.id, { instruction: e.target.value })
                      }
                      className="w-full px-2.5 py-2 bg-white border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block font-bold text-slate-700 mb-1">Attempt Any</label>
                    <input
                      type="number"
                      min={1}
                      max={20}
                      value={grp.attemptCount}
                      onChange={(e) =>
                        updateShortGroup(grp.id, {
                          attemptCount: Math.max(1, Number(e.target.value) || 1),
                        })
                      }
                      className="w-full px-2.5 py-2 bg-white border border-slate-300 rounded-lg font-mono"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block font-bold text-slate-700 mb-1">Marks Each</label>
                    <input
                      type="number"
                      min={1}
                      max={10}
                      value={grp.marksPerQuestion}
                      onChange={(e) =>
                        updateShortGroup(grp.id, {
                          marksPerQuestion: Math.max(1, Number(e.target.value) || 2),
                        })
                      }
                      className="w-full px-2.5 py-2 bg-white border border-slate-300 rounded-lg font-mono"
                    />
                  </div>
                  <div className="sm:col-span-1 flex justify-end">
                    <button
                      type="button"
                      onClick={() =>
                        setPaper((prev) => ({
                          ...prev,
                          shortGroups: prev.shortGroups.filter((g) => g.id !== grp.id),
                        }))
                      }
                      className="p-2 rounded-lg bg-white border border-rose-200 hover:bg-rose-50 text-rose-700 cursor-pointer"
                      title="Delete this question group"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="space-y-2 pt-1">
                  {grp.questions.map((q, qi) => (
                    <div key={q.id} className="flex items-center gap-2">
                      <span className="font-mono font-bold text-slate-600 w-7">({qi + 1})</span>
                      <input
                        type="text"
                        dir={isUrduScript ? 'rtl' : 'ltr'}
                        value={q.text}
                        onChange={(e) =>
                          updateShortQuestionText(grp.id, q.id, { text: e.target.value })
                        }
                        className="flex-1 px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-slate-900"
                      />
                      <button
                        type="button"
                        onClick={() => removeShortQuestionFromGroup(grp.id, q.id)}
                        className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer"
                        title="Remove question"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => addShortQuestionToGroup(grp.id)}
                    className="mt-1 inline-flex items-center gap-1 text-emerald-800 hover:text-emerald-950 font-bold text-xs px-2.5 py-1.5 rounded-lg hover:bg-emerald-50 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Question to {grp.questionNumber}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Part-II Long / Essay / Practical Questions Editor */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold font-serif text-slate-900">
                  Part - II Section II: Long / Essay / Practical Questions ({paper.longQuestions.length})
                </h3>
                <div className="flex items-center gap-2 mt-1 text-xs text-slate-600">
                  <span>Questions student must attempt:</span>
                  <input
                    type="number"
                    min={0}
                    max={Math.max(1, paper.longQuestions.length)}
                    value={paper.longAttemptRequired}
                    onChange={(e) =>
                      setPaper((p) => ({
                        ...p,
                        longAttemptRequired: Math.max(0, Number(e.target.value) || 0),
                      }))
                    }
                    className="w-16 px-2 py-1 bg-slate-50 border border-slate-300 rounded font-mono font-bold text-center"
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={addLongQuestion}
                className="min-h-[40px] px-3.5 py-2 bg-emerald-800 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Long Question</span>
              </button>
            </div>

            <div className="space-y-3">
              {paper.longQuestions.map((lq) => (
                <div
                  key={lq.id}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <input
                      type="text"
                      value={lq.questionNumber}
                      onChange={(e) =>
                        updateLongQuestion(lq.id, { questionNumber: e.target.value })
                      }
                      className="w-28 px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg font-bold"
                    />
                    <span className="text-xs font-mono font-bold text-slate-700">
                      Total: {(Number(lq.partAMarks) || 0) + (Number(lq.partBMarks) || 0)} Marks
                    </span>
                    <button
                      type="button"
                      onClick={() => removeLongQuestion(lq.id)}
                      className="p-1.5 rounded-lg text-rose-700 hover:bg-rose-50 border border-rose-200 bg-white cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-start gap-2">
                    <span className="font-bold pt-2 w-12">Part (a)</span>
                    <textarea
                      rows={2}
                      dir={isUrduScript ? 'rtl' : 'ltr'}
                      value={lq.partA}
                      onChange={(e) => updateLongQuestion(lq.id, { partA: e.target.value })}
                      className="flex-1 px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-slate-900"
                    />
                    <div className="w-20">
                      <label className="block text-[10px] font-bold text-slate-500">Marks</label>
                      <input
                        type="number"
                        min={1}
                        max={25}
                        value={lq.partAMarks}
                        onChange={(e) =>
                          updateLongQuestion(lq.id, {
                            partAMarks: Math.max(1, Number(e.target.value) || 4),
                          })
                        }
                        className="w-full px-2 py-1.5 bg-white border border-slate-300 rounded-lg font-mono text-center"
                      />
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <span className="font-bold pt-2 w-12">Part (b)</span>
                    <textarea
                      rows={2}
                      dir={isUrduScript ? 'rtl' : 'ltr'}
                      value={lq.partB}
                      placeholder="Optional Part (b) numerical or sub-question"
                      onChange={(e) => updateLongQuestion(lq.id, { partB: e.target.value })}
                      className="flex-1 px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-slate-900"
                    />
                    <div className="w-20">
                      <label className="block text-[10px] font-bold text-slate-500">Marks</label>
                      <input
                        type="number"
                        min={0}
                        max={25}
                        value={lq.partBMarks}
                        onChange={(e) =>
                          updateLongQuestion(lq.id, {
                            partBMarks: Math.max(0, Number(e.target.value) || 0),
                          })
                        }
                        className="w-full px-2 py-1.5 bg-white border border-slate-300 rounded-lg font-mono text-center"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: LIVE A4 PRINT PREVIEW */}
      {workspaceTab === 'preview' && (
        <div className="space-y-4">
          {/* Print Layout Controls */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-4 text-xs">
            <div className="flex flex-wrap items-center gap-4">
              <label className="inline-flex items-center gap-2 font-semibold text-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={renderOptions.mcqColumns === 2}
                  onChange={(e) =>
                    setRenderOptions((o) => ({ ...o, mcqColumns: e.target.checked ? 2 : 1 }))
                  }
                />
                <span>2-Column Compact MCQs</span>
              </label>

              <label className="inline-flex items-center gap-2 font-semibold text-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={renderOptions.includeBubbleSheet}
                  onChange={(e) =>
                    setRenderOptions((o) => ({ ...o, includeBubbleSheet: e.target.checked }))
                  }
                />
                <span>OMR Bubble Sheet</span>
              </label>

              <label className="inline-flex items-center gap-2 font-semibold text-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={renderOptions.includeAnswerKey}
                  onChange={(e) =>
                    setRenderOptions((o) => ({ ...o, includeAnswerKey: e.target.checked }))
                  }
                />
                <span>Include Answer Key Page</span>
              </label>

              <label className="inline-flex items-center gap-2 font-semibold text-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={renderOptions.showHeaderRollSlip}
                  onChange={(e) =>
                    setRenderOptions((o) => ({ ...o, showHeaderRollSlip: e.target.checked }))
                  }
                />
                <span>Roll No &amp; Name Line</span>
              </label>
            </div>

            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-600">Font Size:</span>
              {([10, 11, 12] as const).map((pt) => (
                <button
                  key={pt}
                  type="button"
                  onClick={() => setRenderOptions((o) => ({ ...o, fontSizePt: pt }))}
                  className={`px-2.5 py-1 rounded font-bold border cursor-pointer ${
                    renderOptions.fontSizePt === pt
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 text-slate-700 border-slate-300'
                  }`}
                >
                  {pt}pt
                </button>
              ))}
            </div>
          </div>

          {isUrduScript && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5 text-xs text-amber-950 font-medium">
              Urdu / Islamiat Script Detected: Use <strong>Print A4 / Save PDF</strong> or{' '}
              <strong>MS Word (.doc)</strong> for crisp right-to-left Urdu rendering on Windows 7 &amp; modern browsers.
            </div>
          )}

          {/* Crisp A4 Paper Sheet Simulation */}
          <div
            dir={paper.medium === 'Urdu Medium (RTL)' ? 'rtl' : 'ltr'}
            className="bg-white border-2 border-slate-900 rounded-lg p-5 sm:p-8 max-w-4xl mx-auto shadow-sm text-slate-950 font-serif space-y-5"
          >
            {/* Header Block */}
            <div className="text-center border-b-2 border-slate-900 pb-3 space-y-1">
              <div className="text-lg sm:text-xl font-bold uppercase tracking-wide">
                {paper.instituteName}
              </div>
              <div className="text-sm sm:text-base font-bold text-slate-800">
                {paper.boardName} — Class {paper.classLevel} | {paper.subject} ({paper.examTitle})
              </div>
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs pt-2 border-t border-dashed border-slate-400 font-sans">
                <span>
                  <strong>Syllabus:</strong> {paper.syllabusScope}
                </span>
                <span>
                  <strong>Shift:</strong> {paper.groupShift}
                </span>
                <span>
                  <strong>Session:</strong> {paper.sessionYear}
                </span>
                <span className="font-mono">
                  <strong>Code:</strong> {paper.paperCode}
                </span>
                <span className="font-mono font-bold">
                  <strong>Total Marks:</strong> {marksSummary.grandTotal}
                </span>
              </div>
            </div>

            {renderOptions.showHeaderRollSlip && (
              <div className="border border-slate-800 bg-slate-50 px-4 py-2 flex flex-wrap justify-between gap-3 text-xs font-sans">
                <span>
                  <strong>Student Name:</strong> __________________________
                </span>
                <span>
                  <strong>Roll No:</strong> _______________
                </span>
                <span>
                  <strong>Date:</strong> ____________
                </span>
              </div>
            )}

            {/* Part I Objective */}
            {paper.mcqs.length > 0 && (
              <div className="space-y-3">
                <div className="bg-slate-900 text-white text-center font-bold text-xs sm:text-sm py-1.5 px-3 font-sans">
                  PART - I (OBJECTIVE TYPE) | Time: {paper.objectiveTime} | Marks:{' '}
                  {marksSummary.objectiveMarks}
                </div>

                <div
                  className={`grid gap-3 text-xs sm:text-sm ${
                    renderOptions.mcqColumns === 2 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
                  }`}
                >
                  {paper.mcqs.map((m, idx) => (
                    <div key={m.id} className="border-b border-dotted border-slate-300 pb-2">
                      <div className="font-semibold">
                        {idx + 1}. {m.question}
                      </div>
                      <div className="grid grid-cols-2 gap-x-3 gap-y-0.5 pt-1 text-xs text-slate-800">
                        {(['A', 'B', 'C', 'D'] as const).map((lt, oi) => (
                          <div key={lt}>
                            <strong>({lt})</strong> {m.options[oi]}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {renderOptions.includeBubbleSheet && (
                  <div className="border border-slate-800 p-3 space-y-2 font-sans">
                    <div className="text-[11px] font-bold uppercase text-slate-800">
                      OMR / Bubble Sheet (Fill only one circle per question)
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2 text-[11px]">
                      {paper.mcqs.map((m, i) => (
                        <div key={m.id} className="flex items-center gap-1 tabular-nums">
                          <span className="font-bold w-6">{i + 1}.</span>
                          {['A', 'B', 'C', 'D'].map((b) => (
                            <span
                              key={b}
                              className="w-4 h-4 rounded-full border border-slate-800 inline-flex items-center justify-center text-[9px] font-bold"
                            >
                              {b}
                            </span>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Part II Subjective */}
            {(paper.shortGroups.length > 0 || paper.longQuestions.length > 0) && (
              <div className="space-y-4">
                <div className="bg-slate-900 text-white text-center font-bold text-xs sm:text-sm py-1.5 px-3 font-sans">
                  PART - II (SUBJECTIVE TYPE) | Time: {paper.subjectiveTime} | Marks:{' '}
                  {marksSummary.subjectiveMarks}
                </div>

                {paper.shortGroups.map((grp) => {
                  const grpTotal =
                    Math.min(grp.attemptCount, grp.questions.length) * grp.marksPerQuestion;
                  return (
                    <div key={grp.id} className="space-y-2">
                      <div className="flex items-baseline justify-between gap-3 border-b border-slate-800 pb-1 text-xs sm:text-sm font-bold">
                        <span>
                          {grp.questionNumber}: {grp.instruction}
                        </span>
                        <span className="whitespace-nowrap font-mono">
                          ({grp.attemptCount} × {grp.marksPerQuestion} = {grpTotal})
                        </span>
                      </div>
                      <div className="space-y-1 text-xs sm:text-sm">
                        {grp.questions.map((q, qi) => (
                          <div key={q.id}>
                            <strong>({qi + 1})</strong> {q.text}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}

                {paper.longQuestions.length > 0 && (
                  <div className="space-y-3 pt-2">
                    <div className="bg-slate-100 border border-slate-800 px-3 py-1.5 text-xs font-bold font-sans">
                      {paper.longNoteInstruction}
                    </div>
                    {paper.longQuestions.map((lq) => (
                      <div
                        key={lq.id}
                        className="border-b border-dotted border-slate-300 pb-2 text-xs sm:text-sm space-y-1"
                      >
                        <div className="flex justify-between gap-3">
                          <div>
                            <strong>{lq.questionNumber} (a):</strong> {lq.partA}
                          </div>
                          <span className="font-mono font-bold whitespace-nowrap">
                            ({lq.partAMarks})
                          </span>
                        </div>
                        {lq.partB && lq.partB.trim() && (
                          <div className="flex justify-between gap-3 pl-6">
                            <div>
                              <strong>(b):</strong> {lq.partB}
                            </div>
                            <span className="font-mono font-bold whitespace-nowrap">
                              ({lq.partBMarks})
                            </span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Answer Key Preview */}
            {renderOptions.includeAnswerKey && paper.mcqs.length > 0 && (
              <div className="pt-4 border-t-2 border-dashed border-slate-400 space-y-2 font-sans">
                <div className="text-xs font-bold uppercase text-slate-800">
                  Teacher Answer Key (Attached on Separate Print Page)
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  {paper.mcqs.map((m, idx) => (
                    <div key={m.id} className="bg-slate-50 border border-slate-200 px-2.5 py-1.5 rounded">
                      <strong>Q{idx + 1}:</strong> ({['A', 'B', 'C', 'D'][m.correctIndex]}){' '}
                      {m.options[m.correctIndex]}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

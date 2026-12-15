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
  SYLLABUS_MODE_OPTIONS,
  SUBJECTS_BY_CLASS,
  PunjabBoardName,
  BoardClassLevel,
  QuestionPaperType,
  SyllabusMode,
  PaperMedium,
  GeneratedPaperData,
  McqItem,
  ShortQuestionGroup,
  LongQuestionItem,
  getChaptersForSubject,
  computeSyllabusScopeLabel,
  buildPresetBoardPaper,
} from '../data/punjabPaperBank';
import {
  PaperRenderOptions,
  computePaperMarksSummary,
  printPunjabPaper,
  downloadPunjabPaperWord,
  downloadPunjabPaperPDF,
} from '../utils/punjabPaperExports';

const STORAGE_KEY = 'educare_punjab_paper_draft_v3';

type WorkspaceTab = 'setup' | 'editor' | 'preview';

function getDefaultChaptersForMode(
  mode: SyllabusMode,
  allChapters: string[]
): string[] {
  if (allChapters.length === 0) return [];
  const half = Math.ceil(allChapters.length / 2);
  if (mode === 'full-book') return [...allChapters];
  if (mode === 'half-book-1') return allChapters.slice(0, half);
  if (mode === 'half-book-2') return allChapters.slice(half);
  if (mode === 'two-chapter') return allChapters.slice(0, Math.min(2, allChapters.length));
  if (mode === 'chapter-wise') return [allChapters[0]];
  if (mode === 'smart-syllabus') {
    // Authentic ALP Smart Syllabus selects core representative chapters (~65%)
    return allChapters.filter((_, idx) => idx % 3 !== 2);
  }
  return [];
}

function loadInitialPaperDraft(): GeneratedPaperData {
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
  const initChapters = getChaptersForSubject('9th', 'Mathematics (Science)');
  return buildPresetBoardPaper({
    boardName: 'BISE Sargodha',
    instituteName: 'Educare Help Desk Model Test Academy',
    classLevel: '9th',
    subject: 'Mathematics (Science)',
    paperType: 'full-board',
    syllabusMode: 'full-book',
    selectedChapters: initChapters,
    medium: 'Both (Urdu & English)',
    syllabusScope: 'Full Book (100% Complete PCTB Curriculum)',
    groupShift: 'Group-I (Morning)',
  });
}

export interface PaperMakerLaunchPreset {
  classLevel: BoardClassLevel;
  subject: string;
  syllabusMode: SyllabusMode;
  paperType: QuestionPaperType;
  nonce?: number;
}

interface PunjabPaperMakerProps {
  initialPreset?: PaperMakerLaunchPreset | null;
}

export const PunjabPaperMaker: React.FC<PunjabPaperMakerProps> = ({ initialPreset }) => {
  const [workspaceTab, setWorkspaceTab] = useState<WorkspaceTab>('setup');
  const [paper, setPaper] = useState<GeneratedPaperData>(() => loadInitialPaperDraft());

  // Paper Configuration (initialized in sync with active paper draft)
  const [boardName, setBoardName] = useState<PunjabBoardName>(() => paper.boardName || 'BISE Sargodha');
  const [classLevel, setClassLevel] = useState<BoardClassLevel>(() => paper.classLevel || '9th');
  const [subject, setSubject] = useState<string>(() => paper.subject || 'Mathematics (Science)');
  const [paperType, setPaperType] = useState<QuestionPaperType>(() => paper.paperType || 'full-board');
  const [syllabusMode, setSyllabusMode] = useState<SyllabusMode>(() => paper.syllabusMode || 'full-book');
  const [selectedChapters, setSelectedChapters] = useState<string[]>(() =>
    Array.isArray(paper.selectedChapters) && paper.selectedChapters.length > 0
      ? paper.selectedChapters
      : getChaptersForSubject(paper.classLevel || '9th', paper.subject || 'Mathematics (Science)')
  );
  const [medium, setMedium] = useState<PaperMedium>(() => paper.medium || 'Both (Urdu & English)');
  const [instituteName, setInstituteName] = useState<string>(
    () => paper.instituteName || 'Educare Help Desk Model Test Academy'
  );
  const [syllabusScope, setSyllabusScope] = useState<string>(
    () => paper.syllabusScope || 'Full Book (100% Complete PCTB Curriculum)'
  );
  const [groupShift, setGroupShift] = useState<
    'Group-I (Morning)' | 'Group-II (Evening)' | 'Test Series'
  >(() => paper.groupShift || 'Group-I (Morning)');
  const [difficulty, setDifficulty] = useState<string>('Board Standard (PBCC + SLO)');

  // Render Options
  const [renderOptions, setRenderOptions] = useState<PaperRenderOptions>({
    mcqColumns: 2,
    includeBubbleSheet: true,
    includeAnswerKey: true,
    showHeaderRollSlip: true,
    fontSizePt: 11,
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

  // Apply external preset launched from Test Session & Date Sheet portal
  useEffect(() => {
    if (!initialPreset) return;
    const validClass = initialPreset.classLevel;
    const validList = SUBJECTS_BY_CLASS[validClass] || [];
    const nextSubject = validList.includes(initialPreset.subject)
      ? initialPreset.subject
      : validList[0] || 'Physics';
    const nextMode = initialPreset.syllabusMode;
    const nextType = initialPreset.paperType;
    const allChapters = getChaptersForSubject(validClass, nextSubject);
    const nextChapters = getDefaultChaptersForMode(nextMode, allChapters);
    const nextScope = computeSyllabusScopeLabel(
      nextMode,
      nextChapters,
      'Full Book (100% Complete PCTB Curriculum)'
    );

    setClassLevel(validClass);
    setSubject(nextSubject);
    setSyllabusMode(nextMode);
    setPaperType(nextType);
    setSelectedChapters(nextChapters);
    setSyllabusScope(nextScope);
    setWorkspaceTab('preview');

    const built = buildPresetBoardPaper({
      boardName,
      instituteName,
      classLevel: validClass,
      subject: nextSubject,
      paperType: nextType,
      syllabusMode: nextMode,
      selectedChapters: nextChapters,
      medium,
      syllabusScope: nextScope,
      groupShift,
    });
    setPaper(built);
    setStatusNotice(`Loaded Class ${validClass} ${nextSubject} (${nextScope}) from Test Session.`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialPreset?.nonce]);

  // Keep subject valid when switching class level
  const availableSubjects = useMemo(() => SUBJECTS_BY_CLASS[classLevel], [classLevel]);
  const availableChapters = useMemo(
    () => getChaptersForSubject(classLevel, subject),
    [classLevel, subject]
  );

  const rebuildPaperFromConfig = (overrides: {
    boardName?: PunjabBoardName;
    classLevel?: BoardClassLevel;
    subject?: string;
    paperType?: QuestionPaperType;
    syllabusMode?: SyllabusMode;
    selectedChapters?: string[];
    medium?: PaperMedium;
    syllabusScope?: string;
    groupShift?: 'Group-I (Morning)' | 'Group-II (Evening)' | 'Test Series';
  }) => {
    const nextBoard = overrides.boardName ?? boardName;
    const nextClass = overrides.classLevel ?? classLevel;
    const nextSubj = overrides.subject ?? subject;
    const nextType = overrides.paperType ?? paperType;
    const nextMode = overrides.syllabusMode ?? syllabusMode;
    const nextCh = overrides.selectedChapters ?? selectedChapters;
    const nextMed = overrides.medium ?? medium;
    const nextScope = overrides.syllabusScope ?? syllabusScope;
    const nextShift = overrides.groupShift ?? groupShift;

    const built = buildPresetBoardPaper({
      boardName: nextBoard,
      instituteName,
      classLevel: nextClass,
      subject: nextSubj,
      paperType: nextType,
      syllabusMode: nextMode,
      selectedChapters: nextCh,
      medium: nextMed,
      syllabusScope: nextScope,
      groupShift: nextShift,
    });
    setPaper(built);
  };

  const handleBoardChange = (nextBoard: PunjabBoardName) => {
    setBoardName(nextBoard);
    setPaper((prev) => ({ ...prev, boardName: nextBoard }));
  };

  const handleClassChange = (nextClass: BoardClassLevel) => {
    setClassLevel(nextClass);
    const list = SUBJECTS_BY_CLASS[nextClass];
    let nextSubj = list.includes(subject) ? subject : list[0];
    if (!list.includes(subject) && subject.toLowerCase().startsWith('mathematics')) {
      const mathMatch = list.find((item) => item.toLowerCase().startsWith('mathematics'));
      if (mathMatch) nextSubj = mathMatch;
    }
    setSubject(nextSubj);
    const chList = getChaptersForSubject(nextClass, nextSubj);
    const nextSel = getDefaultChaptersForMode(syllabusMode, chList);
    setSelectedChapters(nextSel);
    const nextLabel = computeSyllabusScopeLabel(syllabusMode, nextSel, syllabusScope);
    setSyllabusScope(nextLabel);
    rebuildPaperFromConfig({
      classLevel: nextClass,
      subject: nextSubj,
      selectedChapters: nextSel,
      syllabusScope: nextLabel,
    });
  };

  const handleSubjectChange = (nextSubj: string) => {
    setSubject(nextSubj);
    const chList = getChaptersForSubject(classLevel, nextSubj);
    const nextSel = getDefaultChaptersForMode(syllabusMode, chList);
    setSelectedChapters(nextSel);
    const nextLabel = computeSyllabusScopeLabel(syllabusMode, nextSel, syllabusScope);
    setSyllabusScope(nextLabel);
    rebuildPaperFromConfig({
      subject: nextSubj,
      selectedChapters: nextSel,
      syllabusScope: nextLabel,
    });
    showTempStatus(`Loaded Class ${classLevel} ${nextSubj} paper.`);
  };

  const handleMediumChange = (nextMedium: PaperMedium) => {
    setMedium(nextMedium);
    rebuildPaperFromConfig({ medium: nextMedium });
  };

  const handlePaperTypeChange = (nextType: QuestionPaperType) => {
    setPaperType(nextType);
    rebuildPaperFromConfig({ paperType: nextType });
  };

  const handleSyllabusModeChange = (nextMode: SyllabusMode) => {
    setSyllabusMode(nextMode);
    let nextType = paperType;
    if (nextMode === 'half-book-1' || nextMode === 'half-book-2') {
      nextType = 'half-book';
      setPaperType('half-book');
    } else if (nextMode === 'chapter-wise' || nextMode === 'two-chapter') {
      nextType = 'chapter-test';
      setPaperType('chapter-test');
    } else if (nextMode === 'full-book') {
      nextType = 'full-board';
      setPaperType('full-board');
    }
    const chList = getChaptersForSubject(classLevel, subject);
    const nextSel = getDefaultChaptersForMode(nextMode, chList);
    setSelectedChapters(nextSel);
    const nextLabel = computeSyllabusScopeLabel(nextMode, nextSel, syllabusScope);
    setSyllabusScope(nextLabel);
    rebuildPaperFromConfig({
      syllabusMode: nextMode,
      paperType: nextType,
      selectedChapters: nextSel,
      syllabusScope: nextLabel,
    });
  };

  const toggleChapter = (chapterTitle: string) => {
    const exists = selectedChapters.includes(chapterTitle);
    const nextSel = exists
      ? selectedChapters.filter((c) => c !== chapterTitle)
      : [...selectedChapters, chapterTitle];
    setSelectedChapters(nextSel);
    const nextLabel = computeSyllabusScopeLabel(syllabusMode, nextSel, syllabusScope);
    setSyllabusScope(nextLabel);
    rebuildPaperFromConfig({
      selectedChapters: nextSel,
      syllabusScope: nextLabel,
    });
  };

  const marksSummary = useMemo(() => computePaperMarksSummary(paper), [paper]);

  const isPureUrdu = paper.medium === 'Urdu Medium (RTL)';
  const isDualMedium = paper.medium === 'Both (Urdu & English)';
  const hasAnyUrdu =
    isPureUrdu ||
    isDualMedium ||
    /[\u0600-\u06FF]/.test(
      `${paper.subject} ${paper.mcqs[0]?.question || ''} ${
        paper.mcqs[0]?.questionUrdu || ''
      } ${paper.shortGroups[0]?.questions[0]?.textUrdu || ''}`
    );

  const showTempStatus = (msg: string) => {
    setStatusNotice(msg);
    setTimeout(() => {
      setStatusNotice((prev) => (prev === msg ? '' : prev));
    }, 4500);
  };

  // Load curated instant PBCC/PCTB board preset
  const handleLoadBoardPreset = (goToPreview = false) => {
    const computedScope =
      syllabusMode === 'custom-topic'
        ? syllabusScope
        : computeSyllabusScopeLabel(syllabusMode, selectedChapters, syllabusScope);

    const built = buildPresetBoardPaper({
      boardName,
      instituteName,
      classLevel,
      subject,
      paperType,
      syllabusMode,
      selectedChapters,
      medium,
      syllabusScope: computedScope,
      groupShift,
    });
    setPaper(built);
    showTempStatus(
      `Loaded ${boardName} Class ${classLevel} ${subject} (${built.medium}) template.`
    );
    if (goToPreview) {
      setWorkspaceTab('preview');
    }
  };

  // Call backend AI generator (with seamless fallback to PBCC preset)
  const handleGenerateWithAi = async () => {
    setGeneratingAi(true);
    setStatusNotice('');

    const computedScope =
      syllabusMode === 'custom-topic'
        ? syllabusScope
        : computeSyllabusScopeLabel(syllabusMode, selectedChapters, syllabusScope);

    const basePreset = buildPresetBoardPaper({
      boardName,
      instituteName,
      classLevel,
      subject,
      paperType,
      syllabusMode,
      selectedChapters,
      medium,
      syllabusScope: computedScope,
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
          syllabusMode,
          selectedChapters,
          medium,
          syllabusScope: computedScope,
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

        const nextMcqs: McqItem[] =
          Array.isArray(aiData.mcqs) && aiData.mcqs.length > 0
            ? aiData.mcqs.map((m: any, idx: number) => ({
                id: uid('mcq', idx),
                question: String(m.question || ''),
                questionUrdu: m.questionUrdu ? String(m.questionUrdu) : undefined,
                options: [
                  String(m.options?.[0] ?? 'Option A'),
                  String(m.options?.[1] ?? 'Option B'),
                  String(m.options?.[2] ?? 'Option C'),
                  String(m.options?.[3] ?? 'Option D'),
                ] as [string, string, string, string],
                optionsUrdu: Array.isArray(m.optionsUrdu) && m.optionsUrdu.length === 4
                  ? ([
                      String(m.optionsUrdu[0] ?? ''),
                      String(m.optionsUrdu[1] ?? ''),
                      String(m.optionsUrdu[2] ?? ''),
                      String(m.optionsUrdu[3] ?? ''),
                    ] as [string, string, string, string])
                  : undefined,
                correctIndex: ([0, 1, 2, 3].includes(Number(m.correctIndex))
                  ? Number(m.correctIndex)
                  : 0) as 0 | 1 | 2 | 3,
                chapter: String(m.chapter || selectedChapters[idx % Math.max(1, selectedChapters.length)] || ''),
              }))
            : basePreset.mcqs;

        const nextShortGroups: ShortQuestionGroup[] =
          Array.isArray(aiData.shortGroups) && aiData.shortGroups.length > 0
            ? aiData.shortGroups.map((g: any, gIdx: number) => ({
                id: uid('sg', gIdx),
                questionNumber: String(g.questionNumber || `Q.${gIdx + 2}`),
                instruction: String(g.instruction || 'Write short answers to any FIVE questions.'),
                instructionUrdu: g.instructionUrdu ? String(g.instructionUrdu) : undefined,
                attemptCount: Math.max(1, Number(g.attemptCount) || 5),
                marksPerQuestion: Math.max(1, Number(g.marksPerQuestion) || 2),
                questions: Array.isArray(g.questions)
                  ? g.questions.map((q: any, qIdx: number) => ({
                      id: uid(`sq_${gIdx}`, qIdx),
                      text: String(q.text || ''),
                      textUrdu: q.textUrdu ? String(q.textUrdu) : undefined,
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
                  partAUrdu: lq.partAUrdu ? String(lq.partAUrdu) : undefined,
                  partAMarks: aMarks,
                  partB: bText,
                  partBUrdu: lq.partBUrdu ? String(lq.partBUrdu) : undefined,
                  partBMarks: bMarks,
                };
              })
            : basePreset.longQuestions;

        setPaper({
          ...basePreset,
          mcqs:
            paperType === 'short-questions' ||
            paperType === 'long-essay' ||
            paperType === 'practical-viva'
              ? []
              : nextMcqs,
          shortGroups:
            paperType === 'objective-mcq' ||
            paperType === 'long-essay' ||
            paperType === 'practical-viva'
              ? []
              : nextShortGroups,
          longQuestions:
            paperType === 'objective-mcq' || paperType === 'short-questions' ? [] : nextLongs,
        });
        showTempStatus(
          `AI generated ${boardName} Class ${classLevel} ${subject} (${basePreset.medium}) question paper!`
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
      questionUrdu: isDualMedium || isPureUrdu ? 'یہاں نیا سوال تحریر کریں:' : undefined,
      options: ['Option A', 'Option B', 'Option C', 'Option D'],
      optionsUrdu:
        isDualMedium || isPureUrdu ? ['آپشن A', 'آپشن B', 'آپشن C', 'آپشن D'] : undefined,
      correctIndex: 0,
      chapter: selectedChapters[0] || '',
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
      instructionUrdu: 'کوئی سے پانچ (5) سوالات کے مختصر جوابات تحریر کریں۔',
      attemptCount: 5,
      marksPerQuestion: 2,
      questions: [
        {
          id: `sq_${Date.now()}_1`,
          text: 'Enter short question 1 here.',
          textUrdu: isDualMedium || isPureUrdu ? 'مختصر سوال 1 یہاں تحریر کریں۔' : undefined,
          answerHint: '',
        },
        {
          id: `sq_${Date.now()}_2`,
          text: 'Enter short question 2 here.',
          textUrdu: isDualMedium || isPureUrdu ? 'مختصر سوال 2 یہاں تحریر کریں۔' : undefined,
          answerHint: '',
        },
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
                {
                  id: `sq_${Date.now()}`,
                  text: 'New short question:',
                  textUrdu: isDualMedium || isPureUrdu ? 'نیا مختصر سوال:' : undefined,
                  answerHint: '',
                },
              ],
            }
          : g
      ),
    }));
  };

  const updateShortQuestionText = (
    groupId: string,
    qId: string,
    patch: { text?: string; textUrdu?: string; answerHint?: string }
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
      partAUrdu:
        isDualMedium || isPureUrdu ? 'متعلقہ اصول / نظریے کی تفصیلی وضاحت کریں۔' : undefined,
      partAMarks: 4,
      partB: 'Solve the related numerical / analytical problem.',
      partBUrdu:
        isDualMedium || isPureUrdu ? 'متعلقہ عددی سوال / مسئلہ حل کریں۔' : undefined,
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
              All 9 Punjab Boards (PBCC) · Classes 9th, 10th, 11th &amp; 12th · Urdu &amp; English Medium
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-white">
              Punjab Boards Question Paper Maker
            </h2>
            <p className="text-emerald-100 text-xs sm:text-sm leading-relaxed">
              Generate printable bilingual (Urdu + English), English-only, or Urdu-only papers — supporting Full Book, Smart Syllabus (ALP), Half Book, and Chapter-Wise tests for all 9 Punjab BISE boards.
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
            <span className="text-amber-200">{paper.medium}</span>
            <span aria-hidden="true">·</span>
            <span>MCQs: {paper.mcqs.length} ({marksSummary.objectiveMarks}m)</span>
            <span aria-hidden="true">·</span>
            <span>Short: {marksSummary.shortMarks}m</span>
            <span aria-hidden="true">·</span>
            <span>Long: {marksSummary.longMarks}m</span>
            <span aria-hidden="true">·</span>
            <span className="font-bold text-amber-300">Total: {marksSummary.grandTotal} Marks</span>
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
            <span>1. Board, Medium &amp; Syllabus Setup</span>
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
            <span>
              2. Edit Questions (
              {paper.mcqs.length +
                paper.shortGroups.reduce((s, g) => s + g.questions.length, 0) +
                paper.longQuestions.length}
              )
            </span>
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
          <span>Apply Setup to Paper</span>
        </button>
      </div>

      {/* TAB 1: BOARD, MEDIUM & SYLLABUS SETUP */}
      {workspaceTab === 'setup' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
            <h3 className="text-lg font-bold font-serif text-slate-900 border-b border-slate-100 pb-3">
              Board, Class, Medium &amp; Syllabus Coverage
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
                    onClick={() => handleBoardChange(b.name)}
                    className={`min-h-[40px] px-3 py-2 rounded-xl text-xs font-bold border text-left transition-colors cursor-pointer ${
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

            {/* Medium Selector Buttons */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">
                Paper Medium (Urdu &amp; English Support):
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {(
                  [
                    {
                      id: 'Both (Urdu & English)' as PaperMedium,
                      sub: 'Official Dual-Medium Board Layout',
                    },
                    {
                      id: 'English Medium' as PaperMedium,
                      sub: 'English Only Questions & Options',
                    },
                    {
                      id: 'Urdu Medium (RTL)' as PaperMedium,
                      sub: 'Full Right-to-Left Urdu Script',
                    },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => handleMediumChange(m.id)}
                    className={`min-h-[44px] px-3 py-2 rounded-xl border text-left transition-colors cursor-pointer ${
                      medium === m.id
                        ? 'bg-slate-900 text-white border-slate-950'
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200'
                    }`}
                  >
                    <span className="block text-xs font-bold">{m.id}</span>
                    <span
                      className={`block text-[10px] ${
                        medium === m.id ? 'text-amber-300' : 'text-slate-500'
                      }`}
                    >
                      {m.sub}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Subject & Shift */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Subject:</label>
                <select
                  value={subject}
                  onChange={(e) => handleSubjectChange(e.target.value)}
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
                <label className="block font-bold text-slate-700 mb-1">Group / Shift:</label>
                <select
                  value={groupShift}
                  onChange={(e) => {
                    const nextShift = e.target.value as
                      | 'Group-I (Morning)'
                      | 'Group-II (Evening)'
                      | 'Test Series';
                    setGroupShift(nextShift);
                    setPaper((prev) => ({ ...prev, groupShift: nextShift }));
                  }}
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl font-semibold text-slate-900"
                >
                  <option value="Group-I (Morning)">Group-I (Morning)</option>
                  <option value="Group-II (Evening)">Group-II (Evening)</option>
                  <option value="Test Series">Academy Test Series</option>
                </select>
              </div>
            </div>

            {/* Syllabus Mode & Chapter-Wise Selection */}
            <div className="space-y-3 pt-1">
              <label className="block text-xs font-bold text-slate-700">
                Syllabus Mode (Full Book, Smart Syllabus ALP, Half Book, Chapter-Wise):
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {SYLLABUS_MODE_OPTIONS.map((sm) => (
                  <button
                    key={sm.id}
                    type="button"
                    onClick={() => handleSyllabusModeChange(sm.id)}
                    className={`min-h-[42px] px-3 py-2 rounded-xl border text-left transition-colors cursor-pointer ${
                      syllabusMode === sm.id
                        ? 'bg-amber-50 border-amber-600 text-slate-950'
                        : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800'
                    }`}
                  >
                    <span className="block text-xs font-bold">{sm.label}</span>
                    <span className="block text-[10px] text-slate-600 truncate">{sm.desc}</span>
                  </button>
                ))}
              </div>

              {/* Chapter-wise Multi-Select Checkboxes */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-slate-800">
                    Chapters Included ({selectedChapters.length} / {availableChapters.length} selected)
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const all = [...availableChapters];
                        setSelectedChapters(all);
                        const lbl = computeSyllabusScopeLabel(
                          syllabusMode,
                          all,
                          syllabusScope
                        );
                        setSyllabusScope(lbl);
                        rebuildPaperFromConfig({
                          selectedChapters: all,
                          syllabusScope: lbl,
                        });
                      }}
                      className="text-[11px] font-bold text-emerald-800 hover:underline cursor-pointer"
                    >
                      Select All
                    </button>
                    <span className="text-slate-300">|</span>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedChapters([]);
                        const lbl = computeSyllabusScopeLabel(syllabusMode, [], syllabusScope);
                        setSyllabusScope(lbl);
                        rebuildPaperFromConfig({
                          selectedChapters: [],
                          syllabusScope: lbl,
                        });
                      }}
                      className="text-[11px] font-bold text-slate-600 hover:underline cursor-pointer"
                    >
                      Clear
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-[168px] overflow-y-auto pr-1 text-xs">
                  {availableChapters.map((ch) => {
                    const checked = selectedChapters.includes(ch);
                    return (
                      <label
                        key={ch}
                        className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg border cursor-pointer ${
                          checked
                            ? 'bg-white border-emerald-500 text-slate-950 font-semibold'
                            : 'bg-slate-100/60 border-transparent text-slate-600 hover:bg-white'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleChapter(ch)}
                        />
                        <span className="truncate">{ch}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Institute & Custom Syllabus Header */}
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
                  Printed Syllabus Title on Header:
                </label>
                <input
                  type="text"
                  value={syllabusScope}
                  onChange={(e) => {
                    setSyllabusScope(e.target.value);
                    setPaper((prev) => ({ ...prev, syllabusScope: e.target.value }));
                  }}
                  placeholder="e.g. Smart Syllabus ALP / Chapters 1 to 4"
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

              <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
                {PAPER_TYPE_OPTIONS.map((pt) => (
                  <button
                    key={pt.id}
                    type="button"
                    onClick={() => handlePaperTypeChange(pt.id)}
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
                  Edit English &amp; Urdu statements, options (A–D), and mark the right answer for the Teacher Key.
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
                      <div className="flex-1 space-y-1.5">
                        <input
                          type="text"
                          dir={isPureUrdu ? 'rtl' : 'ltr'}
                          value={mcq.question}
                          onChange={(e) => updateMcq(mcq.id, { question: e.target.value })}
                          placeholder="English / Primary question text"
                          className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg font-semibold text-slate-900"
                        />
                        {isDualMedium && (
                          <input
                            type="text"
                            dir="rtl"
                            value={mcq.questionUrdu || ''}
                            onChange={(e) => updateMcq(mcq.id, { questionUrdu: e.target.value })}
                            placeholder="اردو ترجمہ (Urdu question text)"
                            className="w-full px-3 py-1.5 bg-white border border-emerald-300 rounded-lg text-slate-900"
                          />
                        )}
                      </div>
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
                        <div key={letter} className="space-y-1">
                          <div className="flex items-center gap-1.5">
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
                              dir={isPureUrdu ? 'rtl' : 'ltr'}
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
                          {isDualMedium && (
                            <input
                              type="text"
                              dir="rtl"
                              value={mcq.optionsUrdu?.[oi] || ''}
                              placeholder={`اردو ${letter}`}
                              onChange={(e) => {
                                const baseUrdu = mcq.optionsUrdu
                                  ? [...mcq.optionsUrdu]
                                  : ['', '', '', ''];
                                baseUrdu[oi] = e.target.value;
                                updateMcq(mcq.id, {
                                  optionsUrdu: baseUrdu as [string, string, string, string],
                                });
                              }}
                              className="w-full px-2 py-1 rounded-lg border border-emerald-200 bg-white text-xs text-slate-800"
                            />
                          )}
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
                  Configure PBCC question groups (Q.2, Q.3, Q.4) in English &amp; Urdu with required attempt counts.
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
                      dir={isPureUrdu ? 'rtl' : 'ltr'}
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

                {isDualMedium && (
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      Urdu Group Instruction:
                    </label>
                    <input
                      type="text"
                      dir="rtl"
                      value={grp.instructionUrdu || ''}
                      onChange={(e) =>
                        updateShortGroup(grp.id, { instructionUrdu: e.target.value })
                      }
                      className="w-full px-2.5 py-1.5 bg-white border border-emerald-300 rounded-lg"
                    />
                  </div>
                )}

                <div className="space-y-2 pt-1">
                  {grp.questions.map((q, qi) => (
                    <div key={q.id} className="space-y-1.5 bg-white/70 p-2 rounded-lg border border-slate-200">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-slate-600 w-7">({qi + 1})</span>
                        <input
                          type="text"
                          dir={isPureUrdu ? 'rtl' : 'ltr'}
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
                      {isDualMedium && (
                        <div className="pl-9 pr-8">
                          <input
                            type="text"
                            dir="rtl"
                            value={q.textUrdu || ''}
                            placeholder="اردو سوال تحریر کریں"
                            onChange={(e) =>
                              updateShortQuestionText(grp.id, q.id, { textUrdu: e.target.value })
                            }
                            className="w-full px-3 py-1.5 bg-white border border-emerald-300 rounded-lg text-slate-900"
                          />
                        </div>
                      )}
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
                    <div className="flex-1 space-y-1.5">
                      <textarea
                        rows={2}
                        dir={isPureUrdu ? 'rtl' : 'ltr'}
                        value={lq.partA}
                        onChange={(e) => updateLongQuestion(lq.id, { partA: e.target.value })}
                        className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-slate-900"
                      />
                      {isDualMedium && (
                        <textarea
                          rows={2}
                          dir="rtl"
                          value={lq.partAUrdu || ''}
                          placeholder="حصہ (a) اردو میں"
                          onChange={(e) =>
                            updateLongQuestion(lq.id, { partAUrdu: e.target.value })
                          }
                          className="w-full px-3 py-1.5 bg-white border border-emerald-300 rounded-lg text-slate-900"
                        />
                      )}
                    </div>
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
                    <div className="flex-1 space-y-1.5">
                      <textarea
                        rows={2}
                        dir={isPureUrdu ? 'rtl' : 'ltr'}
                        value={lq.partB}
                        placeholder="Optional Part (b) numerical or sub-question"
                        onChange={(e) => updateLongQuestion(lq.id, { partB: e.target.value })}
                        className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-slate-900"
                      />
                      {isDualMedium && (
                        <textarea
                          rows={2}
                          dir="rtl"
                          value={lq.partBUrdu || ''}
                          placeholder="حصہ (b) اردو میں"
                          onChange={(e) =>
                            updateLongQuestion(lq.id, { partBUrdu: e.target.value })
                          }
                          className="w-full px-3 py-1.5 bg-white border border-emerald-300 rounded-lg text-slate-900"
                        />
                      )}
                    </div>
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

          {hasAnyUrdu && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5 text-xs text-amber-950 font-medium">
              Bilingual / Urdu Script Active: Use <strong>Print A4 / Save PDF</strong> or{' '}
              <strong>MS Word (.doc)</strong> for crisp right-to-left Urdu rendering on Windows 7 &amp; modern browsers.
            </div>
          )}

          {/* Crisp A4 Paper Sheet Simulation */}
          <div
            dir={isPureUrdu ? 'rtl' : 'ltr'}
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
                  <strong>Medium:</strong> {paper.medium}
                </span>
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
              <div
                dir="ltr"
                className="border border-slate-800 bg-slate-50 px-4 py-2 flex flex-wrap justify-between gap-3 text-xs font-sans"
              >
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
                  {paper.mcqs.map((m, idx) => {
                    const mainQ = isPureUrdu && m.questionUrdu ? m.questionUrdu : m.question;
                    const showDualQ =
                      isDualMedium && m.questionUrdu && m.questionUrdu.trim() && m.questionUrdu !== mainQ;
                    const activeOpts =
                      isPureUrdu && m.optionsUrdu && m.optionsUrdu.length === 4
                        ? m.optionsUrdu
                        : m.options;

                    return (
                      <div key={m.id} className="border-b border-dotted border-slate-300 pb-2">
                        <div className="font-semibold">
                          <span>
                            {idx + 1}. {mainQ}
                          </span>
                          {showDualQ && (
                            <div dir="rtl" className="text-slate-900 font-normal mt-0.5 text-right">
                              {m.questionUrdu}
                            </div>
                          )}
                        </div>
                        <div className="grid grid-cols-2 gap-x-3 gap-y-0.5 pt-1 text-xs text-slate-800">
                          {(['A', 'B', 'C', 'D'] as const).map((lt, oi) => (
                            <div key={lt}>
                              <strong>({lt})</strong> {activeOpts[oi]}
                              {isDualMedium &&
                                m.optionsUrdu?.[oi] &&
                                m.optionsUrdu[oi] !== activeOpts[oi] && (
                                  <span dir="rtl" className="ml-1 text-slate-700">
                                    ({m.optionsUrdu[oi]})
                                  </span>
                                )}
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {renderOptions.includeBubbleSheet && (
                  <div dir="ltr" className="border border-slate-800 p-3 space-y-2 font-sans">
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
                  const mainInstr =
                    isPureUrdu && grp.instructionUrdu ? grp.instructionUrdu : grp.instruction;
                  const showDualInstr =
                    isDualMedium &&
                    grp.instructionUrdu &&
                    grp.instructionUrdu.trim() &&
                    grp.instructionUrdu !== mainInstr;

                  return (
                    <div key={grp.id} className="space-y-2">
                      <div className="flex items-baseline justify-between gap-3 border-b border-slate-800 pb-1 text-xs sm:text-sm font-bold">
                        <div className="flex-1">
                          <span>
                            {grp.questionNumber}: {mainInstr}
                          </span>
                          {showDualInstr && (
                            <div dir="rtl" className="text-right font-semibold mt-0.5">
                              {grp.instructionUrdu}
                            </div>
                          )}
                        </div>
                        <span className="whitespace-nowrap font-mono">
                          ({grp.attemptCount} × {grp.marksPerQuestion} = {grpTotal})
                        </span>
                      </div>
                      <div className="space-y-1.5 text-xs sm:text-sm">
                        {grp.questions.map((q, qi) => {
                          const mainText = isPureUrdu && q.textUrdu ? q.textUrdu : q.text;
                          const showDualText =
                            isDualMedium && q.textUrdu && q.textUrdu.trim() && q.textUrdu !== mainText;

                          if (showDualText) {
                            return (
                              <div
                                key={q.id}
                                className="grid grid-cols-1 sm:grid-cols-2 gap-2 border-b border-dotted border-slate-200 pb-1"
                              >
                                <div dir="ltr">
                                  <strong>({qi + 1})</strong> {mainText}
                                </div>
                                <div dir="rtl" className="text-right text-slate-900">
                                  <strong>({qi + 1})</strong> {q.textUrdu}
                                </div>
                              </div>
                            );
                          }

                          return (
                            <div key={q.id}>
                              <strong>({qi + 1})</strong> {mainText}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}

                {paper.longQuestions.length > 0 && (
                  <div className="space-y-3 pt-2">
                    <div className="bg-slate-100 border border-slate-800 px-3 py-1.5 text-xs font-bold font-sans">
                      {paper.longNoteInstruction}
                    </div>
                    {paper.longQuestions.map((lq) => {
                      const mainA = isPureUrdu && lq.partAUrdu ? lq.partAUrdu : lq.partA;
                      const mainB = isPureUrdu && lq.partBUrdu ? lq.partBUrdu : lq.partB;
                      const showDualA =
                        isDualMedium && lq.partAUrdu && lq.partAUrdu.trim() && lq.partAUrdu !== mainA;
                      const showDualB =
                        isDualMedium && lq.partBUrdu && lq.partBUrdu.trim() && lq.partBUrdu !== mainB;

                      return (
                        <div
                          key={lq.id}
                          className="border-b border-dotted border-slate-300 pb-2 text-xs sm:text-sm space-y-1.5"
                        >
                          <div className="flex justify-between gap-3">
                            <div className="flex-1">
                              <div>
                                <strong>{lq.questionNumber} (a):</strong> {mainA}
                              </div>
                              {showDualA && (
                                <div dir="rtl" className="text-right text-slate-900 mt-0.5">
                                  {lq.partAUrdu}
                                </div>
                              )}
                            </div>
                            <span className="font-mono font-bold whitespace-nowrap">
                              ({lq.partAMarks})
                            </span>
                          </div>
                          {mainB && mainB.trim() && (
                            <div className="flex justify-between gap-3 pl-6">
                              <div className="flex-1">
                                <div>
                                  <strong>(b):</strong> {mainB}
                                </div>
                                {showDualB && (
                                  <div dir="rtl" className="text-right text-slate-900 mt-0.5">
                                    {lq.partBUrdu}
                                  </div>
                                )}
                              </div>
                              <span className="font-mono font-bold whitespace-nowrap">
                                ({lq.partBMarks})
                              </span>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Answer Key Preview */}
            {renderOptions.includeAnswerKey && paper.mcqs.length > 0 && (
              <div dir="ltr" className="pt-4 border-t-2 border-dashed border-slate-400 space-y-2 font-sans">
                <div className="text-xs font-bold uppercase text-slate-800">
                  Teacher Answer Key (Attached on Separate Print Page)
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  {paper.mcqs.map((m, idx) => {
                    const ansEng = m.options[m.correctIndex];
                    const ansUrd = m.optionsUrdu?.[m.correctIndex];
                    return (
                      <div key={m.id} className="bg-slate-50 border border-slate-200 px-2.5 py-1.5 rounded">
                        <strong>Q{idx + 1}:</strong> ({['A', 'B', 'C', 'D'][m.correctIndex]}){' '}
                        {isPureUrdu && ansUrd ? ansUrd : ansEng}
                        {isDualMedium && ansUrd && ansUrd !== ansEng && (
                          <span dir="rtl" className="block text-[11px] text-slate-700 mt-0.5">
                            {ansUrd}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

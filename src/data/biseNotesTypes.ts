export type NotesClassLevel = '9th' | '10th';

export type NotesMedium = 'both' | 'english' | 'urdu';

export type SubjectStream = 'Science' | 'Compulsory' | 'Arts / General';

export interface NoteDefinition {
  termEn: string;
  defEn: string;
  termUr: string;
  defUr: string;
  formula?: string;
}

export interface NoteShortQA {
  qEn: string;
  aEn: string;
  qUr: string;
  aUr: string;
  boardTag?: string;
}

export interface NoteLongQA {
  qEn: string;
  aPointsEn: string[];
  qUr: string;
  aPointsUr: string[];
  marks?: number;
}

export interface NoteMCQ {
  qEn: string;
  optionsEn: [string, string, string, string];
  qUr: string;
  optionsUr: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanationEn?: string;
  explanationUr?: string;
}

export interface BiseNoteChapter {
  id: string;
  chapterNo: number;
  titleEn: string;
  titleUr: string;
  boardWeightage: string;
  summaryEn: string;
  summaryUr: string;
  definitions: NoteDefinition[];
  shortQuestions: NoteShortQA[];
  longQuestions: NoteLongQA[];
  mcqs: NoteMCQ[];
}

export interface BiseNoteSubject {
  id: string;
  classLevel: NotesClassLevel;
  subjectEn: string;
  subjectUr: string;
  stream: SubjectStream;
  totalMarks: number;
  objectiveMarks: number;
  subjectiveMarks: number;
  practicalMarks?: number;
  pairingSummaryEn: string;
  pairingSummaryUr: string;
  chapters: BiseNoteChapter[];
}

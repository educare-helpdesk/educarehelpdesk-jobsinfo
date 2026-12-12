export type PunjabBoardName =
  | 'BISE Lahore'
  | 'BISE Sargodha'
  | 'BISE Rawalpindi'
  | 'BISE Faisalabad'
  | 'BISE Multan'
  | 'BISE Gujranwala'
  | 'BISE Bahawalpur'
  | 'BISE Sahiwal'
  | 'BISE D.G. Khan';

export type BoardClassLevel = '9th' | '10th' | '11th' | '12th';

export type QuestionPaperType =
  | 'full-board'
  | 'objective-mcq'
  | 'short-questions'
  | 'long-essay'
  | 'chapter-test'
  | 'half-book'
  | 'full-book-sendup'
  | 'slo-conceptual'
  | 'practical-viva';

export type SyllabusMode =
  | 'full-book'
  | 'smart-syllabus'
  | 'half-book-1'
  | 'half-book-2'
  | 'chapter-wise'
  | 'two-chapter'
  | 'custom-topic';

export type PaperMedium =
  | 'Both (Urdu & English)'
  | 'English Medium'
  | 'Urdu Medium (RTL)';

export interface McqItem {
  id: string;
  question: string;
  questionUrdu?: string;
  options: [string, string, string, string];
  optionsUrdu?: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  chapter?: string;
}

export interface ShortQuestionGroup {
  id: string;
  questionNumber: string;
  instruction: string;
  instructionUrdu?: string;
  attemptCount: number;
  marksPerQuestion: number;
  questions: Array<{
    id: string;
    text: string;
    textUrdu?: string;
    answerHint?: string;
    chapter?: string;
  }>;
}

export interface LongQuestionItem {
  id: string;
  questionNumber: string;
  marks: number;
  partA: string;
  partAUrdu?: string;
  partAMarks: number;
  partB: string;
  partBUrdu?: string;
  partBMarks: number;
  orAlternative?: string;
}

export interface GeneratedPaperData {
  boardName: PunjabBoardName;
  instituteName: string;
  classLevel: BoardClassLevel;
  subject: string;
  paperType: QuestionPaperType;
  syllabusMode: SyllabusMode;
  selectedChapters: string[];
  medium: PaperMedium;
  examTitle: string;
  syllabusScope: string;
  sessionYear: string;
  groupShift: 'Group-I (Morning)' | 'Group-II (Evening)' | 'Test Series';
  paperCode: string;
  objectiveTime: string;
  subjectiveTime: string;
  objectiveMarks: number;
  subjectiveMarks: number;
  shortNoteInstruction: string;
  longNoteInstruction: string;
  longAttemptRequired: number;
  mcqs: McqItem[];
  shortGroups: ShortQuestionGroup[];
  longQuestions: LongQuestionItem[];
}

export const PUNJAB_BOARDS_LIST: Array<{
  name: PunjabBoardName;
  city: string;
  code: string;
}> = [
  { name: 'BISE Sargodha', city: 'Sargodha', code: 'SGD' },
  { name: 'BISE Lahore', city: 'Lahore', code: 'LHR' },
  { name: 'BISE Rawalpindi', city: 'Rawalpindi', code: 'RWP' },
  { name: 'BISE Faisalabad', city: 'Faisalabad', code: 'FSD' },
  { name: 'BISE Multan', city: 'Multan', code: 'MLT' },
  { name: 'BISE Gujranwala', city: 'Gujranwala', code: 'GRW' },
  { name: 'BISE Bahawalpur', city: 'Bahawalpur', code: 'BWP' },
  { name: 'BISE Sahiwal', city: 'Sahiwal', code: 'SWL' },
  { name: 'BISE D.G. Khan', city: 'Dera Ghazi Khan', code: 'DGK' },
];

export const BOARD_CLASS_OPTIONS: Array<{
  id: BoardClassLevel;
  label: string;
  streamLabel: string;
}> = [
  { id: '9th', label: '9th Class (SSC Part-I)', streamLabel: 'Matric Part-I' },
  { id: '10th', label: '10th Class (SSC Part-II)', streamLabel: 'Matric Part-II' },
  { id: '11th', label: '11th Class (HSSC Part-I)', streamLabel: 'Inter 1st Year' },
  { id: '12th', label: '12th Class (HSSC Part-II)', streamLabel: 'Inter 2nd Year' },
];

export const SYLLABUS_MODE_OPTIONS: Array<{
  id: SyllabusMode;
  label: string;
  desc: string;
}> = [
  {
    id: 'full-book',
    label: 'Full Book',
    desc: '100% complete textbook syllabus (Annual Board / Send-Up)',
  },
  {
    id: 'smart-syllabus',
    label: 'Smart Syllabus (ALP)',
    desc: 'Accelerated Learning Program (PCTB Smart Syllabus core SLOs)',
  },
  {
    id: 'half-book-1',
    label: '1st Half Book',
    desc: 'First 50% chapters of the book (Mid-Term Part-1)',
  },
  {
    id: 'half-book-2',
    label: '2nd Half Book',
    desc: 'Second 50% chapters of the book (Mid-Term Part-2)',
  },
  {
    id: 'chapter-wise',
    label: 'Chapter-Wise (Select Chapters)',
    desc: 'Tick any single chapter or custom combination of chapters',
  },
  {
    id: 'two-chapter',
    label: '2-Chapter Pair Test',
    desc: 'Two-chapter unit assessment / academy pair test',
  },
  {
    id: 'custom-topic',
    label: 'Custom Topic / Grand Test',
    desc: 'Type your own custom syllabus range or test series code',
  },
];

export const PAPER_TYPE_OPTIONS: Array<{
  id: QuestionPaperType;
  label: string;
  shortLabel: string;
  desc: string;
}> = [
  {
    id: 'full-board',
    label: 'Full Board Pattern (Objective + Subjective)',
    shortLabel: 'Full Board Pattern',
    desc: 'Official PBCC layout with Objective MCQs Part-I & Subjective Short + Long Part-II',
  },
  {
    id: 'objective-mcq',
    label: 'Objective Only (MCQs & Bubble Test)',
    shortLabel: 'MCQs Only',
    desc: 'Multiple-choice diagnostic test with optional OMR bubble answer strip',
  },
  {
    id: 'short-questions',
    label: 'Short Questions Test (Q2 / Q3 / Q4)',
    shortLabel: 'Short Questions',
    desc: 'Grouped short-answer questions following official PBCC choice rules',
  },
  {
    id: 'long-essay',
    label: 'Long / Essay & Detailed Questions',
    shortLabel: 'Long / Essay',
    desc: 'Extended theoretical, numerical, essay, or letter/application questions',
  },
  {
    id: 'chapter-test',
    label: 'Chapter-Wise / Unit Quiz (25–40 Marks)',
    shortLabel: 'Chapter Test',
    desc: 'Focused classroom or academy test covering selected chapter(s)',
  },
  {
    id: 'half-book',
    label: 'Half-Book / Mid-Term Exam',
    shortLabel: 'Half-Book',
    desc: 'Balanced 50% syllabus examination with full paper structure',
  },
  {
    id: 'full-book-sendup',
    label: 'Full-Book / Send-Up Pre-Board',
    shortLabel: 'Send-Up Exam',
    desc: 'Complete 100% syllabus Pre-Board / Send-Up test paper',
  },
  {
    id: 'slo-conceptual',
    label: 'SLO-Based Analytical & Conceptual Paper',
    shortLabel: 'SLO Analytical',
    desc: 'Punjab Boards SLOs (Student Learning Outcomes) reasoning & application questions',
  },
  {
    id: 'practical-viva',
    label: 'Practical / Lab & Viva Paper',
    shortLabel: 'Practical Paper',
    desc: 'Science / Computer practical procedure, observation table, graph & viva questions',
  },
];

export const SUBJECTS_BY_CLASS: Record<BoardClassLevel, string[]> = {
  '9th': [
    'Physics',
    'Chemistry',
    'Biology',
    'Mathematics (Science)',
    'Computer Science',
    'English',
    'Urdu',
    'Islamiat (Compulsory)',
    'Tarjuma-tul-Quran',
    'Pakistan Studies',
    'General Mathematics (Arts)',
    'General Science',
    'Education',
    'Civics',
    'Home Economics',
  ],
  '10th': [
    'Physics',
    'Chemistry',
    'Biology',
    'Mathematics (Science)',
    'Computer Science',
    'English',
    'Urdu',
    'Islamiat (Compulsory)',
    'Tarjuma-tul-Quran',
    'Pakistan Studies',
    'General Mathematics (Arts)',
    'General Science',
    'Education',
    'Civics',
    'Home Economics',
  ],
  '11th': [
    'Physics',
    'Chemistry',
    'Biology',
    'Mathematics',
    'Computer Science',
    'English',
    'Urdu',
    'Islamiat (Compulsory)',
    'Tarjuma-tul-Quran',
    'Economics',
    'Statistics',
    'Principles of Accounting',
    'Principles of Commerce',
    'Business Mathematics',
    'Education',
    'Civics',
    'Sociology',
    'Psychology',
    'Punjabi',
  ],
  '12th': [
    'Physics',
    'Chemistry',
    'Biology',
    'Mathematics',
    'Computer Science',
    'English',
    'Urdu',
    'Pakistan Studies',
    'Tarjuma-tul-Quran',
    'Economics',
    'Statistics',
    'Principles of Accounting',
    'Banking & Commercial Geography',
    'Business Statistics',
    'Education',
    'Civics',
    'Sociology',
    'Psychology',
    'Punjabi',
  ],
};

export function getChaptersForSubject(classLevel: BoardClassLevel, subject: string): string[] {
  const s = subject.toLowerCase();
  const is9 = classLevel === '9th';
  const is10 = classLevel === '10th';
  const is11 = classLevel === '11th';

  if (s.includes('phys')) {
    if (is9) return ['Ch 1: Physical Quantities & Measurement', 'Ch 2: Kinematics', 'Ch 3: Dynamics', 'Ch 4: Turning Effect of Forces', 'Ch 5: Gravitation', 'Ch 6: Work & Energy', 'Ch 7: Properties of Matter', 'Ch 8: Thermal Properties of Matter', 'Ch 9: Transfer of Heat'];
    if (is10) return ['Ch 10: Simple Harmonic Motion & Waves', 'Ch 11: Sound', 'Ch 12: Geometrical Optics', 'Ch 13: Electrostatics', 'Ch 14: Current Electricity', 'Ch 15: Electromagnetism', 'Ch 16: Basic Electronics', 'Ch 17: Information & Communication Tech', 'Ch 18: Atomic & Nuclear Physics'];
    if (is11) return ['Ch 1: Measurements', 'Ch 2: Vectors & Equilibrium', 'Ch 3: Motion & Force', 'Ch 4: Work & Energy', 'Ch 5: Circular Motion', 'Ch 6: Fluid Dynamics', 'Ch 7: Oscillations', 'Ch 8: Waves', 'Ch 9: Physical Optics', 'Ch 10: Optical Instruments', 'Ch 11: Heat & Thermodynamics'];
    return ['Ch 12: Electrostatics', 'Ch 13: Current Electricity', 'Ch 14: Electromagnetism', 'Ch 15: Electromagnetic Induction', 'Ch 16: Alternating Current', 'Ch 17: Physics of Solids', 'Ch 18: Electronics', 'Ch 19: Dawn of Modern Physics', 'Ch 20: Atomic Spectra', 'Ch 21: Nuclear Physics'];
  }
  if (s.includes('chem')) {
    if (is9) return ['Ch 1: Fundamentals of Chemistry', 'Ch 2: Structure of Atoms', 'Ch 3: Periodic Table & Periodicity', 'Ch 4: Structure of Molecules', 'Ch 5: Physical States of Matter', 'Ch 6: Solutions', 'Ch 7: Electrochemistry', 'Ch 8: Chemical Reactivity'];
    if (is10) return ['Ch 9: Chemical Equilibrium', 'Ch 10: Acids, Bases & Salts', 'Ch 11: Organic Chemistry', 'Ch 12: Hydrocarbons', 'Ch 13: Biochemistry', 'Ch 14: The Atmosphere', 'Ch 15: Water', 'Ch 16: Chemical Industries'];
    if (is11) return ['Ch 1: Basic Concepts', 'Ch 2: Experimental Techniques', 'Ch 3: Gases', 'Ch 4: Liquids & Solids', 'Ch 5: Atomic Structure', 'Ch 6: Chemical Bonding', 'Ch 7: Thermochemistry', 'Ch 8: Chemical Equilibrium', 'Ch 9: Solutions', 'Ch 10: Electrochemistry', 'Ch 11: Reaction Kinetics'];
    return ['Ch 1: Periodic Classification', 'Ch 2: s-Block Elements', 'Ch 3: Group IIIA & IVA', 'Ch 4: Group VA & VIA', 'Ch 5: Halogens & Noble Gases', 'Ch 6: Transition Elements', 'Ch 7: Fundamental Principles of Organic Chem', 'Ch 8: Aliphatic Hydrocarbons', 'Ch 9: Aromatic Hydrocarbons', 'Ch 10: Alkyl Halides', 'Ch 11: Alcohols, Phenols & Ethers', 'Ch 12: Aldehydes & Ketones', 'Ch 13: Carboxylic Acids', 'Ch 14: Macromolecules'];
  }
  if (s.includes('general science')) {
    if (is9) return ['Ch 1: Introduction & Role of Science', 'Ch 2: Our Life & Chemistry', 'Ch 3: Biochemistry & Biotechnology', 'Ch 4: Human Health', 'Ch 5: Diseases, Cause & Prevention', 'Ch 6: Environment & Natural Resources'];
    return ['Ch 7: Energy', 'Ch 8: Current Electricity', 'Ch 9: Basic Electronics', 'Ch 10: Science & Technology', 'Ch 11: Space & Nuclear Program of Pakistan'];
  }
  if (s.includes('bio')) {
    if (is9) return ['Ch 1: Introduction to Biology', 'Ch 2: Solving a Biological Problem', 'Ch 3: Biodiversity', 'Ch 4: Cells & Tissues', 'Ch 5: Cell Cycle', 'Ch 6: Enzymes', 'Ch 7: Bioenergetics', 'Ch 8: Nutrition', 'Ch 9: Transport'];
    if (is10) return ['Ch 10: Gaseous Exchange', 'Ch 11: Homeostasis', 'Ch 12: Coordination & Control', 'Ch 13: Support & Movement', 'Ch 14: Reproduction', 'Ch 15: Inheritance', 'Ch 16: Man & His Environment', 'Ch 17: Biotechnology', 'Ch 18: Pharmacology'];
    if (is11) return ['Ch 1: Introduction', 'Ch 2: Biological Molecules', 'Ch 3: Enzymes', 'Ch 4: The Cell', 'Ch 5: Variety of Life', 'Ch 6: Kingdom Prokaryotae', 'Ch 7: Kingdom Protista', 'Ch 8: Fungi', 'Ch 9: Kingdom Plantae', 'Ch 10: Kingdom Animalia', 'Ch 11: Bioenergetics', 'Ch 12: Nutrition', 'Ch 13: Gaseous Exchange', 'Ch 14: Transport'];
    return ['Ch 15: Homeostasis', 'Ch 16: Support & Movements', 'Ch 17: Coordination & Control', 'Ch 18: Reproduction', 'Ch 19: Growth & Development', 'Ch 20: Chromosomes & DNA', 'Ch 21: Cell Cycle', 'Ch 22: Variation & Genetics', 'Ch 23: Biotechnology', 'Ch 24: Evolution', 'Ch 25: Ecosystem', 'Ch 26: Some Major Ecosystems', 'Ch 27: Man & His Environment'];
  }
  if (s.includes('general math')) {
    if (is9) return ['Unit 1: Percentage, Ratio & Proportion', 'Unit 2: Zakat, Ushr & Inheritance', 'Unit 3: Business Mathematics', 'Unit 4: Financial Mathematics', 'Unit 5: Consumer Mathematics', 'Unit 6: Exponents & Logarithms', 'Unit 7: Arithmetic & Geometric Sequences', 'Unit 8: Sets & Functions', 'Unit 9: Linear Graphs', 'Unit 10: Basic Statistics'];
    return ['Unit 1: Algebraic Formulas & Applications', 'Unit 2: Factorization', 'Unit 3: Algebraic Manipulation', 'Unit 4: Linear Equations & Inequalities', 'Unit 5: Quadratic Equations', 'Unit 6: Matrices & Determinants', 'Unit 7: Fundamentals of Geometry', 'Unit 8: Practical Geometry', 'Unit 9: Areas & Volumes', 'Unit 10: Introduction to Coordinate Geometry'];
  }
  if (s.includes('math')) {
    if (is9) return [
      'Unit 1: Matrices and Determinants',
      'Unit 2: Real and Complex Numbers',
      'Unit 3: Logarithms',
      'Unit 4: Algebraic Expressions & Formulas',
      'Unit 5: Factorization',
      'Unit 6: Algebraic Manipulation',
      'Unit 7: Linear Equations & Inequalities',
      'Unit 8: Linear Graphs & Their Application',
      'Unit 9: Introduction to Coordinate Geometry',
      'Unit 10: Congruent Triangles',
      'Unit 11: Parallelograms and Triangles',
      'Unit 12: Line Bisectors & Angle Bisectors',
      'Unit 13: Sides & Angles of a Triangle',
      'Unit 14: Ratio and Proportion',
      'Unit 15: Pythagoras’ Theorem',
      'Unit 16: Theorems Related with Area',
      'Unit 17: Practical Geometry — Triangles',
    ];
    if (is10) return [
      'Unit 1: Quadratic Equations',
      'Unit 2: Theory of Quadratic Equations',
      'Unit 3: Variations',
      'Unit 4: Partial Fractions',
      'Unit 5: Sets and Functions',
      'Unit 6: Basic Statistics',
      'Unit 7: Introduction to Trigonometry',
      'Unit 8: Projection of a Side of a Triangle',
      'Unit 9: Chords of a Circle',
      'Unit 10: Tangent to a Circle',
      'Unit 11: Chords and Arcs',
      'Unit 12: Angle in a Segment of a Circle',
      'Unit 13: Practical Geometry — Circles',
    ];
    if (is11) return ['Ch 1: Number Systems', 'Ch 2: Sets, Functions & Groups', 'Ch 3: Matrices & Determinants', 'Ch 4: Quadratic Equations', 'Ch 5: Partial Fractions', 'Ch 6: Sequences & Series', 'Ch 7: Permutation, Combination & Probability', 'Ch 8: Mathematical Induction & Binomial', 'Ch 9-14: Trigonometry & Identities'];
    return ['Ch 1: Functions & Limits', 'Ch 2: Differentiation', 'Ch 3: Integration', 'Ch 4: Intro to Analytic Geometry', 'Ch 5: Linear Inequalities & Programming', 'Ch 6: Conic Section', 'Ch 7: Vectors'];
  }
  if (s.includes('comp')) {
    if (is9) return ['Unit 1: Problem Solving', 'Unit 2: Binary System', 'Unit 3: Networks', 'Unit 4: Data & Privacy', 'Unit 5: Designing Website (HTML)'];
    if (is10) return ['Unit 1: Intro to Programming (C)', 'Unit 2: User Interaction (I/O)', 'Unit 3: Conditional Logic', 'Unit 4: Data & Repetition (Loops)', 'Unit 5: Functions'];
    if (is11) return ['Ch 1: Basics of IT', 'Ch 2: Information Networks', 'Ch 3: Data Communications', 'Ch 4: Applications of Computers', 'Ch 5: Computer Architecture', 'Ch 6: Security & Copyright', 'Ch 7: Windows OS', 'Ch 8-10: Word, Excel & Internet'];
    return ['Ch 1-7: Database Concepts, MS Access & SQL', 'Ch 8: Getting Started with C', 'Ch 9: Elements of C', 'Ch 10: Input/Output', 'Ch 11: Decision Constructs', 'Ch 12: Loop Constructs', 'Ch 13: Functions in C', 'Ch 14: File Handling in C'];
  }
  if (s.includes('pak')) {
    return ['Ch 1: Ideological Basis of Pakistan', 'Ch 2: Making of Pakistan', 'Ch 3: Land & Environment', 'Ch 4: History / Constitutional Development', 'Ch 5: Foreign Relations & Economy'];
  }
  if (s.includes('islam') || s.includes('tarjuma')) {
    return ['باب اول: قرآنِ مجید و تعارف', 'باب دوم: ایمانیات و عقائد', 'باب سوم: عبادات', 'باب چہارم: سیرتِ طیبہؐ', 'باب پنجم: اخلاق و آداب / احادیث'];
  }
  return [
    'Unit 1: Foundations & Concepts',
    'Unit 2: Core Principles & Prose',
    'Unit 3: Analytical & Applied Topics',
    'Unit 4: Grammar / Practical Skills',
    'Unit 5: Advanced Theory & Synthesis',
    'Unit 6: Review & Case Studies',
  ];
}

interface SubjectScheme {
  objectiveMarks: number;
  subjectiveMarks: number;
  objectiveTime: string;
  subjectiveTime: string;
  shortAttemptCount: number;
  shortTotalPerGroup: number;
  shortMarksEach: number;
  longAttemptCount: number;
  longTotalCount: number;
  longPartAMarks: number;
  longPartBMarks: number;
}

export function getSubjectScheme(classLevel: BoardClassLevel, subject: string): SubjectScheme {
  const s = subject.toLowerCase();
  const isInter = classLevel === '11th' || classLevel === '12th';

  if (s.includes('english')) {
    return isInter
      ? {
          objectiveMarks: 20,
          subjectiveMarks: 80,
          objectiveTime: '30 Minutes',
          subjectiveTime: '2:30 Hours',
          shortAttemptCount: 6,
          shortTotalPerGroup: 9,
          shortMarksEach: 2,
          longAttemptCount: 3,
          longTotalCount: 4,
          longPartAMarks: 10,
          longPartBMarks: 5,
        }
      : {
          objectiveMarks: 19,
          subjectiveMarks: 56,
          objectiveTime: '20 Minutes',
          subjectiveTime: '2:10 Hours',
          shortAttemptCount: 5,
          shortTotalPerGroup: 8,
          shortMarksEach: 2,
          longAttemptCount: 3,
          longTotalCount: 4,
          longPartAMarks: 8,
          longPartBMarks: 5,
        };
  }

  if (s.includes('urdu')) {
    return isInter
      ? {
          objectiveMarks: 20,
          subjectiveMarks: 80,
          objectiveTime: '30 Minutes',
          subjectiveTime: '2:30 Hours',
          shortAttemptCount: 5,
          shortTotalPerGroup: 8,
          shortMarksEach: 2,
          longAttemptCount: 4,
          longTotalCount: 5,
          longPartAMarks: 10,
          longPartBMarks: 5,
        }
      : {
          objectiveMarks: 15,
          subjectiveMarks: 60,
          objectiveTime: '20 Minutes',
          subjectiveTime: '2:10 Hours',
          shortAttemptCount: 5,
          shortTotalPerGroup: 8,
          shortMarksEach: 2,
          longAttemptCount: 4,
          longTotalCount: 5,
          longPartAMarks: 10,
          longPartBMarks: 5,
        };
  }

  if (s.includes('math')) {
    return isInter
      ? {
          objectiveMarks: 20,
          subjectiveMarks: 80,
          objectiveTime: '30 Minutes',
          subjectiveTime: '2:30 Hours',
          shortAttemptCount: 8,
          shortTotalPerGroup: 12,
          shortMarksEach: 2,
          longAttemptCount: 3,
          longTotalCount: 5,
          longPartAMarks: 5,
          longPartBMarks: 5,
        }
      : {
          objectiveMarks: 15,
          subjectiveMarks: 60,
          objectiveTime: '20 Minutes',
          subjectiveTime: '2:10 Hours',
          shortAttemptCount: 6,
          shortTotalPerGroup: 9,
          shortMarksEach: 2,
          longAttemptCount: 3,
          longTotalCount: 5,
          longPartAMarks: 4,
          longPartBMarks: 4,
        };
  }

  if (s.includes('islamiat') || s.includes('pakistan studies') || s.includes('tarjuma')) {
    return {
      objectiveMarks: 10,
      subjectiveMarks: 40,
      objectiveTime: '15 Minutes',
      subjectiveTime: '1:45 Hours',
      shortAttemptCount: 6,
      shortTotalPerGroup: 9,
      shortMarksEach: 2,
      longAttemptCount: 2,
      longTotalCount: 3,
      longPartAMarks: 8,
      longPartBMarks: 0,
    };
  }

  if (s.includes('computer')) {
    return isInter
      ? {
          objectiveMarks: 15,
          subjectiveMarks: 60,
          objectiveTime: '20 Minutes',
          subjectiveTime: '2:10 Hours',
          shortAttemptCount: 6,
          shortTotalPerGroup: 9,
          shortMarksEach: 2,
          longAttemptCount: 3,
          longTotalCount: 5,
          longPartAMarks: 8,
          longPartBMarks: 0,
        }
      : {
          objectiveMarks: 10,
          subjectiveMarks: 40,
          objectiveTime: '15 Minutes',
          subjectiveTime: '1:45 Hours',
          shortAttemptCount: 4,
          shortTotalPerGroup: 6,
          shortMarksEach: 2,
          longAttemptCount: 2,
          longTotalCount: 3,
          longPartAMarks: 8,
          longPartBMarks: 0,
        };
  }

  return isInter
    ? {
        objectiveMarks: 17,
        subjectiveMarks: 68,
        objectiveTime: '20 Minutes',
        subjectiveTime: '2:40 Hours',
        shortAttemptCount: 8,
        shortTotalPerGroup: 12,
        shortMarksEach: 2,
        longAttemptCount: 3,
        longTotalCount: 5,
        longPartAMarks: 4,
        longPartBMarks: 4,
      }
    : {
        objectiveMarks: 12,
        subjectiveMarks: 48,
        objectiveTime: '15 Minutes',
        subjectiveTime: '1:45 Hours',
        shortAttemptCount: 5,
        shortTotalPerGroup: 8,
        shortMarksEach: 2,
        longAttemptCount: 2,
        longTotalCount: 3,
        longPartAMarks: 4,
        longPartBMarks: 5,
      };
}

interface BilingualBankContent {
  mcqs: Omit<McqItem, 'id'>[];
  shortQuestions: Array<{ text: string; textUrdu: string; answerHint: string; chapter?: string }>;
  longQuestions: Array<{ partA: string; partAUrdu: string; partB: string; partBUrdu: string; chapter?: string }>;
  practicalPrompts: Array<{ partA: string; partAUrdu: string; partB: string; partBUrdu: string }>;
}

const QUESTION_BANK: Record<string, BilingualBankContent> = {
  physics: {
    mcqs: [
      {
        question: 'The SI unit of work and energy is:',
        questionUrdu: 'ورک اور انرجی کا SI یونٹ ہے:',
        options: ['Newton', 'Watt', 'Joule', 'Pascal'],
        optionsUrdu: ['نیوٹن', 'واٹ', 'جاؤل', 'پاسکل'],
        correctIndex: 2,
        chapter: 'Ch 6',
      },
      {
        question: 'Which physical quantity is a vector quantity?',
        questionUrdu: 'مندرجہ ذیل میں سے کون سی مقدار ویکٹر مقدار ہے؟',
        options: ['Speed', 'Distance', 'Mass', 'Velocity'],
        optionsUrdu: ['سپیڈ', 'فاصلہ', 'ماس', 'ویلاسٹی'],
        correctIndex: 3,
        chapter: 'Ch 2',
      },
      {
        question: 'Value of gravitational acceleration "g" near Earth surface is:',
        questionUrdu: 'سطحِ زمین کے قریب گریویٹیشنل ایکسلریشن "g" کی قیمت ہے:',
        options: ['9.8 m/s²', '6.67 m/s²', '1.6 m/s²', '10.8 m/s²'],
        optionsUrdu: ['9.8 m/s²', '6.67 m/s²', '1.6 m/s²', '10.8 m/s²'],
        correctIndex: 0,
        chapter: 'Ch 5',
      },
      {
        question: 'The rate of change of momentum of a body is equal to:',
        questionUrdu: 'کسی جسم کے مومینٹم میں تبدیلی کی شرح برابر ہوتی ہے:',
        options: ['Impulse', 'Applied Force', 'Torque', 'Power'],
        optionsUrdu: ['امپلس', 'عمل کرنے والی فورس', 'ٹارک', 'پاور'],
        correctIndex: 1,
        chapter: 'Ch 3',
      },
      {
        question: 'A vernier callipers can accurately measure length up to:',
        questionUrdu: 'ورنئیر کیلیپرز لمبائی کی درست پیمائش کر سکتا ہے:',
        options: ['1 mm', '0.1 mm', '0.01 mm', '0.001 mm'],
        optionsUrdu: ['1 mm', '0.1 mm', '0.01 mm', '0.001 mm'],
        correctIndex: 1,
        chapter: 'Ch 1',
      },
      {
        question: 'Inertia of a body directly depends upon its:',
        questionUrdu: 'کسی جسم کے انرشیا کا براہِ راست انحصار ہوتا ہے اس کے:',
        options: ['Velocity', 'Force', 'Mass', 'Volume'],
        optionsUrdu: ['ویلاسٹی پر', 'فورس پر', 'ماس پر', 'وولیوم پر'],
        correctIndex: 2,
        chapter: 'Ch 3',
      },
      {
        question: 'The turning effect of a force about an axis is called:',
        questionUrdu: 'کسی فورس کا محور کے گرد گھمانے کا اثر کہلاتا ہے:',
        options: ['Momentum', 'Torque', 'Impulse', 'Centripetal Force'],
        optionsUrdu: ['مومینٹم', 'ٹارک', 'امپلس', 'سینٹری پیٹل فورس'],
        correctIndex: 1,
        chapter: 'Ch 4',
      },
      {
        question: 'If velocity of a moving body is doubled, its kinetic energy becomes:',
        questionUrdu: 'اگر کسی حرکت کرتے جسم کی ویلاسٹی دگنی کر دی جائے تو اس کی کائنیٹک انرجی ہو جاتی ہے:',
        options: ['Double', 'Half', 'Four times', 'Eight times'],
        optionsUrdu: ['دگنی', 'نصف', 'چار گنا', 'آٹھ گنا'],
        correctIndex: 2,
        chapter: 'Ch 6',
      },
      {
        question: 'SI unit of pressure is Pascal, which is equal to:',
        questionUrdu: 'پریشر کا SI یونٹ پاسکل ہے جو برابر ہوتا ہے:',
        options: ['N·m', 'N/m²', 'J/s', 'kg·m/s'],
        optionsUrdu: ['N·m', 'N/m²', 'J/s', 'kg·m/s'],
        correctIndex: 1,
        chapter: 'Ch 7',
      },
      {
        question: 'In vacuum, all electromagnetic waves travel with the speed of:',
        questionUrdu: 'خلا میں تمام الیکٹرومیگنیٹک ویوز کس سپیڈ سے سفر کرتی ہیں؟',
        options: ['3 × 10⁸ m/s', '340 m/s', '1.5 × 10⁸ m/s', '3 × 10⁶ m/s'],
        optionsUrdu: ['3 × 10⁸ m/s', '340 m/s', '1.5 × 10⁸ m/s', '3 × 10⁶ m/s'],
        correctIndex: 0,
        chapter: 'Waves',
      },
      {
        question: 'Ohm’s law states that V = IR is valid when temperature remains:',
        questionUrdu: 'اوہم کا قانون V = IR درست رہتا ہے جب ٹمپریچر رہے:',
        options: ['Increasing', 'Decreasing', 'Constant', 'Zero'],
        optionsUrdu: ['بڑھتا ہوا', 'کم ہوتا ہوا', 'مستقل (کانسٹنٹ)', 'صفر'],
        correctIndex: 2,
        chapter: 'Electricity',
      },
      {
        question: 'Which device converts mechanical energy into electrical energy?',
        questionUrdu: 'کون سا آلہ مکینیکل انرجی کو الیکٹریکل انرجی میں تبدیل کرتا ہے؟',
        options: ['Electric Motor', 'Transformer', 'AC Generator', 'Galvanometer'],
        optionsUrdu: ['الیکٹرک موٹر', 'ٹرانسفارمر', 'AC جنریٹر', 'گیلوانومیٹر'],
        correctIndex: 2,
        chapter: 'Electromagnetism',
      },
    ],
    shortQuestions: [
      {
        text: 'Differentiate between base quantities and derived quantities with two examples each.',
        textUrdu: 'بنیادی مقداروں اور ماخوذ مقداروں میں فرق دو دو مثالوں سے واضح کریں۔',
        answerHint: 'Base: length, mass, time. Derived: velocity, force, density.',
      },
      {
        text: 'Define uniform velocity and uniform acceleration.',
        textUrdu: 'یونیفارم ویلاسٹی اور یونیفارم ایکسلریشن کی تعریف کریں۔',
        answerHint: 'Equal displacement in equal time intervals; equal velocity change in equal time.',
      },
      {
        text: 'State Newton’s Second Law of Motion and write its mathematical equation.',
        textUrdu: 'نیوٹن کا حرکت کا دوسرا قانون بیان کریں اور اس کی ریاضیاتی مساوات لکھیں۔',
        answerHint: 'F = ma; acceleration is directly proportional to net force.',
      },
      {
        text: 'Why are banking of roads and seat belts necessary for safe driving?',
        textUrdu: 'محفوظ ڈرائیونگ کے لیے سڑکوں کی بینکنگ اور سیٹ بیلٹ کیوں ضروری ہیں؟',
        answerHint: 'Banking supplies centripetal force; seat belts counter forward inertia.',
      },
      {
        text: 'Define couple and give two daily life examples.',
        textUrdu: 'کپل کی تعریف کریں اور روزمرہ زندگی سے دو مثالیں دیں۔',
        answerHint: 'Two equal opposite parallel forces not along same line; steering wheel, water tap.',
      },
      {
        text: 'State the Principle of Conservation of Energy.',
        textUrdu: 'انرجی کے کنزرویشن کا اصول بیان کریں۔',
        answerHint: 'Energy can neither be created nor destroyed, only transformed.',
      },
      {
        text: 'Define Pascal’s Law and mention one hydraulic application.',
        textUrdu: 'پاسکل کا قانون بیان کریں اور اس کا ایک ہائیڈرولک اطلاق لکھیں۔',
        answerHint: 'Pressure applied to enclosed fluid transmits equally; hydraulic press/brakes.',
      },
      {
        text: 'What is meant by Simple Harmonic Motion (SHM)? Write two conditions.',
        textUrdu: 'سمپل ہارمونک موشن سے کیا مراد ہے؟ اس کی دو شرائط تحریر کریں۔',
        answerHint: 'Restoring force proportional to displacement and directed toward mean position.',
      },
      {
        text: 'Distinguish between longitudinal waves and transverse waves.',
        textUrdu: 'لونگی ٹیوڈنل ویوز اور ٹرانسورس ویوز میں فرق واضح کریں۔',
        answerHint: 'Particle vibration parallel vs perpendicular to wave propagation.',
      },
      {
        text: 'State Coulomb’s Law and write the value of Coulomb constant k.',
        textUrdu: 'کولمب کا قانون بیان کریں اور کولمب کانسٹنٹ k کی قیمت لکھیں۔',
        answerHint: 'F = k q1 q2 / r², k = 9 × 10⁹ N·m²/C².',
      },
      {
        text: 'What is the difference between ohmic and non-ohmic conductors?',
        textUrdu: 'اوہمک اور نان اوہمک کنڈکٹرز میں کیا فرق ہے؟',
        answerHint: 'Ohmic obeys V=IR linearly (metals); non-ohmic does not (filament bulb, diode).',
      },
      {
        text: 'Define Lenz’s Law and explain how it obeys conservation of energy.',
        textUrdu: 'لینز کا قانون بیان کریں اور بتائیں کہ یہ کنزرویشن آف انرجی کے مطابق کیسے ہے؟',
        answerHint: 'Induced current opposes the cause producing it.',
      },
      {
        text: 'Write two differences between step-up and step-down transformers.',
        textUrdu: 'سٹیپ اپ اور سٹیپ ڈاؤن ٹرانسفارمر میں دو فرق تحریر کریں۔',
        answerHint: 'Secondary turns > primary (increases V) vs primary > secondary (decreases V).',
      },
      {
        text: 'Define half-life of a radioactive element and give one medical use of isotopes.',
        textUrdu: 'ریڈیو ایکٹو عنصر کی ہاف لائف کی تعریف کریں اور آئسوٹوپ کا ایک طبی استعمال لکھیں۔',
        answerHint: 'Time in which half of nuclei decay; Iodine-131 for thyroid therapy.',
      },
      {
        text: 'Why does the resistance of a metallic conductor increase with temperature?',
        textUrdu: 'ٹمپریچر بڑھنے سے دھاتی کنڈکٹر کی ریزسٹنس کیوں بڑھ جاتی ہے؟',
        answerHint: 'Increased thermal agitation causes more frequent electron-lattice collisions.',
      },
    ],
    longQuestions: [
      {
        partA: 'Derive the second and third equations of motion graphically using a velocity-time graph.',
        partAUrdu: 'ویلاسٹی ٹائم گراف کی مدد سے حرکت کی دوسری اور تیسری مساوات اخذ کریں۔',
        partB: 'A car initially moving at 20 m/s accelerates uniformly at 2 m/s² for 5 seconds. Calculate its final velocity and total distance covered.',
        partBUrdu: 'ایک کار ابتدائی ویلاسٹی 20 m/s سے حرکت کرتے ہوئے 5 سیکنڈ تک 2 m/s² کے یونیفارم ایکسلریشن سے چلتی ہے۔ اس کی آخری ویلاسٹی اور طے کردہ فاصلہ معلوم کریں۔',
      },
      {
        partA: 'State and explain the Law of Conservation of Linear Momentum with the example of two colliding spheres.',
        partAUrdu: 'لینیئر مومینٹم کے کنزرویشن کا قانون بیان کریں اور دو ٹکرانے والے کرّوں کی مثال سے وضاحت کریں۔',
        partB: 'A bullet of mass 20 g is fired from a gun of mass 5 kg with velocity 200 m/s. Find the recoil velocity of the gun.',
        partBUrdu: '5 kg ماس کی بندوق سے 20 گرام کی گولی 200 m/s کی ویلاسٹی سے چلائی جاتی ہے۔ بندوق کے پیچھے ہٹنے کی ویلاسٹی معلوم کریں۔',
      },
      {
        partA: 'Explain Kinetic Energy and Potential Energy. Derive expressions K.E = ½mv² and P.E = mgh.',
        partAUrdu: 'کائنیٹک انرجی اور پوٹینشل انرجی کی وضاحت کریں اور فارمولے K.E = ½mv² اور P.E = mgh اخذ کریں۔',
        partB: 'A machine lifts a 50 kg block vertically to a height of 12 m in 10 seconds. Calculate its power (g = 10 m/s²).',
        partBUrdu: 'ایک مشین 50 kg وزنی بلاک کو 10 سیکنڈ میں 12 میٹر بلندی تک اٹھاتی ہے۔ مشین کی پاور معلوم کریں (g = 10 m/s²)۔',
      },
    ],
    practicalPrompts: [
      {
        partA: 'Measure the volume of a solid cylinder using a Vernier Callipers. Write apparatus, formula, and record at least three observations.',
        partAUrdu: 'ورنئیر کیلیپرز کی مدد سے ایک ٹھوس سلنڈر کا وولیوم معلوم کریں۔ سامان، فارمولا اور کم از کم تین مشاہدات درج کریں۔',
        partB: 'Find acceleration due to gravity "g" using a Simple Pendulum for lengths 60 cm, 80 cm, and 100 cm.',
        partBUrdu: 'سادہ پینڈولم کی مدد سے لمبائی 60، 80 اور 100 سینٹی میٹر کے لیے "g" کی قیمت معلوم کریں۔',
      },
    ],
  },
  chemistry: {
    mcqs: [
      {
        question: 'Number of moles in 18 grams of pure water (H₂O) is:',
        questionUrdu: '18 گرام خالص پانی (H₂O) میں مولز کی تعداد ہوتی ہے:',
        options: ['0.5 mol', '1.0 mol', '2.0 mol', '18 mol'],
        optionsUrdu: ['0.5 مول', '1.0 مول', '2.0 مول', '18 مول'],
        correctIndex: 1,
        chapter: 'Ch 1',
      },
      {
        question: 'Who discovered the neutron in 1932?',
        questionUrdu: '1932 میں نیوٹران کس نے دریافت کیا؟',
        options: ['J.J. Thomson', 'Rutherford', 'James Chadwick', 'Niels Bohr'],
        optionsUrdu: ['جے جے تھامسن', 'ردرفورڈ', 'جیمز چیڈوک', 'نیلز بوہر'],
        correctIndex: 2,
        chapter: 'Ch 2',
      },
      {
        question: 'Which element has the highest electronegativity on Pauling scale?',
        questionUrdu: 'پالنگ سکیل پر کس ایلیمنٹ کی الیکٹرونیگیٹیوٹی سب سے زیادہ ہے؟',
        options: ['Chlorine', 'Oxygen', 'Nitrogen', 'Fluorine'],
        optionsUrdu: ['کلورین', 'آکسیجن', 'نائٹروجن', 'فلورین'],
        correctIndex: 3,
        chapter: 'Ch 3',
      },
      {
        question: 'Covalent bond is formed by:',
        questionUrdu: 'کوویلنٹ بانڈ بنتا ہے:',
        options: ['Complete transfer of electrons', 'Mutual sharing of electrons', 'Loss of protons', 'Electrostatic attraction of ions'],
        optionsUrdu: ['الیکٹرانز کی مکمل منتقلی سے', 'الیکٹرانز کے باہمی اشتراک سے', 'پروٹونز کے اخراج سے', 'آئنز کی کشش سے'],
        correctIndex: 1,
        chapter: 'Ch 4',
      },
      {
        question: 'Standard atmospheric pressure at sea level equals:',
        questionUrdu: 'سطح سمندر پر معیاری ایٹماسفیرک پریشر برابر ہوتا ہے:',
        options: ['760 mmHg', '100 mmHg', '76 mmHg', '1013 mmHg'],
        optionsUrdu: ['760 mmHg', '100 mmHg', '76 mmHg', '1013 mmHg'],
        correctIndex: 0,
        chapter: 'Ch 5',
      },
      {
        question: 'pH value of a neutral aqueous solution at 25°C is:',
        questionUrdu: '25°C پر نیوٹرل محلول کی pH ویلیو ہوتی ہے:',
        options: ['0', '5', '7', '14'],
        optionsUrdu: ['0', '5', '7', '14'],
        correctIndex: 2,
        chapter: 'Acids & Bases',
      },
      {
        question: 'General formula of alkanes is:',
        questionUrdu: 'الکینز کا عمومی فارمولا ہے:',
        options: ['CnH2n', 'CnH2n+2', 'CnH2n-2', 'CnHn'],
        optionsUrdu: ['CnH2n', 'CnH2n+2', 'CnH2n-2', 'CnHn'],
        correctIndex: 1,
        chapter: 'Hydrocarbons',
      },
      {
        question: 'Which gas causes depletion of the ozone layer?',
        questionUrdu: 'کون سی گیس اوزون تہہ کے خاتمے کا باعث بنتی ہے؟',
        options: ['Nitrogen', 'Argon', 'CFCs (Chlorofluorocarbons)', 'Helium'],
        optionsUrdu: ['نائٹروجن', 'آرگون', 'کلوروفلوروکاربنز (CFCs)', 'ہیلیم'],
        correctIndex: 2,
        chapter: 'Atmosphere',
      },
      {
        question: 'Molarity is defined as number of moles of solute dissolved in:',
        questionUrdu: 'مولیریٹی سے مراد سولیوٹ کے مولز کی وہ تعداد ہے جو حل ہو:',
        options: ['1 kg solvent', '1 dm³ of solution', '100 cm³ water', '1 mole solvent'],
        optionsUrdu: ['1 kg سالوینٹ میں', '1 dm³ سلوشن میں', '100 cm³ پانی میں', '1 مول سالوینٹ میں'],
        correctIndex: 1,
        chapter: 'Solutions',
      },
      {
        question: 'Functional group of carboxylic acids is:',
        questionUrdu: 'کاربوکسلک ایسڈز کا فنکشنل گروپ ہے:',
        options: ['-OH', '-CHO', '-COOH', '-CO-'],
        optionsUrdu: ['-OH', '-CHO', '-COOH', '-CO-'],
        correctIndex: 2,
        chapter: 'Organic Chemistry',
      },
    ],
    shortQuestions: [
      {
        text: 'Define empirical formula and molecular formula with one example.',
        textUrdu: 'امپیریکل فارمولا اور مالیکیولر فارمولا کی تعریف ایک ایک مثال سے کریں۔',
        answerHint: 'Empirical shows simplest ratio (CH); molecular shows actual atoms (C6H6).',
      },
      {
        text: 'Write three defects of Rutherford’s atomic model.',
        textUrdu: 'ردرفورڈ کے ایٹمی ماڈل کے تین نقائص تحریر کریں۔',
        answerHint: 'Could not explain stability of atom or line spectrum.',
      },
      {
        text: 'Define ionization energy and explain its trend across a period.',
        textUrdu: 'آئیونائزیشن انرجی کی تعریف کریں اور پیریڈ میں اس کا رجحان بیان کریں۔',
        answerHint: 'Energy needed to remove valence electron; increases left to right.',
      },
      {
        text: 'Why do ionic compounds have high melting and boiling points?',
        textUrdu: 'آئیونک کمپاؤنڈز کے میلٹنگ اور بوائلنگ پوائنٹس زیادہ کیوں ہوتے ہیں؟',
        answerHint: 'Strong electrostatic forces in crystal lattice require high thermal energy.',
      },
      {
        text: 'State Boyle’s Law and write its mathematical form.',
        textUrdu: 'بوائل کا قانون بیان کریں اور اس کی ریاضیاتی شکل لکھیں۔',
        answerHint: 'At constant T, P is inversely proportional to V (PV = k).',
      },
      {
        text: 'Differentiate between saturated and unsaturated solutions.',
        textUrdu: 'سیچوریٹڈ اور ان سیچوریٹڈ سلوشن میں فرق واضح کریں۔',
        answerHint: 'Cannot dissolve more solute at given T vs can dissolve more solute.',
      },
      {
        text: 'Define oxidation and reduction in terms of electron transfer.',
        textUrdu: 'الیکٹرانز کی منتقلی کے لحاظ سے آکسیڈیشن اور ریڈکشن کی تعریف کریں۔',
        answerHint: 'Oxidation is loss of electrons; reduction is gain of electrons.',
      },
      {
        text: 'State Law of Mass Action and write Kc expression for N₂ + 3H₂ ⇌ 2NH₃.',
        textUrdu: 'لاء آف ماس ایکشن بیان کریں اور N₂ + 3H₂ ⇌ 2NH₃ کے لیے Kc کی مساوات لکھیں۔',
        answerHint: 'Rate proportional to active masses; Kc = [NH3]^2 / ([N2][H2]^3).',
      },
      {
        text: 'Write two physical properties and two uses of Ethyne (Acetylene).',
        textUrdu: 'ایتھائن (ایسیٹیلین) کی دو طبعی خصوصیات اور دو استعمالات لکھیں۔',
        answerHint: 'Colorless gas, garlic odor; oxy-acetylene welding and ripening fruits.',
      },
      {
        text: 'What is meant by temporary and permanent hardness of water?',
        textUrdu: 'پانی کی عارضی اور مستقل ہارڈنس سے کیا مراد ہے؟',
        answerHint: 'Temporary due to Ca/Mg bicarbonates; permanent due to chlorides/sulfates.',
      },
      {
        text: 'Define functional group and write formulas of Alcohol and Aldehyde groups.',
        textUrdu: 'فنکشنل گروپ کی تعریف کریں اور الکوحل و ایلڈیہائیڈ گروپس کے فارمولے لکھیں۔',
        answerHint: '-OH (hydroxyl) and -CHO (formyl).',
      },
      {
        text: 'Explain why greenhouse gases cause global warming.',
        textUrdu: 'گرین ہاؤس گیسیں گلوبل وارمنگ کا باعث کیوں بنتی ہیں؟',
        answerHint: 'Trap outgoing infrared radiation from Earth surface.',
      },
    ],
    longQuestions: [
      {
        partA: 'Describe Bohr’s Atomic Theory postulates and explain how Bohr accounted for the stability of the hydrogen atom.',
        partAUrdu: 'بوہر کی ایٹمی تھیوری کے مفروضے بیان کریں اور وضاحت کریں کہ ایٹم کا استحکام کیسے ثابت ہوتا ہے۔',
        partB: 'Calculate the number of moles and molecules present in 110 grams of Carbon Dioxide (CO₂).',
        partBUrdu: '110 گرام کاربن ڈائی آکسائیڈ (CO₂) میں موجود مولز اور مالیکیولز کی تعداد معلوم کریں۔',
      },
      {
        partA: 'Define Hydrogen Bonding. Explain with diagrams how hydrogen bonding affects the physical properties of water and ice.',
        partAUrdu: 'ہائیڈروجن بانڈنگ کی تعریف کریں اور وضاحت کریں کہ یہ پانی اور برف کی طبعی خصوصیات پر کیسے اثر انداز ہوتی ہے۔',
        partB: 'Write down four differences between covalent compounds and ionic compounds.',
        partBUrdu: 'کوویلنٹ کمپاؤنڈز اور آئیونک کمپاؤنڈز میں چار فرق تحریر کریں۔',
      },
      {
        partA: 'Explain the manufacture of Ammonia by Haber’s Process with balanced equation and optimum conditions.',
        partAUrdu: 'ہیبر کے طریقے سے امونیا کی تیاری متوازن مساوات اور موزوں شرائط کے ساتھ بیان کریں۔',
        partB: 'Explain Lowry-Bronsted concept of Acids and Bases with conjugate acid-base pairs.',
        partBUrdu: 'ایسڈز اور بیسز کا لوری برونسٹڈ نظریہ کونجوگیٹ جوڑوں کی مثال سے بیان کریں۔',
      },
    ],
    practicalPrompts: [
      {
        partA: 'Standardize given HCl solution using standard 0.1M Na₂CO₃ solution by titration. Write equation, indicator, and concordant readings.',
        partAUrdu: '0.1M Na₂CO₃ کے معیاری محلول سے دیے گئے HCl محلول کی سٹینڈرڈائزیشن کریں۔ مساوات اور ریڈنگ ٹیبل لکھیں۔',
        partB: 'Identify the acidic and basic radicals present in the given salt.',
        partBUrdu: 'دیے گئے نمک میں موجود ایسڈک اور بیسک ریڈیکلز کی شناخت کریں۔',
      },
    ],
  },
  biology: {
    mcqs: [
      {
        question: 'The structural and functional unit of the nervous system is:',
        questionUrdu: 'نروس سسٹم کی ساختی اور فعلی اکائی ہے:',
        options: ['Nephron', 'Neuron', 'Alveolus', 'Sarcomere'],
        optionsUrdu: ['نیفرون', 'نیوران', 'ایلویولس', 'سارکومئیر'],
        correctIndex: 1,
        chapter: 'Coordination',
      },
      {
        question: 'Site of light-dependent reactions of photosynthesis in chloroplast is:',
        questionUrdu: 'کلوروپلاسٹ میں فوٹو سنتھیسز کے لائٹ ری ایکشنز کی جگہ ہے:',
        options: ['Stroma', 'Thylakoid membranes', 'Outer envelope', 'Cristae'],
        optionsUrdu: ['سٹروما', 'تھائیلاکائڈ ممبرینز', 'بیرونی غلاف', 'کرسٹی'],
        correctIndex: 1,
        chapter: 'Bioenergetics',
      },
      {
        question: 'Which blood cells lack a nucleus in mature mammals?',
        questionUrdu: 'بالغ ممالیہ کے کون سے بلڈ سیلز میں نیوکلیس نہیں ہوتا؟',
        options: ['Leukocytes', 'Thrombocytes', 'Erythrocytes (RBCs)', 'Lymphocytes'],
        optionsUrdu: ['وائٹ بلڈ سیلز', 'پلیٹ لیٹس', 'ریڈ بلڈ سیلز', 'لیمفوسائٹس'],
        correctIndex: 2,
        chapter: 'Transport',
      },
      {
        question: 'The scientific name of frog is:',
        questionUrdu: 'مینڈک کا سائنسی نام ہے:',
        options: ['Homo sapiens', 'Rana tigrina', 'Brassica campestris', 'Allium cepa'],
        optionsUrdu: ['ہومو سیپینز', 'رانا ٹگرینا', 'براسیکا کیمپسٹرس', 'ایلیم سیپا'],
        correctIndex: 1,
        chapter: 'Biodiversity',
      },
      {
        question: 'Enzyme pepsin works best in the stomach at pH around:',
        questionUrdu: 'معدے میں پیپسن انزائم کس pH پر بہترین کام کرتا ہے؟',
        options: ['2.0', '7.0', '8.5', '10.0'],
        optionsUrdu: ['2.0', '7.0', '8.5', '10.0'],
        correctIndex: 0,
        chapter: 'Enzymes',
      },
      {
        question: 'During mitosis, chromosomes align at the equator of cell in:',
        questionUrdu: 'مائی ٹوسس کے دوران کروموسومز سیل کے وسط میں کس مرحلے میں جمع ہوتے ہیں؟',
        options: ['Prophase', 'Metaphase', 'Anaphase', 'Telophase'],
        optionsUrdu: ['پروفیز', 'میٹافیز', 'اینافیز', 'ٹیلوتیز'],
        correctIndex: 1,
        chapter: 'Cell Cycle',
      },
      {
        question: 'Total number of chromosomes in a normal human body cell is:',
        questionUrdu: 'نارمل انسانی جسم کے خلیے میں کروموسومز کی کل تعداد ہے:',
        options: ['23', '44', '46', '48'],
        optionsUrdu: ['23', '44', '46', '48'],
        correctIndex: 2,
        chapter: 'Inheritance',
      },
      {
        question: 'Which gland is known as the "Master Gland" of endocrine system?',
        questionUrdu: 'اینڈوکرائن سسٹم کا "ماسٹر گلینڈ" کسے کہا جاتا ہے؟',
        options: ['Thyroid', 'Adrenal', 'Pituitary', 'Pancreas'],
        optionsUrdu: ['تھائیرائیڈ', 'ایڈرینل', 'پچوٹری گلینڈ', 'لبلبہ'],
        correctIndex: 2,
        chapter: 'Endocrinology',
      },
      {
        question: 'Nitrogen-fixing bacteria commonly live in root nodules of:',
        questionUrdu: 'نائٹروجن فکس کرنے والے بیکٹیریا عام طور پر کن پودوں کی جڑوں میں رہتے ہیں؟',
        options: ['Wheat', 'Leguminous plants', 'Maize', 'Rice'],
        optionsUrdu: ['گندم', 'پھلی دار پودے', 'مکئی', 'چاول'],
        correctIndex: 1,
        chapter: 'Ecology',
      },
      {
        question: 'The process of ultrafiltration in kidney takes place inside:',
        questionUrdu: 'گردے میں الٹرا فلٹریشن کا عمل کہاں ہوتا ہے؟',
        options: ['Loop of Henle', 'Bowman’s Capsule / Glomerulus', 'Collecting Duct', 'Ureter'],
        optionsUrdu: ['لوپ آف ہینلے', 'گلومیرولس / بومین کیپسول', 'کلیکٹنگ ڈکٹ', 'یوریٹر'],
        correctIndex: 1,
        chapter: 'Homeostasis',
      },
    ],
    shortQuestions: [
      {
        text: 'Differentiate between prokaryotic and eukaryotic cells with two differences.',
        textUrdu: 'پروکیریوٹک اور یوکیریوٹک سیلز میں دو واضح فرق تحریر کریں۔',
        answerHint: 'Prokaryotes lack true nucleus and membrane-bound organelles.',
      },
      {
        text: 'What is binomial nomenclature? Who introduced this system?',
        textUrdu: 'بائی نومئیل نومنکلیچر سے کیا مراد ہے؟ یہ نظام کس نے متعارف کروایا؟',
        answerHint: 'Two-part Latin naming (Genus + species) introduced by Carolus Linnaeus.',
      },
      {
        text: 'Define lock-and-key model of enzyme action.',
        textUrdu: 'انزائم کے کام کا لاک اینڈ کی ماڈل بیان کریں۔',
        answerHint: 'Specific substrate fits precisely into enzyme active site.',
      },
      {
        text: 'Write two differences between aerobic and anaerobic respiration.',
        textUrdu: 'ایروبک اور این ایروبک ریسپائریشن میں دو فرق تحریر کریں۔',
        answerHint: 'Uses O2, produces 36–38 ATP vs no O2, produces 2 ATP.',
      },
      {
        text: 'Why is transpiration called a necessary evil for plants?',
        textUrdu: 'پودوں کے لیے ٹرانسپائریشن کو ایک ضروری برائی کیوں کہا جاتا ہے؟',
        answerHint: 'Causes water loss/wilting, yet drives ascent of sap and cooling.',
      },
      {
        text: 'List the two main structural parts of a Nephron.',
        textUrdu: 'نیفرون کے دو بنیادی حصوں کے نام لکھیں۔',
        answerHint: 'Renal corpuscle (glomerulus + Bowman capsule) and renal tubule.',
      },
      {
        text: 'Differentiate between sensory, motor, and interneurons.',
        textUrdu: 'سینسری، موٹر اور انٹرنیورانز میں فرق تحریر کریں۔',
        answerHint: 'Carry impulses to CNS, from CNS to effectors, and connect within CNS.',
      },
      {
        text: 'Define genotype and phenotype with one example from pea plant.',
        textUrdu: 'جینوٹائپ اور فینوٹائپ کی تعریف مٹر کے پودے کی مثال سے کریں۔',
        answerHint: 'Genetic makeup (TT/Tt) vs observable trait (Tall).',
      },
      {
        text: 'What is meant by symbiosis? Differentiate mutualism and parasitism.',
        textUrdu: 'سمبائیوسس سے کیا مراد ہے؟ میوچوئل ازم اور پیراسائٹزم میں فرق بیان کریں۔',
        answerHint: 'Both benefit vs one benefits at host’s expense.',
      },
      {
        text: 'Write two medical uses of Genetic Engineering (Recombinant DNA).',
        textUrdu: 'جینیٹک انجینئرنگ کے دو طبی استعمالات تحریر کریں۔',
        answerHint: 'Human insulin production, human growth hormone, vaccines.',
      },
      {
        text: 'Define homeostasis and name two homeostatic organs in humans.',
        textUrdu: 'ہومیوسٹیسس کی تعریف کریں اور انسان میں دو ہومیوسٹیٹک اعضاء کے نام لکھیں۔',
        answerHint: 'Maintenance of internal equilibrium; skin, lungs, kidneys.',
      },
      {
        text: 'Explain the significance of meiosis in sexual reproduction.',
        textUrdu: 'جنسی تولید میں می اوسس کی اہمیت بیان کریں۔',
        answerHint: 'Halves chromosome number and creates genetic variation via crossing over.',
      },
    ],
    longQuestions: [
      {
        partA: 'Explain the structure and functions of Mitochondria and Chloroplast with neat labeled diagrams.',
        partAUrdu: 'مائٹو کونڈریا اور کلوروپلاسٹ کی ساخت اور افعال واضح شکلوں کی مدد سے بیان کریں۔',
        partB: 'Write a detailed note on any four branches of Biology.',
        partBUrdu: 'بائیولوجی کی کسی چار شاخوں پر تفصیلی نوٹ تحریر کریں۔',
      },
      {
        partA: 'Describe the human heart chambers, valves, and double circulation pathway.',
        partAUrdu: 'انسانی دل کے خانوں، والوز اور خون کی دوہری گردش کا راستہ تفصیل سے بیان کریں۔',
        partB: 'Explain the mechanism of breathing (inhalation and exhalation) in humans.',
        partBUrdu: 'انسان میں سانس لینے (انہیلیشن اور ایکسہیلیشن) کے عمل کی وضاحت کریں۔',
      },
      {
        partA: 'State and explain Mendel’s Law of Independent Assortment with a dihybrid cross checkerboard.',
        partAUrdu: 'مینڈل کا لاء آف انڈیپینڈنٹ اسورٹمنٹ ڈائی ہائبرڈ کراس کی مدد سے بیان کریں۔',
        partB: 'Describe the structure of DNA (Watson & Crick model) with base-pairing rules.',
        partBUrdu: 'ڈی این اے (واٹسن اور کرک ماڈل) کی ساخت بیان کریں۔',
      },
    ],
    practicalPrompts: [
      {
        partA: 'Prepare temporary mount of onion epidermal peel and draw labeled diagram under microscope.',
        partAUrdu: 'پیاز کی جھلی کی عارضی سلائیڈ تیار کریں اور مائیکروسکوپ کے نیچے مشاہدہ کر کے لیبل شدہ شکل بنائیں۔',
        partB: 'Perform biochemical tests for Starch (Iodine test) and Reducing Sugars (Benedict’s test).',
        partBUrdu: 'سٹارچ اور شوگر کی شناخت کے لیے بائیوکیمیکل ٹیسٹ انجام دیں۔',
      },
    ],
  },
  'mathematics 9th': {
    mcqs: [
      {
        question: 'Order of transpose of a matrix of order 2 × 3 is:',
        questionUrdu: '2 × 3 مرتبہ کے قالب کے ٹرانسپوز کا مرتبہ ہوتا ہے:',
        options: ['2 × 3', '3 × 2', '1 × 3', '3 × 1'],
        optionsUrdu: ['2 × 3', '3 × 2', '1 × 3', '3 × 1'],
        correctIndex: 1,
        chapter: 'Unit 1: Matrices and Determinants',
      },
      {
        question: 'If A = [2  6; 3  x] is a singular matrix, then x is equal to:',
        questionUrdu: 'اگر قالب A = [2  6; 3  x] نادر قالب ہو تو x کی قیمت ہوگی:',
        options: ['4', '6', '9', '12'],
        optionsUrdu: ['4', '6', '9', '12'],
        correctIndex: 2,
        chapter: 'Unit 1: Matrices and Determinants',
      },
      {
        question: 'Value of i² (iota square) in complex numbers is:',
        questionUrdu: 'کمپلیکس نمبرز میں i² کی قیمت برابر ہوتی ہے:',
        options: ['1', '-1', 'i', '-i'],
        optionsUrdu: ['1', '-1', 'i', '-i'],
        correctIndex: 1,
        chapter: 'Unit 2: Real and Complex Numbers',
      },
      {
        question: 'Conjugate of complex number 5 - 3i is:',
        questionUrdu: 'کمپلیکس نمبر 5 - 3i کا کونجوگیٹ ہے:',
        options: ['-5 - 3i', '5 + 3i', '-5 + 3i', '3 - 5i'],
        optionsUrdu: ['-5 - 3i', '5 + 3i', '-5 + 3i', '3 - 5i'],
        correctIndex: 1,
        chapter: 'Unit 2: Real and Complex Numbers',
      },
      {
        question: 'If log₁₀(x) = 2, then value of x is:',
        questionUrdu: 'اگر log₁₀(x) = 2 ہو تو x کی قیمت ہے:',
        options: ['20', '100', '1000', '2'],
        optionsUrdu: ['20', '100', '1000', '2'],
        correctIndex: 1,
        chapter: 'Unit 3: Logarithms',
      },
      {
        question: 'Scientific notation of 0.00064 is:',
        questionUrdu: 'عدد 0.00064 کی سائنسی ترقیم ہے:',
        options: ['6.4 × 10⁻⁴', '6.4 × 10⁴', '64 × 10⁻⁵', '0.64 × 10⁻³'],
        optionsUrdu: ['6.4 × 10⁻⁴', '6.4 × 10⁴', '64 × 10⁻⁵', '0.64 × 10⁻³'],
        correctIndex: 0,
        chapter: 'Unit 3: Logarithms',
      },
      {
        question: 'Conjugate of surd (3 + √5) is:',
        questionUrdu: 'مقدارِ اصم (3 + √5) کا زوجِ جملہ (Conjugate) ہے:',
        options: ['3 - √5', '-3 + √5', '√5 - 3', '3 + √5'],
        optionsUrdu: ['3 - √5', '-3 + √5', '√5 - 3', '3 + √5'],
        correctIndex: 0,
        chapter: 'Unit 4: Algebraic Expressions & Formulas',
      },
      {
        question: 'Factors of algebraic expression x² - 7x + 12 are:',
        questionUrdu: 'الجبری جملے x² - 7x + 12 کے اجزائے ضربی ہیں:',
        options: ['(x + 3)(x + 4)', '(x - 3)(x - 4)', '(x - 6)(x - 2)', '(x + 6)(x - 2)'],
        optionsUrdu: ['(x + 3)(x + 4)', '(x - 3)(x - 4)', '(x - 6)(x - 2)', '(x + 6)(x - 2)'],
        correctIndex: 1,
        chapter: 'Unit 5: Factorization',
      },
      {
        question: 'HCF of p³q - pq³ and p⁵q² - p²q⁵ contains common factor:',
        questionUrdu: 'p³q - pq³ اور p⁵q² - p²q⁵ کا عادِ اعظم (HCF) مشتمل ہے:',
        options: ['pq(p - q)', 'p²q²(p - q)', 'pq(p + q)', 'p²q²'],
        optionsUrdu: ['pq(p - q)', 'p²q²(p - q)', 'pq(p + q)', 'p²q²'],
        correctIndex: 0,
        chapter: 'Unit 6: Algebraic Manipulation',
      },
      {
        question: 'x = 0 is a solution of the inequality:',
        questionUrdu: 'x = 0 کس غیر مساوات کا حل ہے؟',
        options: ['x > 0', '3x + 5 < 0', 'x + 2 < 0', 'x - 2 < 0'],
        optionsUrdu: ['x > 0', '3x + 5 < 0', 'x + 2 < 0', 'x - 2 < 0'],
        correctIndex: 3,
        chapter: 'Unit 7: Linear Equations & Inequalities',
      },
      {
        question: 'Point (-3, 5) lies in which quadrant of the Cartesian plane?',
        questionUrdu: 'نقطہ (-3, 5) کارٹیسین مستوی کے کس ربع میں واقع ہے؟',
        options: ['I', 'II', 'III', 'IV'],
        optionsUrdu: ['پہلا ربع (I)', 'دوسرا ربع (II)', 'تیسرا ربع (III)', 'چوتھا ربع (IV)'],
        correctIndex: 1,
        chapter: 'Unit 8: Linear Graphs & Their Application',
      },
      {
        question: 'Distance between points A(0, 0) and B(3, 4) is:',
        questionUrdu: 'نقاط A(0, 0) اور B(3, 4) کے درمیان فاصلہ ہے:',
        options: ['7', '5', '1', '25'],
        optionsUrdu: ['7', '5', '1', '25'],
        correctIndex: 1,
        chapter: 'Unit 9: Introduction to Coordinate Geometry',
      },
      {
        question: 'Midpoint of line segment joining (2, 2) and (4, 6) is:',
        questionUrdu: 'نقاط (2, 2) اور (4, 6) کو ملانے والے قطعہ خط کا درمیانی نقطہ ہے:',
        options: ['(3, 4)', '(2, 4)', '(6, 8)', '(1, 2)'],
        optionsUrdu: ['(3, 4)', '(2, 4)', '(6, 8)', '(1, 2)'],
        correctIndex: 0,
        chapter: 'Unit 9: Introduction to Coordinate Geometry',
      },
      {
        question: 'Symbol used to denote congruence between two triangles is:',
        questionUrdu: 'دو مثلثوں کی متماثلت کو ظاہر کرنے کے لیے علامت استعمال ہوتی ہے:',
        options: ['=', '≅', '↔', '⊥'],
        optionsUrdu: ['=', '≅', '↔', '⊥'],
        correctIndex: 1,
        chapter: 'Unit 10: Congruent Triangles',
      },
      {
        question: 'In a right-angled triangle with hypotenuse 13 cm and one leg 5 cm, the other leg is:',
        questionUrdu: 'قائمۃ الزاویہ مثلث میں وتر 13 cm اور ایک ضلع 5 cm ہو تو دوسرا ضلع ہوگا:',
        options: ['8 cm', '10 cm', '12 cm', '18 cm'],
        optionsUrdu: ['8 cm', '10 cm', '12 cm', '18 cm'],
        correctIndex: 2,
        chapter: 'Unit 15: Pythagoras’ Theorem',
      },
    ],
    shortQuestions: [
      {
        text: 'Define a scalar matrix and give one example.',
        textUrdu: 'اسکیلر قالب کی تعریف کریں اور ایک مثال دیں۔',
        answerHint: 'Diagonal matrix whose diagonal entries are equal and non-zero (e.g. diag(3,3)).',
        chapter: 'Unit 1: Matrices and Determinants',
      },
      {
        text: 'Find the product of matrices [1  2] and [4; -3].',
        textUrdu: 'قالبوں [1  2] اور [4; -3] کا حاصلِ ضرب معلوم کریں۔',
        answerHint: '[1(4) + 2(-3)] = [-2].',
        chapter: 'Unit 1: Matrices and Determinants',
      },
      {
        text: 'Evaluate (-i)¹⁹ and write in form a + bi.',
        textUrdu: '(-i)¹⁹ کی قیمت معلوم کریں اور a + bi کی شکل میں لکھیں۔',
        answerHint: '-(-i) = i = 0 + i.',
        chapter: 'Unit 2: Real and Complex Numbers',
      },
      {
        text: 'Simplify (2 + 3i)(4 - i) into standard complex form a + bi.',
        textUrdu: 'مختصر کریں (2 + 3i)(4 - i) اور a + bi کی شکل میں تحریر کریں۔',
        answerHint: '11 + 10i.',
        chapter: 'Unit 2: Real and Complex Numbers',
      },
      {
        text: 'Find the value of x if logₓ(64) = 2.',
        textUrdu: 'x کی قیمت معلوم کریں اگر logₓ(64) = 2 ہو۔',
        answerHint: 'x² = 64 => x = 8.',
        chapter: 'Unit 3: Logarithms',
      },
      {
        text: 'Express as a single logarithm: log 21 + log 5 - log 7.',
        textUrdu: 'واحد لوگارتھم کی شکل میں لکھیں: log 21 + log 5 - log 7۔',
        answerHint: 'log((21 × 5) / 7) = log 15.',
        chapter: 'Unit 3: Logarithms',
      },
      {
        text: 'If x + 1/x = 5, find the value of x² + 1/x².',
        textUrdu: 'اگر x + 1/x = 5 ہو تو x² + 1/x² کی قیمت معلوم کریں۔',
        answerHint: '(5)² - 2 = 23.',
        chapter: 'Unit 4: Algebraic Expressions & Formulas',
      },
      {
        text: 'Rationalize the denominator of 2 / (√5 + √3).',
        textUrdu: '2 / (√5 + √3) کے مخرج کو ناطق بنائیں۔',
        answerHint: 'Multiply by (√5 - √3) => √5 - √3.',
        chapter: 'Unit 4: Algebraic Expressions & Formulas',
      },
      {
        text: 'Factorize completely: x² - 7x + 12.',
        textUrdu: 'مکمل تجزی کریں: x² - 7x + 12۔',
        answerHint: '(x - 3)(x - 4).',
        chapter: 'Unit 5: Factorization',
      },
      {
        text: 'Use Remainder Theorem to find the remainder when x³ + 2x² - 5x + 4 is divided by (x - 1).',
        textUrdu: 'مسئلہ باقی کی مدد سے x³ + 2x² - 5x + 4 کو (x - 1) پر تقسیم کرنے پر باقی معلوم کریں۔',
        answerHint: 'P(1) = 1 + 2 - 5 + 4 = 2.',
        chapter: 'Unit 5: Factorization',
      },
      {
        text: 'Find the HCF of 39x⁷y³z and 91x⁵y⁶z⁷ by factorization.',
        textUrdu: '39x⁷y³z اور 91x⁵y⁶z⁷ کا عادِ اعظم (HCF) بذریعہ تجزی معلوم کریں۔',
        answerHint: '13x⁵y³z.',
        chapter: 'Unit 6: Algebraic Manipulation',
      },
      {
        text: 'Find the square root of 4x² - 12x + 9 by factorization.',
        textUrdu: 'بذریعہ تجزی 4x² - 12x + 9 کا جذر المربع معلوم کریں۔',
        answerHint: '±(2x - 3).',
        chapter: 'Unit 6: Algebraic Manipulation',
      },
      {
        text: 'Solve the radical equation √(2x - 3) - 7 = 0.',
        textUrdu: 'جذری مساوات √(2x - 3) - 7 = 0 کو حل کریں۔',
        answerHint: '2x - 3 = 49 => x = 26.',
        chapter: 'Unit 7: Linear Equations & Inequalities',
      },
      {
        text: 'Solve the absolute value equation |3x - 5| = 4.',
        textUrdu: 'مطلق قیمت والی مساوات |3x - 5| = 4 کو حل کریں۔',
        answerHint: 'x = 3, 1/3.',
        chapter: 'Unit 7: Linear Equations & Inequalities',
      },
      {
        text: 'Find m and c of the line 2x + y - 3 = 0 by expressing in form y = mx + c.',
        textUrdu: 'خط 2x + y - 3 = 0 کو y = mx + c کی شکل میں لکھ کر m اور c کی قیمت معلوم کریں۔',
        answerHint: 'm = -2, c = 3.',
        chapter: 'Unit 8: Linear Graphs & Their Application',
      },
      {
        text: 'Find the distance between points P(2, -3) and Q(6, 5).',
        textUrdu: 'نقاط P(2, -3) اور Q(6, 5) کے درمیان فاصلہ معلوم کریں۔',
        answerHint: '√(16 + 64) = √80 = 4√5.',
        chapter: 'Unit 9: Introduction to Coordinate Geometry',
      },
      {
        text: 'Define an equilateral triangle and write its angle property.',
        textUrdu: 'مساوی الاضلاع مثلث کی تعریف کریں اور اس کے زاویوں کی خصوصیت لکھیں۔',
        answerHint: 'All three sides equal; each interior angle is 60°.',
        chapter: 'Unit 10: Congruent Triangles',
      },
      {
        text: 'State SAS postulate for congruency of two triangles.',
        textUrdu: 'دو مثلثوں کی متماثلت کا ض۔ز۔ض (SAS) موضوعہ بیان کریں۔',
        answerHint: 'Two sides and included angle congruent to corresponding parts.',
        chapter: 'Unit 10: Congruent Triangles',
      },
      {
        text: 'In a parallelogram ABCD, if m∠A = 75°, find measures of remaining angles.',
        textUrdu: 'متوازی الاضلاع ABCD میں اگر m∠A = 75° ہو تو باقی زاویوں کی مقدار معلوم کریں۔',
        answerHint: '∠C = 75°, ∠B = ∠D = 105°.',
        chapter: 'Unit 11: Parallelograms and Triangles',
      },
      {
        text: 'Define bisector of a line segment and bisector of an angle.',
        textUrdu: 'قطعہ خط کے ناصف اور زاویے کے ناصف کی تعریف کریں۔',
        answerHint: 'Divides line segment or angle into two equal parts.',
        chapter: 'Unit 12: Line Bisectors & Angle Bisectors',
      },
      {
        text: 'Can 3 cm, 4 cm, and 7 cm be lengths of sides of a triangle? Give reason.',
        textUrdu: 'کیا 3 cm، 4 cm اور 7 cm کسی مثلث کے اضلاع ہو سکتے ہیں؟ وجہ بیان کریں۔',
        answerHint: 'No, 3 + 4 = 7 is not greater than 7.',
        chapter: 'Unit 13: Sides & Angles of a Triangle',
      },
      {
        text: 'Define similar triangles and state how they differ from congruent triangles.',
        textUrdu: 'متشابہ مثلثوں کی تعریف کریں اور متماثل مثلثوں سے فرق بیان کریں۔',
        answerHint: 'Corresponding angles equal and sides proportional.',
        chapter: 'Unit 14: Ratio and Proportion',
      },
      {
        text: 'State Pythagoras’ Theorem with formula for right triangle ABC (∠C = 90°).',
        textUrdu: 'قائمۃ الزاویہ مثلث ABC (∠C = 90°) کے لیے مسئلہ فیثاغورث بیان کریں۔',
        answerHint: 'c² = a² + b².',
        chapter: 'Unit 15: Pythagoras’ Theorem',
      },
      {
        text: 'Define area of a closed figure and incentre of a triangle.',
        textUrdu: 'بند شکل کے رقبے اور مثلث کے محصور مرکز (Incentre) کی تعریف کریں۔',
        answerHint: 'Region enclosed by boundary; concurrency point of angle bisectors.',
        chapter: 'Unit 16: Theorems Related with Area',
      },
      {
        text: 'Define orthocentre and circumcentre of a triangle.',
        textUrdu: 'مثلث کے عمودی مرکز (Orthocentre) اور محاصرہ مرکز (Circumcentre) کی تعریف کریں۔',
        answerHint: 'Intersection of altitudes; intersection of perpendicular bisectors.',
        chapter: 'Unit 17: Practical Geometry — Triangles',
      },
    ],
    longQuestions: [
      {
        partA: 'Solve the system of linear equations using Matrix Inversion Method or Cramer’s Rule: 2x + 3y = 8, 5x - y = 3.',
        partAUrdu: 'قالبوں کے معکوس یا کریمر کے قانون سے حل کریں: 2x + 3y = 8، 5x - y = 3۔',
        partB: 'Simplify completely: (216)^(2/3) × (25)^(1/2) ÷ (0.04)^(-1/2).',
        partBUrdu: 'مختصر کریں: (216)^(2/3) × (25)^(1/2) ÷ (0.04)^(-1/2)۔',
        chapter: 'Unit 1 & Unit 2',
      },
      {
        partA: 'Use log tables / logarithm laws to evaluate: (0.678 × 9.01) / 0.0234.',
        partAUrdu: 'لوگارتھم کے جدول / قوانین کی مدد سے قیمت معلوم کریں: (0.678 × 9.01) / 0.0234۔',
        partB: 'If x = 2 - √3, find the value of x² + 1/x² and x⁴ + 1/x⁴.',
        partBUrdu: 'اگر x = 2 - √3 ہو تو x² + 1/x² اور x⁴ + 1/x⁴ کی قیمت معلوم کریں۔',
        chapter: 'Unit 3 & Unit 4',
      },
      {
        partA: 'Factorize the cubic polynomial by Factor Theorem: x³ - 2x² - x + 2.',
        partAUrdu: 'مسئلہ تجزی کی مدد سے کثیر رقمی کی تجزی کریں: x³ - 2x² - x + 2۔',
        partB: 'Find the square root by division method: x⁴ - 10x³ + 37x² - 60x + 36.',
        partBUrdu: 'بذریعہ تقسیم جذر المربع معلوم کریں: x⁴ - 10x³ + 37x² - 60x + 36۔',
        chapter: 'Unit 5 & Unit 6',
      },
      {
        partA: 'Solve the equation and check for extraneous roots: √(3x + 100) - x = 4.',
        partAUrdu: 'مساوات کو حل کریں اور اضافی اصل کی پڑتال کریں: √(3x + 100) - x = 4۔',
        partB: 'Construct triangle ABC with mAB = 5.3 cm, m∠A = 45°, m∠B = 30°, and draw its angle bisectors to verify concurrency.',
        partBUrdu: 'مثلث ABC بنائیں جس میں mAB = 5.3 cm، m∠A = 45°، m∠B = 30° ہو اور زاویوں کے ناصف کھینچیں۔',
        chapter: 'Unit 7 & Unit 17',
      },
      {
        partA: '(COMPULSORY THEOREM) Prove that any point on the right bisector of a line segment is equidistant from its end points.  OR  Prove that triangles on the same base and of the same altitude are equal in area.',
        partAUrdu: '(لازمی مسئلہ) ثابت کریں کہ کسی قطعہ خط کے عمودی ناصف پر واقع ہر نقطہ اس کے سروں سے مساوی الفاصلہ ہوتا ہے۔ یا ثابت کریں کہ ایک ہی قاعدے اور برابر ارتفاع والی مثلثیں رقبے میں برابر ہوتی ہیں۔',
        partB: '',
        partBUrdu: '',
        chapter: 'Unit 12 / Unit 16',
      },
    ],
    practicalPrompts: [
      {
        partA: 'Construct triangle ABC where AB = 5.5 cm, BC = 6 cm, m∠B = 60°, and draw perpendicular bisectors of its sides.',
        partAUrdu: 'مثلث ABC بنائیں جس میں AB = 5.5 cm، BC = 6 cm، m∠B = 60° ہو اور اضلاع کے عمودی ناصف کھینچیں۔',
        partB: 'Draw the graph of y = 2x + 3 for values of x from -2 to 3.',
        partBUrdu: 'x کی قیمتوں -2 سے 3 تک کے لیے مساوات y = 2x + 3 کا گراف بنائیں۔',
      },
    ],
  },
  'mathematics 10th': {
    mcqs: [
      {
        question: 'Standard form of a quadratic equation is:',
        questionUrdu: 'دو درجی مساوات کی معیاری شکل ہے:',
        options: ['bx + c = 0', 'ax² + bx + c = 0 (a ≠ 0)', 'ax³ + bx = 0', 'ax² = 0'],
        optionsUrdu: ['bx + c = 0', 'ax² + bx + c = 0 (a ≠ 0)', 'ax³ + bx = 0', 'ax² = 0'],
        correctIndex: 1,
        chapter: 'Unit 1: Quadratic Equations',
      },
      {
        question: 'Number of methods to solve a quadratic equation is:',
        questionUrdu: 'دو درجی مساوات کو حل کرنے کے طریقوں کی تعداد ہے:',
        options: ['1', '2', '3', '4'],
        optionsUrdu: ['1', '2', '3', '4'],
        correctIndex: 2,
        chapter: 'Unit 1: Quadratic Equations',
      },
      {
        question: 'The discriminant of ax² + bx + c = 0 is:',
        questionUrdu: 'دو درجی مساوات ax² + bx + c = 0 کا فرق کنندہ (Discriminant) ہے:',
        options: ['b² - 4ac', 'b² + 4ac', '4ac - b²', '√(b² - 4ac)'],
        optionsUrdu: ['b² - 4ac', 'b² + 4ac', '4ac - b²', '√(b² - 4ac)'],
        correctIndex: 0,
        chapter: 'Unit 2: Theory of Quadratic Equations',
      },
      {
        question: 'Product of cube roots of unity (1 · ω · ω²) is equal to:',
        questionUrdu: 'اکائی کے جذرالمکعب کا حاصلِ ضرب (1 · ω · ω²) برابر ہوتا ہے:',
        options: ['0', '1', '-1', '3'],
        optionsUrdu: ['0', '1', '-1', '3'],
        correctIndex: 1,
        chapter: 'Unit 2: Theory of Quadratic Equations',
      },
      {
        question: 'If a : b = c : d, then alternando property gives:',
        questionUrdu: 'اگر a : b = c : d ہو تو خاصیتِ ابدال (Alternando) کے مطابق:',
        options: ['a : c = b : d', 'b : a = d : c', 'a + b : b = c + d : d', 'ad = bc'],
        optionsUrdu: ['a : c = b : d', 'b : a = d : c', 'a + b : b = c + d : d', 'ad = bc'],
        correctIndex: 0,
        chapter: 'Unit 3: Variations',
      },
      {
        question: 'In a proportion a : b :: c : d, a and d are called:',
        questionUrdu: 'تناسب a : b :: c : d میں a اور d کہلاتے ہیں:',
        options: ['Means', 'Extremes', 'Third proportional', 'Fourth proportional'],
        optionsUrdu: ['وسطین', 'طرفین', 'تیسرا متناسب', 'چوتھا متناسب'],
        correctIndex: 1,
        chapter: 'Unit 3: Variations',
      },
      {
        question: 'Partial fractions of (x - 2) / [(x - 1)(x + 2)] are of the form:',
        questionUrdu: '(x - 2) / [(x - 1)(x + 2)] کی جزوی کسور کی شکل ہوگی:',
        options: ['A/(x-1) + B/(x+2)', 'Ax/(x-1) + B/(x+2)', 'A/(x-1)² + B/(x+2)', '1 + A/(x-1)'],
        optionsUrdu: ['A/(x-1) + B/(x+2)', 'Ax/(x-1) + B/(x+2)', 'A/(x-1)² + B/(x+2)', '1 + A/(x-1)'],
        correctIndex: 0,
        chapter: 'Unit 4: Partial Fractions',
      },
      {
        question: 'A set with no element is called:',
        questionUrdu: 'ایسا سیٹ جس میں کوئی رکن نہ ہو کہلاتا ہے:',
        options: ['Subset', 'Empty set', 'Singleton set', 'Power set'],
        optionsUrdu: ['تحتی سیٹ', 'خالی سیٹ', 'یک رکن سیٹ', 'پاور سیٹ'],
        correctIndex: 1,
        chapter: 'Unit 5: Sets and Functions',
      },
      {
        question: 'If A ⊆ B, then A ∪ B is equal to:',
        questionUrdu: 'اگر A ⊆ B ہو تو A ∪ B برابر ہوگا:',
        options: ['A', 'B', '∅', 'A ∩ B'],
        optionsUrdu: ['A', 'B', '∅', 'A ∩ B'],
        correctIndex: 1,
        chapter: 'Unit 5: Sets and Functions',
      },
      {
        question: 'Arithmetic mean of observations 10, 20, 30, 40, 50 is:',
        questionUrdu: 'مواد 10, 20, 30, 40, 50 کا حسابی اوسط ہے:',
        options: ['25', '30', '35', '150'],
        optionsUrdu: ['25', '30', '35', '150'],
        correctIndex: 1,
        chapter: 'Unit 6: Basic Statistics',
      },
      {
        question: 'The most frequent value in a data set is called:',
        questionUrdu: 'دیے گئے مواد میں سب سے زیادہ بار آنے والی رقم کہلاتی ہے:',
        options: ['Mean', 'Median', 'Mode', 'Range'],
        optionsUrdu: ['حسابی اوسط', 'وسطانیہ', 'عادہ (Mode)', 'وسعت'],
        correctIndex: 2,
        chapter: 'Unit 6: Basic Statistics',
      },
      {
        question: 'Value of sin²θ + cos²θ is always equal to:',
        questionUrdu: 'sin²θ + cos²θ ہمیشہ برابر ہوتا ہے:',
        options: ['0', '2', '1', '-1'],
        optionsUrdu: ['0', '2', '1', '-1'],
        correctIndex: 2,
        chapter: 'Unit 7: Introduction to Trigonometry',
      },
      {
        question: 'π / 4 radians in degree measure equals:',
        questionUrdu: 'π / 4 ریڈین ڈگریوں میں برابر ہوتا ہے:',
        options: ['30°', '45°', '60°', '90°'],
        optionsUrdu: ['30°', '45°', '60°', '90°'],
        correctIndex: 1,
        chapter: 'Unit 7: Introduction to Trigonometry',
      },
      {
        question: 'A line intersecting a circle at only one point is called:',
        questionUrdu: 'ایسا خط جو دائرے کو صرف ایک نقطے پر مس کرے کہلاتا ہے:',
        options: ['Secant line', 'Chord', 'Tangent', 'Diameter'],
        optionsUrdu: ['قاطع خط', 'وتر', 'مماس (Tangent)', 'قطر'],
        correctIndex: 2,
        chapter: 'Unit 10: Tangent to a Circle',
      },
      {
        question: 'An angle inscribed in a semi-circle is always a:',
        questionUrdu: 'نصف دائرے میں محصور زاویہ ہمیشہ ہوتا ہے:',
        options: ['Acute angle', 'Right angle (90°)', 'Obtuse angle', 'Reflex angle'],
        optionsUrdu: ['حادہ زاویہ', 'قائمہ زاویہ (90°)', 'منفرجہ زاویہ', 'معکوس زاویہ'],
        correctIndex: 1,
        chapter: 'Unit 12: Angle in a Segment of a Circle',
      },
    ],
    shortQuestions: [
      {
        text: 'Solve by factorization: x² - x - 20 = 0.',
        textUrdu: 'بذریعہ تجزی حل کریں: x² - x - 20 = 0۔',
        answerHint: 'x = 5, -4.',
        chapter: 'Unit 1: Quadratic Equations',
      },
      {
        text: 'Solve the quadratic equation 2x² - 7x + 3 = 0 using quadratic formula.',
        textUrdu: 'دو درجی فارمولے سے حل کریں: 2x² - 7x + 3 = 0۔',
        answerHint: 'x = 3, 1/2.',
        chapter: 'Unit 1: Quadratic Equations',
      },
      {
        text: 'Find the nature of roots of x² - 6x + 9 = 0 using discriminant.',
        textUrdu: 'فرق کنندہ کی مدد سے x² - 6x + 9 = 0 کے روٹس کی اقسام معلوم کریں۔',
        answerHint: 'Disc = 0 => Roots are real, rational, and equal.',
        chapter: 'Unit 2: Theory of Quadratic Equations',
      },
      {
        text: 'Evaluate (1 - ω - ω²)⁷ using properties of cube roots of unity.',
        textUrdu: 'اکائی کے جذرالمکعب کی خصوصیات سے قیمت معلوم کریں: (1 - ω - ω²)⁷۔',
        answerHint: '1 + ω + ω² = 0 => 2⁷ = 128.',
        chapter: 'Unit 2: Theory of Quadratic Equations',
      },
      {
        text: 'Use synthetic division to find quotient and remainder when (x³ + x² - 3x + 2) ÷ (x - 2).',
        textUrdu: 'ترکیبی تقسیم سے (x³ + x² - 3x + 2) ÷ (x - 2) کا حاصلِ قسمت اور باقی معلوم کریں۔',
        answerHint: 'Q(x) = x² + 3x + 3, Remainder = 8.',
        chapter: 'Unit 2: Theory of Quadratic Equations',
      },
      {
        text: 'Find the third proportional to 6 and 12.',
        textUrdu: '6 اور 12 کا تیسرا متناسب معلوم کریں۔',
        answerHint: '6 : 12 :: 12 : x => x = 24.',
        chapter: 'Unit 3: Variations',
      },
      {
        text: 'If y varies directly as x² and y = 12 when x = 2, find y when x = 5.',
        textUrdu: 'اگر y کا x² سے تغیرِ راست ہو اور x = 2 پر y = 12 ہو تو x = 5 پر y معلوم کریں۔',
        answerHint: 'k = 3; y = 75.',
        chapter: 'Unit 3: Variations',
      },
      {
        text: 'Define proper and improper rational fractions with examples.',
        textUrdu: 'واجب اور غیر واجب ناطق کسور کی تعریف مثالوں کے ساتھ کریں۔',
        answerHint: 'deg(N(x)) < deg(D(x)) is proper.',
        chapter: 'Unit 4: Partial Fractions',
      },
      {
        text: 'Resolve into partial fractions: 1 / (x² - 1).',
        textUrdu: 'جزوی کسور میں تحلیل کریں: 1 / (x² - 1)۔',
        answerHint: '1/[2(x-1)] - 1/[2(x+1)].',
        chapter: 'Unit 4: Partial Fractions',
      },
      {
        text: 'If A = {1, 2, 3, 4} and B = {2, 4, 6}, find (A ∪ B) and (A - B).',
        textUrdu: 'اگر A = {1, 2, 3, 4} اور B = {2, 4, 6} ہو تو (A ∪ B) اور (A - B) معلوم کریں۔',
        answerHint: 'A∪B = {1,2,3,4,6}; A-B = {1,3}.',
        chapter: 'Unit 5: Sets and Functions',
      },
      {
        text: 'Define an onto (surjective) function and bijective function.',
        textUrdu: 'آن ٹو (Surjective) اور بائی جیکٹو تفاعل کی تعریف کریں۔',
        answerHint: 'Range = Codomain (onto); both 1-1 and onto (bijective).',
        chapter: 'Unit 5: Sets and Functions',
      },
      {
        text: 'Find arithmetic mean and median of: 4, 8, 6, 10, 12.',
        textUrdu: 'مواد 4, 8, 6, 10, 12 کا حسابی اوسط اور وسطانیہ معلوم کریں۔',
        answerHint: 'Mean = 8, Median = 8.',
        chapter: 'Unit 6: Basic Statistics',
      },
      {
        text: 'Define variance and standard deviation of a data set.',
        textUrdu: 'دیے گئے مواد کے تغیرات (Variance) اور معیاری انحراف کی تعریف کریں۔',
        answerHint: 'Var = Σ(x - x̄)²/n; S.D. = √Var.',
        chapter: 'Unit 6: Basic Statistics',
      },
      {
        text: 'Convert 45° 30′ into radians (leave answer in terms of π).',
        textUrdu: '45° 30′ کو ریڈین میں تبدیل کریں۔',
        answerHint: '45.5° × π/180 = 91π/360 rad.',
        chapter: 'Unit 7: Introduction to Trigonometry',
      },
      {
        text: 'Prove the trigonometric identity: (1 - cos²θ)(1 + cot²θ) = 1.',
        textUrdu: 'ثابت کریں: (1 - cos²θ)(1 + cot²θ) = 1۔',
        answerHint: 'sin²θ · csc²θ = 1.',
        chapter: 'Unit 7: Introduction to Trigonometry',
      },
      {
        text: 'Find l when θ = 60° and radius r = 7 cm (use π = 22/7).',
        textUrdu: 'جب θ = 60° اور رداس r = 7 cm ہو تو قوس کی لمبائی l معلوم کریں۔',
        answerHint: 'l = rθ = 7 × (π/3) ≈ 7.33 cm.',
        chapter: 'Unit 7: Introduction to Trigonometry',
      },
      {
        text: 'Define projection of a point and projection of a line segment.',
        textUrdu: 'نقطے کے ظل (Projection) اور قطعہ خط کے ظل کی تعریف کریں۔',
        answerHint: 'Foot of perpendicular dropped onto the line.',
        chapter: 'Unit 8: Projection of a Side of a Triangle',
      },
      {
        text: 'Define chord, diameter, and sector of a circle.',
        textUrdu: 'دائرے کے وتر، قطر اور سیکٹر کی تعریف کریں۔',
        answerHint: 'Line joining two points on circle; chord through center; region between two radii and arc.',
        chapter: 'Unit 9: Chords of a Circle',
      },
      {
        text: 'Define tangent to a circle and normal at point of contact.',
        textUrdu: 'دائرے کے مماس اور نقطہ تماس پر عمود کی تعریف کریں۔',
        answerHint: 'Touches at one point; radius at point of contact is perpendicular to tangent.',
        chapter: 'Unit 10: Tangent to a Circle',
      },
      {
        text: 'Differentiate between minor arc and major arc of a circle.',
        textUrdu: 'دائرے کے قوسِ صغیرہ اور قوسِ کبیرہ میں فرق بیان کریں۔',
        answerHint: 'Minor arc < semi-circle; major arc > semi-circle.',
        chapter: 'Unit 11: Chords and Arcs',
      },
      {
        text: 'Define central angle and circumangle (inscribed angle) of a circle.',
        textUrdu: 'مرکزی زاویہ اور محصور زاویہ کی تعریف کریں۔',
        answerHint: 'Vertex at center vs vertex on circumference.',
        chapter: 'Unit 12: Angle in a Segment of a Circle',
      },
      {
        text: 'Define cyclic quadrilateral and state the property of its opposite angles.',
        textUrdu: 'دائروی چوکور کی تعریف کریں اور اس کے مخالف زاویوں کی خصوصیت لکھیں۔',
        answerHint: 'Opposite angles are supplementary (sum = 180°).',
        chapter: 'Unit 12: Angle in a Segment of a Circle',
      },
      {
        text: 'Define circumcircle and incircle of a triangle.',
        textUrdu: 'مثلث کے محاصرہ دائرے اور محصور دائرے کی تعریف کریں۔',
        answerHint: 'Passes through 3 vertices vs touches 3 sides internally.',
        chapter: 'Unit 13: Practical Geometry — Circles',
      },
    ],
    longQuestions: [
      {
        partA: 'Solve the equation by completing square / quadratic formula: (x + 1)/x + x/(x + 1) = 25/12.',
        partAUrdu: 'مساوات حل کریں: (x + 1)/x + x/(x + 1) = 25/12۔',
        partB: 'If α, β are roots of 3x² - 2x + 4 = 0, form a quadratic equation whose roots are α² and β².',
        partBUrdu: 'اگر α, β مساوات 3x² - 2x + 4 = 0 کے روٹس ہوں تو وہ مساوات بنائیں جس کے روٹس α² اور β² ہوں۔',
        chapter: 'Unit 1 & Unit 2',
      },
      {
        partA: 'Using componendo-dividendo theorem, solve: [√(x + 2) + √(x - 2)] / [√(x + 2) - √(x - 2)] = 2.',
        partAUrdu: 'مسئلہ ترکیب و تفصیلِ نسبت کی مدد سے حل کریں: [√(x + 2) + √(x - 2)] / [√(x + 2) - √(x - 2)] = 2۔',
        partB: 'Resolve into partial fractions: (3x - 11) / [(x + 3)(x² + 1)].',
        partBUrdu: 'جزوی کسور میں تحلیل کریں: (3x - 11) / [(x + 3)(x² + 1)]۔',
        chapter: 'Unit 3 & Unit 4',
      },
      {
        partA: 'If U = {1,2,3,...,10}, A = {1,3,5,7,9}, B = {2,3,5,7}, verify De Morgan’s Law: (A ∪ B)′ = A′ ∩ B′.',
        partAUrdu: 'اگر U = {1,2,3,...,10}، A = {1,3,5,7,9} اور B = {2,3,5,7} ہو تو ڈی مورگن کا قانون (A ∪ B)′ = A′ ∩ B′ ثابت کریں۔',
        partB: 'Calculate the standard deviation and variance for the marks: 12, 14, 16, 18, 20, 22.',
        partBUrdu: 'دیے گئے نمبروں 12, 14, 16, 18, 20, 22 کا معیاری انحراف اور تغیرات معلوم کریں۔',
        chapter: 'Unit 5 & Unit 6',
      },
      {
        partA: 'From the top of a cliff 80 m high, the angle of depression of a boat is 30°. Find distance of boat from base.',
        partAUrdu: '80 میٹر بلند چٹان کی چوٹی سے کشتی کا زاویہ نزول 30° ہے۔ چٹان کے پیندے سے کشتی کا فاصلہ معلوم کریں۔',
        partB: 'Draw two tangents to a circle of radius 3.5 cm from an external point 7 cm away from the centre.',
        partBUrdu: '3.5 cm رداس کے دائرے کے مرکز سے 7 cm دور بیرونی نقطے سے دو مماس کھینچیں۔',
        chapter: 'Unit 7 & Unit 13',
      },
      {
        partA: '(COMPULSORY THEOREM) Prove that perpendicular from the centre of a circle to a chord bisects it.  OR  Prove that measure of a central angle of a minor arc of a circle is double that of the angle subtended by the corresponding major arc.',
        partAUrdu: '(لازمی مسئلہ) ثابت کریں کہ دائرے کے مرکز سے وتر پر گرایا گیا عمود اس کی تنصیف کرتا ہے۔ یا ثابت کریں کہ دائرے کے قوسِ صغیرہ کا مرکزی زاویہ متعلقہ قوسِ کبیرہ کے محصور زاویے کا دو گنا ہوتا ہے۔',
        partB: '',
        partBUrdu: '',
        chapter: 'Unit 9 / Unit 12',
      },
    ],
    practicalPrompts: [
      {
        partA: 'Inscribe a circle (incircle) in an equilateral triangle ABC of side 5 cm and measure its radius.',
        partAUrdu: '5 cm ضلع والی مساوی الاضلاع مثلث ABC کے اندر محصور دائرہ بنائیں اور اس کا رداس ناپیں۔',
        partB: 'Draw two tangents to a circle of radius 3.5 cm from an external point 7 cm away from the centre.',
        partBUrdu: '3.5 cm رداس کے دائرے کے مرکز سے 7 cm دور بیرونی نقطے سے دو مماس کھینچیں۔',
      },
    ],
  },
  mathematics: {
    mcqs: [
      {
        question: 'If A = [1  2; 3  4], then determinant |A| is equal to:',
        questionUrdu: 'اگر A = [1  2; 3  4] ہو تو مقطع |A| برابر ہوگا:',
        options: ['10', '-2', '2', '-10'],
        optionsUrdu: ['10', '-2', '2', '-10'],
        correctIndex: 1,
        chapter: 'Matrices',
      },
      {
        question: 'Value of i² (iota square) in complex numbers is:',
        questionUrdu: 'کمپلیکس نمبرز میں i² کی قیمت برابر ہوتی ہے:',
        options: ['1', '-1', '0', '√-1'],
        optionsUrdu: ['1', '-1', '0', '√-1'],
        correctIndex: 1,
        chapter: 'Complex Numbers',
      },
      {
        question: 'If log₁₀(x) = 2, then the value of x is:',
        questionUrdu: 'اگر log₁₀(x) = 2 ہو تو x کی قیمت ہے:',
        options: ['20', '100', '1000', '2'],
        optionsUrdu: ['20', '100', '1000', '2'],
        correctIndex: 1,
        chapter: 'Logarithms',
      },
      {
        question: 'The discriminant of quadratic equation ax² + bx + c = 0 is:',
        questionUrdu: 'دو درجی مساوات ax² + bx + c = 0 کا فرق کنندہ (Discriminant) ہے:',
        options: ['b² - 4ac', 'b² + 4ac', '4ac - b²', '√(b² - 4ac)'],
        optionsUrdu: ['b² - 4ac', 'b² + 4ac', '4ac - b²', '√(b² - 4ac)'],
        correctIndex: 0,
        chapter: 'Quadratic Equations',
      },
      {
        question: 'Value of sin²θ + cos²θ is always equal to:',
        questionUrdu: 'sin²θ + cos²θ ہمیشہ برابر ہوتا ہے:',
        options: ['0', '2', '1', '-1'],
        optionsUrdu: ['0', '2', '1', '-1'],
        correctIndex: 2,
        chapter: 'Trigonometry',
      },
      {
        question: 'Derivative d/dx (xⁿ) is equal to:',
        questionUrdu: 'd/dx (xⁿ) برابر ہوتا ہے:',
        options: ['nxⁿ⁻¹', 'xⁿ⁺¹', 'nxⁿ', 'n(n-1)xⁿ'],
        optionsUrdu: ['nxⁿ⁻¹', 'xⁿ⁺¹', 'nxⁿ', 'n(n-1)xⁿ'],
        correctIndex: 0,
        chapter: 'Differentiation',
      },
      {
        question: 'If two matrices A and B have orders 2×3 and 3×4, order of AB is:',
        questionUrdu: 'اگر قالب A کا مرتبہ 2×3 اور B کا مرتبہ 3×4 ہو تو AB کا مرتبہ ہوگا:',
        options: ['2×4', '3×3', '4×2', 'Not possible'],
        optionsUrdu: ['2×4', '3×3', '4×2', 'ممکن نہیں'],
        correctIndex: 0,
        chapter: 'Matrices',
      },
      {
        question: 'Arithmetic mean of observations 10, 20, 30, 40, 50 is:',
        questionUrdu: 'مواد 10, 20, 30, 40, 50 کا حسابی اوسط ہے:',
        options: ['25', '30', '35', '150'],
        optionsUrdu: ['25', '30', '35', '150'],
        correctIndex: 1,
        chapter: 'Statistics',
      },
      {
        question: 'Integral ∫ cos(x) dx is equal to:',
        questionUrdu: '∫ cos(x) dx برابر ہوتا ہے:',
        options: ['-sin(x) + c', 'sin(x) + c', 'tan(x) + c', '-cos(x) + c'],
        optionsUrdu: ['-sin(x) + c', 'sin(x) + c', 'tan(x) + c', '-cos(x) + c'],
        correctIndex: 1,
        chapter: 'Integration',
      },
      {
        question: 'Eccentricity e of a parabola is always equal to:',
        questionUrdu: 'پیرابولا (Parabola) کی مرکزیت (Eccentricity) برابر ہوتی ہے:',
        options: ['e < 1', 'e = 1', 'e > 1', 'e = 0'],
        optionsUrdu: ['e < 1', 'e = 1', 'e > 1', 'e = 0'],
        correctIndex: 1,
        chapter: 'Conic Section',
      },
    ],
    shortQuestions: [
      {
        text: 'Solve using Cramer’s rule: 2x + y = 5, x - y = 1.',
        textUrdu: 'کریمر کے قانون سے حل کریں: 2x + y = 5, x - y = 1',
        answerHint: 'x = 2, y = 1.',
      },
      {
        text: 'Simplify (2 + 3i)(4 - i) and express in standard form a + bi.',
        textUrdu: 'مختصر کریں (2 + 3i)(4 - i) اور a + bi کی شکل میں لکھیں۔',
        answerHint: '11 + 10i.',
      },
      {
        text: 'Evaluate limit: lim(x→0) (sin 3x) / x.',
        textUrdu: 'حد معلوم کریں: lim(x→0) (sin 3x) / x',
        answerHint: '3.',
      },
      {
        text: 'Find dy/dx if y = x⁴ - 3x² + 5.',
        textUrdu: 'اگر y = x⁴ - 3x² + 5 ہو تو dy/dx معلوم کریں۔',
        answerHint: '4x³ - 6x.',
      },
      {
        text: 'Find the nature of roots of x² - 6x + 9 = 0 using discriminant.',
        textUrdu: 'فرق کنندہ کی مدد سے x² - 6x + 9 = 0 کے روٹس کی اقسام معلوم کریں۔',
        answerHint: 'Discriminant = 0 -> Roots are real, rational, and equal.',
      },
      {
        text: 'Evaluate ∫ (3x² + 2x - 1) dx.',
        textUrdu: 'تکمل معلوم کریں: ∫ (3x² + 2x - 1) dx',
        answerHint: 'x³ + x² - x + C.',
      },
      {
        text: 'If y varies directly as x² and y = 12 when x = 2, find y when x = 5.',
        textUrdu: 'اگر y کا x² سے تغیرِ راست ہو اور x = 2 پر y = 12 ہو تو x = 5 پر y معلوم کریں۔',
        answerHint: 'k = 3; y = 75.',
      },
      {
        text: 'Resolve into partial fractions: 1 / (x² - 1).',
        textUrdu: 'جزوی کسور میں تحلیل کریں: 1 / (x² - 1)',
        answerHint: '1/[2(x-1)] - 1/[2(x+1)].',
      },
      {
        text: 'Prove the identity: (1 - cos²θ)(1 + cot²θ) = 1.',
        textUrdu: 'ثابت کریں: (1 - cos²θ)(1 + cot²θ) = 1',
        answerHint: 'sin²θ · csc²θ = 1.',
      },
      {
        text: 'Find the midpoint and distance between P(2, -3) and Q(6, 5).',
        textUrdu: 'نقاط P(2, -3) اور Q(6, 5) کا درمیانی نقطہ اور فاصلہ معلوم کریں۔',
        answerHint: 'Midpoint (4, 1); Distance √80 = 4√5.',
      },
      {
        text: 'Find the arithmetic mean and median of: 4, 8, 6, 10, 12.',
        textUrdu: 'مواد 4, 8, 6, 10, 12 کا حسابی اوسط اور وسطانیہ معلوم کریں۔',
        answerHint: 'Mean = 8, Median = 8.',
      },
      {
        text: 'Find the unit vector in the direction of v = 3i - 4j.',
        textUrdu: 'ویکٹر v = 3i - 4j کی سمت میں یونٹ ویکٹر معلوم کریں۔',
        answerHint: '(3i - 4j)/5.',
      },
    ],
    longQuestions: [
      {
        partA: 'Solve the system of linear equations using Matrix Inversion Method: 2x + 3y = 8 and 5x - y = 3.',
        partAUrdu: 'قالبوں کے معکوس کے طریقے سے حل کریں: 2x + 3y = 8 اور 5x - y = 3۔',
        partB: 'Show that d/dx [ln(x + √(x² + 1))] = 1 / √(x² + 1).',
        partBUrdu: 'ثابت کریں کہ d/dx [ln(x + √(x² + 1))] = 1 / √(x² + 1)۔',
      },
      {
        partA: 'Verify that sin(α + β) = sin α cos β + cos α sin β for α = 45°, β = 30°.',
        partAUrdu: 'α = 45° اور β = 30° کے لیے ثابت کریں: sin(α + β) = sin α cos β + cos α sin β۔',
        partB: 'Evaluate the definite integral: ∫₀¹ x eˣ dx.',
        partBUrdu: 'محدود تکمل معلوم کریں: ∫₀¹ x eˣ dx۔',
      },
      {
        partA: 'Find equation of circle passing through A(4, 5), B(-4, -3) and C(8, -3).',
        partAUrdu: 'نقاط A(4, 5)، B(-4, -3) اور C(8, -3) سے گزرنے والے دائرے کی مساوات معلوم کریں۔',
        partB: 'Maximize f(x, y) = 2x + 5y subject to 2y - x ≤ 8, x - y ≤ 4, x ≥ 0, y ≥ 0.',
        partBUrdu: 'دی گئی شرائط کے تحت f(x, y) = 2x + 5y کی زیادہ سے زیادہ قیمت معلوم کریں۔',
      },
    ],
    practicalPrompts: [
      {
        partA: 'Construct triangle ABC where AB = 5.5 cm, BC = 6 cm, angle B = 60°, and draw its circumcircle.',
        partAUrdu: 'مثلث ABC بنائیں جس میں AB = 5.5 cm، BC = 6 cm اور زاویہ B = 60° ہو، پھر اس کا محاصرہ دائرہ کھینچیں۔',
        partB: 'Draw two tangents to a circle of radius 3.5 cm from an external point 7 cm away from center.',
        partBUrdu: '3.5 cm رداس کے دائرے کے مرکز سے 7 cm دور بیرونی نقطے سے دو مماس کھینچیں۔',
      },
    ],
  },
  'computer science': {
    mcqs: [
      {
        question: 'Which symbol represents a Decision / Condition in a flowchart?',
        questionUrdu: 'فلوچارٹ میں فیصلہ یا شرط کے لیے کون سی علامت استعمال ہوتی ہے؟',
        options: ['Rectangle', 'Oval', 'Diamond', 'Parallelogram'],
        optionsUrdu: ['مستطیل', 'بیضوی', 'ڈائمنڈ (ہیرے نما)', 'متوازی الاضلاع'],
        correctIndex: 2,
        chapter: 'Problem Solving',
      },
      {
        question: 'Binary equivalent of decimal number 13 is:',
        questionUrdu: 'اعشاری عدد 13 کا بائنری مساوی ہے:',
        options: ['1011', '1101', '1110', '1001'],
        optionsUrdu: ['1011', '1101', '1110', '1001'],
        correctIndex: 1,
        chapter: 'Binary System',
      },
      {
        question: 'HTML stands for:',
        questionUrdu: 'HTML سے مراد ہے:',
        options: ['Hyper Text Markup Language', 'High Text Machine Language', 'Hyper Tool Multi Language', 'Hyperlink Text Management'],
        optionsUrdu: ['ہائپر ٹیکسٹ مارک اپ لینگویج', 'ہائی ٹیکسٹ مشین لینگویج', 'ہائپر ٹول ملٹی لینگویج', 'ہائپر لنک ٹیکسٹ مینجمنٹ'],
        correctIndex: 0,
        chapter: 'HTML',
      },
      {
        question: 'In C language, every statement must end with a:',
        questionUrdu: 'C لینگویج میں ہر سٹیٹمنٹ کے آخر میں آتا ہے:',
        options: ['Colon (:)', 'Comma (,)', 'Semicolon (;)', 'Period (.)'],
        optionsUrdu: ['کولن (:)', 'کوما (,)', 'سیمی کولن (;)', 'ڈاٹ (.)'],
        correctIndex: 2,
        chapter: 'C Programming',
      },
      {
        question: 'Which format specifier is used for integer variables in printf()?',
        questionUrdu: 'printf() میں انٹیجر ویری ایبل کے لیے کون سا فارمیٹ سپیسیفائر استعمال ہوتا ہے؟',
        options: ['%f', '%c', '%d', '%s'],
        optionsUrdu: ['%f', '%c', '%d', '%s'],
        correctIndex: 2,
        chapter: 'Input/Output',
      },
      {
        question: 'Which logic gate outputs HIGH (1) only when ALL inputs are HIGH?',
        questionUrdu: 'کون سا لاجک گیٹ صرف اس وقت 1 آؤٹ پٹ دیتا ہے جب تمام ان پٹس 1 ہوں؟',
        options: ['OR', 'AND', 'NOT', 'XOR'],
        optionsUrdu: ['OR گیٹ', 'AND گیٹ', 'NOT گیٹ', 'XOR گیٹ'],
        correctIndex: 1,
        chapter: 'Boolean Logic',
      },
      {
        question: 'A loop that executes at least once before checking condition is:',
        questionUrdu: 'کون سا لوپ شرط چیک کرنے سے پہلے کم از کم ایک بار ضرور چلتا ہے؟',
        options: ['for loop', 'while loop', 'do-while loop', 'if-else'],
        optionsUrdu: ['for لوپ', 'while لوپ', 'do-while لوپ', 'if-else'],
        correctIndex: 2,
        chapter: 'Loops',
      },
      {
        question: 'Which network topology connects all nodes to a central hub/switch?',
        questionUrdu: 'کس نیٹ ورک ٹوپولوجی میں تمام کمپیوٹر ایک مرکزی ہب یا سوئچ سے جڑے ہوتے ہیں؟',
        options: ['Bus', 'Ring', 'Star', 'Mesh'],
        optionsUrdu: ['بس ٹوپولوجی', 'رنگ ٹوپولوجی', 'سٹار ٹوپولوجی', 'میش ٹوپولوجی'],
        correctIndex: 2,
        chapter: 'Networking',
      },
    ],
    shortQuestions: [
      {
        text: 'Define algorithm and write two qualities of a good algorithm.',
        textUrdu: 'الگورتھم کی تعریف کریں اور ایک اچھے الگورتھم کی دو خوبیاں لکھیں۔',
        answerHint: 'Step-by-step finite procedure; clear, finite, efficient.',
      },
      {
        text: 'Convert decimal 45 into binary and hexadecimal.',
        textUrdu: 'اعشاری عدد 45 کو بائنری اور ہیکسا ڈیسیمل میں تبدیل کریں۔',
        answerHint: 'Binary: 101101₂; Hex: 2D₁₆.',
      },
      {
        text: 'Draw the truth table of NAND gate and write its Boolean expression.',
        textUrdu: 'NAND گیٹ کا ٹروتھ ٹیبل بنائیں اور اس کی بولین مساوات لکھیں۔',
        answerHint: 'Y = (A·B)′; outputs 0 only when both inputs are 1.',
      },
      {
        text: 'What is the difference between HTTP and HTTPS protocols?',
        textUrdu: 'HTTP اور HTTPS پروٹوکولز میں کیا فرق ہے؟',
        answerHint: 'HTTPS encrypts data using SSL/TLS certificates for security.',
      },
      {
        text: 'Define variable and write two rules for naming identifiers in C.',
        textUrdu: 'ویری ایبل کی تعریف کریں اور C میں نام رکھنے کے دو اصول لکھیں۔',
        answerHint: 'Named memory location; start with letter/underscore, no spaces/keywords.',
      },
      {
        text: 'Differentiate between = (assignment) and == (equality) operators in C.',
        textUrdu: 'C لینگویج میں = اور == آپریٹرز میں فرق بیان کریں۔',
        answerHint: '= assigns value; == compares two values.',
      },
      {
        text: 'Differentiate between ordered list (<ol>) and unordered list (<ul>) in HTML.',
        textUrdu: 'HTML میں ordered list (<ol>) اور unordered list (<ul>) میں فرق لکھیں۔',
        answerHint: 'Numbered/lettered items vs bulleted items.',
      },
      {
        text: 'Define cybercrime and give two ways to protect student passwords.',
        textUrdu: 'سائبر کرائم کی تعریف کریں اور پاسورڈ محفوظ رکھنے کے دو طریقے بتائیں۔',
        answerHint: 'Strong unique passwords, 2FA, avoiding phishing links.',
      },
    ],
    longQuestions: [
      {
        partA: 'What is a Flowchart? Explain five standard flowchart symbols and draw a flowchart to find the largest of three numbers.',
        partAUrdu: 'فلوچارٹ کیا ہے؟ اس کی پانچ علامتیں بیان کریں اور تین اعداد میں سے بڑا عدد معلوم کرنے کا فلوچارٹ بنائیں۔',
        partB: '',
        partBUrdu: '',
      },
      {
        partA: 'Explain for, while, and do-while loops in C language. Write a C program to print the multiplication table of a number.',
        partAUrdu: 'C لینگویج میں for، while اور do-while لوپس کی وضاحت کریں اور پہاڑہ پرنٹ کرنے کا پروگرام لکھیں۔',
        partB: '',
        partBUrdu: '',
      },
      {
        partA: 'Explain Primary Key, Candidate Key, and Foreign Key in Relational Databases with an example.',
        partAUrdu: 'ڈیٹا بیس میں پرائمری کی، کینڈیڈیٹ کی اور فارن کی کی مثالوں سے وضاحت کریں۔',
        partB: '',
        partBUrdu: '',
      },
    ],
    practicalPrompts: [
      {
        partA: 'Write a C program to input 5 subject marks, calculate total & percentage, and display Pass/Fail status.',
        partAUrdu: 'پانچ مضامین کے نمبر لے کر کل نمبر، فیصد اور پاس/فیل ظاہر کرنے کا C پروگرام لکھیں۔',
        partB: 'Create an HTML webpage showing your school timetable using <table> tags.',
        partBUrdu: 'HTML میں <table> ٹیگز استعمال کرتے ہوئے سکول ٹائم ٹیبل بنائیں۔',
      },
    ],
  },
  english: {
    mcqs: [
      { question: 'Choose the correct form of verb: She _____ to school daily.', options: ['go', 'goes', 'going', 'gone'], correctIndex: 1, chapter: 'Grammar' },
      { question: 'The synonym of the word "Determination" is:', options: ['Weakness', 'Fear', 'Firmness', 'Doubt'], correctIndex: 2, chapter: 'Vocabulary' },
      { question: 'Choose the correct spelling:', options: ['Enviroment', 'Environment', 'Enviornment', 'Invironment'], correctIndex: 1, chapter: 'Spelling' },
      { question: '"He ran fast." The word "fast" here is an:', options: ['Noun', 'Adjective', 'Adverb', 'Preposition'], correctIndex: 2, chapter: 'Parts of Speech' },
      { question: 'Passive voice of "Ali writes a letter." is:', options: ['A letter was written by Ali.', 'A letter is written by Ali.', 'A letter is being written by Ali.', 'Ali wrote a letter.'], correctIndex: 1, chapter: 'Voice' },
      { question: 'Identify the figure of speech in "The camel is the ship of the desert":', options: ['Simile', 'Metaphor', 'Personification', 'Alliteration'], correctIndex: 1, chapter: 'Poetry' },
      { question: 'She has been teaching in this college _____ 2018.', options: ['for', 'from', 'since', 'by'], correctIndex: 2, chapter: 'Prepositions' },
      { question: 'Antonym of "Generous" is:', options: ['Kind', 'Stingy', 'Noble', 'Brave'], correctIndex: 1, chapter: 'Vocabulary' },
      { question: 'If he worked hard, he _____ pass the examination.', options: ['will', 'would', 'shall', 'can'], correctIndex: 1, chapter: 'Conditionals' },
      { question: 'The plural of "Criterion" is:', options: ['Criterions', 'Criteria', 'Criterias', 'Criterion'], correctIndex: 1, chapter: 'Grammar' },
    ],
    shortQuestions: [
      { text: 'What qualities made Hazrat Muhammad (PBUH) the greatest role model of justice and tolerance?', textUrdu: '', answerHint: 'Truthfulness, forgiveness, fair judgment regardless of status.' },
      { text: 'How can youth play a constructive role in building a strong Pakistan?', textUrdu: '', answerHint: 'Education, discipline, honesty, hard work, civic responsibility.' },
      { text: 'What does the poet describe in "Daffodils" by William Wordsworth?', textUrdu: '', answerHint: 'Beauty of golden daffodils fluttering beside the lake brings lasting joy.' },
      { text: 'Why is noise pollution harmful to human health?', textUrdu: '', answerHint: 'Causes hypertension, hearing loss, insomnia, and stress.' },
      { text: 'How do media help people gain awareness in modern society?', textUrdu: '', answerHint: 'Shares news, education, public health alerts, and civic dialogue.' },
      { text: 'Why should students learn time management before board exams?', textUrdu: '', answerHint: 'Reduces anxiety, ensures balanced revision and complete paper attempt.' },
    ],
    longQuestions: [
      {
        partA: 'Translate the following English passage into Urdu: "Patriotism means love for the motherland or devotion to one’s country. A patriot loves his country and is willing to sacrifice when the need arises."',
        partAUrdu: '',
        partB: 'Write a letter to your father requesting him to send funds for books and exam fee. (OR Application to Principal for Fee Concession.)',
        partBUrdu: '',
      },
      {
        partA: 'Write an Essay (250–300 words) on any ONE: (i) My Aim in Life  (ii) Blessings of Science  (iii) Uses & Abuses of Mobile Phone.',
        partAUrdu: '',
        partB: 'Change narration of any FIVE sentences: 1. He said, "I am unwell." 2. She said to me, "Do you like tea?" 3. Teacher said, "Honesty is the best policy."',
        partBUrdu: '',
      },
      {
        partA: 'Translate into English (any FIVE): (1) محنت کامیابی کی کنجی ہے۔ (2) صبح سے بارش ہو رہی ہے۔ (3) ہم کل لاہور جائیں گے۔ (4) سچ ہمیشہ کڑوا ہوتا ہے۔ (5) طلبہ امتحان کی تیاری کر رہے ہیں۔',
        partAUrdu: '',
        partB: 'Read the comprehension passage and answer the questions given below.',
        partBUrdu: '',
      },
    ],
    practicalPrompts: [
      {
        partA: 'Oral Reading & Dialogue Writing between a Student and Librarian regarding exam reference books.',
        partAUrdu: '',
        partB: '',
        partBUrdu: '',
      },
    ],
  },
  urdu: {
    mcqs: [
      { question: 'قواعد کی رو سے وہ اسم جو کسی خاص شخص، جگہ یا چیز کا نام ہو، کہلاتا ہے:', options: ['اسمِ نکرہ', 'اسمِ معرفہ', 'اسمِ صفت', 'اسمِ ضمیر'], correctIndex: 1, chapter: 'قواعد' },
      { question: 'لفظ "شمع" کا متضاد کیا ہے؟', options: ['چراغ', 'پروانہ', 'ظلمت / تاریکی', 'روشنی'], correctIndex: 2, chapter: 'متضاد' },
      { question: 'محاورہ "باغ باغ ہونا" کا درست مفہوم ہے:', options: ['ناراض ہونا', 'بہت خوش ہونا', 'حیران ہونا', 'غمگین ہونا'], correctIndex: 1, chapter: 'محاورات' },
      { question: 'علامہ اقبال کی نظم "شکوہ" کس مجموعہ کلام میں شامل ہے؟', options: ['بالِ جبریل', 'بانگِ درا', 'ضربِ کلیم', 'ارمغانِ حجاز'], correctIndex: 1, chapter: 'ادب' },
      { question: 'سبق "ہجرتِ نبویؐ" کے مصنف کون ہیں؟', options: ['مولانا شبلی نعمانی', 'سرسید احمد خان', 'ڈپٹی نذیر احمد', 'مولانا حالی'], correctIndex: 0, chapter: 'نثر' },
      { question: 'کسی مشہور تاریخی واقعہ یا روایت کی طرف مختصر اشارہ کہلاتا ہے:', options: ['تشبیہ', 'استعارہ', 'تلمیح', 'کنایہ'], correctIndex: 2, chapter: 'صنائع بدائع' },
      { question: '"شیر کی طرح بہادر" قواعد کی رو سے مثال ہے:', options: ['تشبیہ کی', 'استعارہ کی', 'مبالغہ کی', 'کنایہ کی'], correctIndex: 0, chapter: 'علمِ بیان' },
      { question: 'اردو غزل کا پہلا شعر جس کے دونوں مصرعے ہم قافیہ و ہم ردیف ہوں:', options: ['مقطع', 'مطلع', 'ردیف', 'بیت'], correctIndex: 1, chapter: 'عروض' },
    ],
    shortQuestions: [
      { text: 'ہجرتِ نبویؐ کے وقت کفار نے آپؐ کے گھر کا محاصرہ کیوں کیا اور حضرت علیؓ کا کیا کردار تھا؟', textUrdu: 'ہجرتِ نبویؐ کے وقت کفار نے آپؐ کے گھر کا محاصرہ کیوں کیا اور حضرت علیؓ کا کیا کردار تھا؟', answerHint: 'امانتوں کی واپسی اور حفاظت' },
      { text: 'مرزا غالب کی طبیعت میں کون سی دو نمایاں خوبیاں پائی جاتی تھیں؟', textUrdu: 'مرزا غالب کی طبیعت میں کون سی دو نمایاں خوبیاں پائی جاتی تھیں؟', answerHint: 'مروت و خوش طبعی' },
      { text: 'سرسید احمد خان کے نزدیک کاہلی سے کیا مراد ہے؟', textUrdu: 'سرسید احمد خان کے نزدیک کاہلی سے کیا مراد ہے؟', answerHint: 'دلی قوا کو بے کار چھوڑ دینا' },
      { text: 'تشبیہ اور استعارہ میں بنیادی فرق مثال کے ساتھ بیان کریں۔', textUrdu: 'تشبیہ اور استعارہ میں بنیادی فرق مثال کے ساتھ بیان کریں۔', answerHint: 'حرفِ تشبیہ کی موجودگی' },
      { text: 'مطلع اور مقطع کی تعریف کریں۔', textUrdu: 'مطلع اور مقطع کی تعریف کریں۔', answerHint: 'پہلا ہم قافیہ شعر اور تخلص والا آخری شعر' },
      { text: 'محاورات کو جملوں میں استعمال کریں: (۱) چار چاند لگانا (۲) آسمان سر پر اٹھانا۔', textUrdu: 'محاورات کو جملوں میں استعمال کریں: (۱) چار چاند لگانا (۲) آسمان سر پر اٹھانا۔', answerHint: 'رونق بڑھانا؛ شور مچانا' },
    ],
    longQuestions: [
      {
        partA: 'نظم اور غزل کے اشعار کی تشریح بمعہ حوالہ شاعر و نظم تحریر کریں۔',
        partAUrdu: 'نظم اور غزل کے اشعار کی تشریح بمعہ حوالہ شاعر و نظم تحریر کریں۔',
        partB: 'دیے گئے نثری اقتباس کی تشریح سیاق و سباق کے حوالے سے کریں اور خط کشیدہ الفاظ کے معانی لکھیں۔',
        partBUrdu: 'دیے گئے نثری اقتباس کی تشریح سیاق و سباق کے حوالے سے کریں اور خط کشیدہ الفاظ کے معانی لکھیں۔',
      },
      {
        partA: 'کسی ایک سبق کا خلاصہ اپنے الفاظ میں تحریر کریں اور مصنف کا نام لکھیں۔',
        partAUrdu: 'کسی ایک سبق کا خلاصہ اپنے الفاظ میں تحریر کریں اور مصنف کا نام لکھیں۔',
        partB: 'پرنسپل صاحب کے نام فیس معافی کی درخواست یا دوست کو کامیابی پر مبارکباد کا خط لکھیں۔',
        partBUrdu: 'پرنسپل صاحب کے نام فیس معافی کی درخواست یا دوست کو کامیابی پر مبارکباد کا خط لکھیں۔',
      },
      {
        partA: 'درج ذیل عنوانات میں سے کسی ایک پر مفصل مضمون تحریر کریں: (۱) محنت کی عظمت  (۲) علم کے فائدے  (۳) وطن سے محبت۔',
        partAUrdu: 'درج ذیل عنوانات میں سے کسی ایک پر مفصل مضمون تحریر کریں: (۱) محنت کی عظمت  (۲) علم کے فائدے  (۳) وطن سے محبت۔',
        partB: '',
        partBUrdu: '',
      },
    ],
    practicalPrompts: [
      {
        partA: 'اردو املا، خوشخطی اور درست تلفظ کے ساتھ عبارت خوانی۔',
        partAUrdu: 'اردو املا، خوشخطی اور درست تلفظ کے ساتھ عبارت خوانی۔',
        partB: '',
        partBUrdu: '',
      },
    ],
  },
  islamiat: {
    mcqs: [
      { question: 'قرآن مجید کی سب سے طویل سورت کون سی ہے؟', options: ['سورۃ آلِ عمران', 'سورۃ البقرہ', 'سورۃ النساء', 'سورۃ المائدہ'], correctIndex: 1, chapter: 'قرآن' },
      { question: 'نزولِ وحی کا سلسلہ کتنے عرصے میں مکمل ہوا؟', options: ['10 سال', '15 سال', '23 سال', '25 سال'], correctIndex: 2, chapter: 'وحی' },
      { question: 'اسلام کا سب سے پہلا رکن کون سا ہے؟', options: ['نماز', 'زکوٰۃ', 'توحید و رسالت', 'روزہ'], correctIndex: 2, chapter: 'عقائد' },
      { question: 'غزوہ بدر کس ہجری سال میں پیش آیا؟', options: ['1 ہجری', '2 ہجری', '3 ہجری', '5 ہجری'], correctIndex: 1, chapter: 'سیرت' },
      { question: 'زکوٰۃ کا نصاب چاندی کے کتنے تولے ہے؟', options: ['ساڑھے سات تولے', 'ساڑھے باون تولے', 'پچاس تولے', 'ستّر تولے'], correctIndex: 1, chapter: 'عبادات' },
      { question: 'صلح حدیبیہ کس سن ہجری میں ہوئی؟', options: ['4 ہجری', '5 ہجری', '6 ہجری', '8 ہجری'], correctIndex: 2, chapter: 'سیرت' },
      { question: 'قرآن مجید میں کل کتنی سورتیں ہیں؟', options: ['110', '114', '120', '30'], correctIndex: 1, chapter: 'قرآن' },
    ],
    shortQuestions: [
      { text: 'عقیدہ توحید کے انسانی زندگی پر دو اثرات تحریر کریں۔', textUrdu: 'عقیدہ توحید کے انسانی زندگی پر دو اثرات تحریر کریں۔', answerHint: 'عزتِ نفس اور بے خوفی' },
      { text: 'ختمِ نبوتؐ کا مفہوم بیان کریں اور ایک قرآنی دلیل لکھیں۔', textUrdu: 'ختمِ نبوتؐ کا مفہوم بیان کریں اور ایک قرآنی دلیل لکھیں۔', answerHint: 'آپؐ آخری نبی ہیں' },
      { text: 'صلح حدیبیہ کو "فتح مبین" کیوں کہا گیا؟', textUrdu: 'صلح حدیبیہ کو "فتح مبین" کیوں کہا گیا؟', answerHint: 'امن و اشاعتِ اسلام' },
      { text: 'نماز کی پابندی کے دو معاشرتی فوائد بیان کریں۔', textUrdu: 'نماز کی پابندی کے دو معاشرتی فوائد بیان کریں۔', answerHint: 'وقت کی پابندی و مساوات' },
      { text: 'پڑوسیوں کے دو حقوق تحریر کریں۔', textUrdu: 'پڑوسیوں کے دو حقوق تحریر کریں۔', answerHint: 'حسنِ سلوک و خیر خواہی' },
      { text: 'امانت و دیانت سے کیا مراد ہے؟', textUrdu: 'امانت و دیانت سے کیا مراد ہے؟', answerHint: 'حق دار کو پورا حق دینا' },
    ],
    longQuestions: [
      {
        partA: 'عقیدہ رسالتؐ کی ضرورت و اہمیت اور ختمِ نبوتؐ پر تفصیلی نوٹ تحریر کریں۔',
        partAUrdu: 'عقیدہ رسالتؐ کی ضرورت و اہمیت اور ختمِ نبوتؐ پر تفصیلی نوٹ تحریر کریں۔',
        partB: '',
        partBUrdu: '',
      },
      {
        partA: 'خطبہ حجتہ الوداع کے اہم انسانی حقوق اور معاشرتی اصول بیان کریں۔',
        partAUrdu: 'خطبہ حجتہ الوداع کے اہم انسانی حقوق اور معاشرتی اصول بیان کریں۔',
        partB: '',
        partBUrdu: '',
      },
    ],
    practicalPrompts: [
      {
        partA: 'ناظرہ و حفظ: آخری دس سورتوں کی درست تجوید کے ساتھ تلاوت۔',
        partAUrdu: 'ناظرہ و حفظ: آخری دس سورتوں کی درست تجوید کے ساتھ تلاوت۔',
        partB: '',
        partBUrdu: '',
      },
    ],
  },
  'pakistan studies': {
    mcqs: [
      {
        question: 'The Lahore Resolution (Pakistan Resolution) was passed on:',
        questionUrdu: 'قراردادِ لاہور (قراردادِ پاکستان) کب منظور ہوئی؟',
        options: ['14 August 1947', '23 March 1940', '3 June 1947', '11 September 1948'],
        optionsUrdu: ['14 اگست 1947', '23 مارچ 1940', '3 جون 1947', '11 ستمبر 1948'],
        correctIndex: 1,
        chapter: 'Pakistan Movement',
      },
      {
        question: 'The Objectives Resolution was passed in:',
        questionUrdu: 'قراردادِ مقاصد کب منظور ہوئی؟',
        options: ['1947', '1948', '1949', '1956'],
        optionsUrdu: ['1947', '1948', '1949', '1956'],
        correctIndex: 2,
        chapter: 'Constitution',
      },
      {
        question: 'Who gave the Presidential Address at Allahabad in 1930?',
        questionUrdu: '1930 میں خطبہ الہ آباد کس نے پیش کیا؟',
        options: ['Quaid-e-Azam', 'Allama Muhammad Iqbal', 'Liaquat Ali Khan', 'Sir Syed Ahmad Khan'],
        optionsUrdu: ['قائداعظمؒ', 'علامہ محمد اقبالؒ', 'لیاقت علی خان', 'سرسید احمد خان'],
        correctIndex: 1,
        chapter: 'Ideology',
      },
      {
        question: 'Which is the highest mountain peak in Pakistan?',
        questionUrdu: 'پاکستان کی سب سے بلند پہاڑی چوٹی کون سی ہے؟',
        options: ['Nanga Parbat', 'K-2 (Godwin Austen)', 'Tirich Mir', 'Rakaposhi'],
        optionsUrdu: ['نانگا پربت', 'کے ٹو (K-2)', 'ترچ میر', 'راکاپوشی'],
        correctIndex: 1,
        chapter: 'Geography',
      },
      {
        question: 'Indus Waters Treaty between Pakistan and India was signed in:',
        questionUrdu: 'پاکستان اور بھارت کے درمیان سندھ طاس معاہدہ کب طے پایا؟',
        options: ['1958', '1960', '1965', '1973'],
        optionsUrdu: ['1958', '1960', '1965', '1973'],
        correctIndex: 1,
        chapter: 'Foreign Policy',
      },
      {
        question: 'Constitution of 1973 in Pakistan came into force on:',
        questionUrdu: 'پاکستان کا 1973 کا آئین کب نافذ ہوا؟',
        options: ['23 March 1973', '14 August 1973', '12 October 1973', '10 April 1973'],
        optionsUrdu: ['23 مارچ 1973', '14 اگست 1973', '12 اکتوبر 1973', '10 اپریل 1973'],
        correctIndex: 1,
        chapter: 'Constitution',
      },
      {
        question: 'State Bank of Pakistan was inaugurated by Quaid-e-Azam on:',
        questionUrdu: 'قائداعظمؒ نے سٹیٹ بینک آف پاکستان کا افتتاح کب کیا؟',
        options: ['1 July 1948', '14 August 1947', '15 August 1948', '11 September 1948'],
        optionsUrdu: ['1 جولائی 1948', '14 اگست 1947', '15 اگست 1948', '11 ستمبر 1948'],
        correctIndex: 0,
        chapter: 'Early Challenges',
      },
      {
        question: 'CPEC connects Kashgar to which port in Pakistan?',
        questionUrdu: 'سی پیک (CPEC) کاشغر کو پاکستان کی کس بندرگاہ سے ملاتا ہے؟',
        options: ['Karachi Port', 'Port Qasim', 'Gwadar Port', 'Pasni'],
        optionsUrdu: ['کراچی پورٹ', 'پورٹ قاسم', 'گوادر پورٹ', 'پسنی'],
        correctIndex: 2,
        chapter: 'Economy',
      },
    ],
    shortQuestions: [
      {
        text: 'Define Ideology of Pakistan in the light of Quaid-e-Azam’s statements.',
        textUrdu: 'قائداعظمؒ کے ارشادات کی روشنی میں نظریہ پاکستان کی تعریف کریں۔',
        answerHint: 'Islamic democratic welfare state based on equality and justice.',
      },
      {
        text: 'Write two main points of the Two-Nation Theory.',
        textUrdu: 'دو قومی نظریہ کے دو بنیادی نکات تحریر کریں۔',
        answerHint: 'Muslims and Hindus are two distinct nations in religion and culture.',
      },
      {
        text: 'State two early problems faced by Pakistan immediately after independence in 1947.',
        textUrdu: 'قیامِ پاکستان کے فوراً بعد پیش آنے والی دو ابتدائی مشکلات بیان کریں۔',
        answerHint: 'Refugees rehabilitation, Kashmir issue, division of assets.',
      },
      {
        text: 'Write the names of four major rivers of Punjab.',
        textUrdu: 'پنجاب کے چار بڑے دریاؤں کے نام تحریر کریں۔',
        answerHint: 'Indus, Jhelum, Chenab, Ravi, Sutlej.',
      },
      {
        text: 'What is the importance of the 1973 Constitution of Pakistan?',
        textUrdu: 'پاکستان کے 1973 کے آئین کی اہمیت بیان کریں۔',
        answerHint: 'Federal parliamentary system, Islamic provisions, fundamental rights.',
      },
      {
        text: 'Mention two ways to overcome the energy crisis in Pakistan.',
        textUrdu: 'پاکستان میں توانائی کے بحران پر قابو پانے کے دو طریقے تحریر کریں۔',
        answerHint: 'Hydel dams and solar/wind renewable parks.',
      },
    ],
    longQuestions: [
      {
        partA: 'Explain the Ideology of Pakistan in the light of the sayings of Allama Iqbal and Quaid-e-Azam.',
        partAUrdu: 'علامہ اقبالؒ اور قائداعظمؒ کے فرمودات کی روشنی میں نظریہ پاکستان کی وضاحت کریں۔',
        partB: '',
        partBUrdu: '',
      },
      {
        partA: 'Describe the salient features of the 1973 Constitution of the Islamic Republic of Pakistan.',
        partAUrdu: 'اسلامی جمہوریہ پاکستان کے 1973 کے آئین کی نمایاں خصوصیات بیان کریں۔',
        partB: '',
        partBUrdu: '',
      },
      {
        partA: 'Discuss the geographical location of Pakistan and its strategic importance in South Asia.',
        partAUrdu: 'پاکستان کے محلِ وقوع اور جنوبی ایشیا میں اس کی جغرافیائی اہمیت بیان کریں۔',
        partB: '',
        partBUrdu: '',
      },
    ],
    practicalPrompts: [
      {
        partA: 'Draw an outline map of Pakistan and mark all provinces, Islamabad, and Gwadar Port.',
        partAUrdu: 'پاکستان کا نقشہ بنا کر صوبے، اسلام آباد اور گوادر پورٹ کی نشاندہی کریں۔',
        partB: '',
        partBUrdu: '',
      },
    ],
  },
};

function findBankSubjectKey(classLevel: BoardClassLevel, subject: string): string {
  const s = subject.toLowerCase();
  if (s.includes('phys')) return 'physics';
  if (s.includes('chem')) return 'chemistry';
  if (s.includes('math') || s.includes('stat') || s.includes('account')) {
    if (classLevel === '9th' && !s.includes('general')) return 'mathematics 9th';
    if (classLevel === '10th' && !s.includes('general')) return 'mathematics 10th';
    return 'mathematics';
  }
  if (s.includes('comp')) return 'computer science';
  if (s.includes('bio') || s.includes('general science')) return 'biology';
  if (s.includes('eng')) return 'english';
  if (s.includes('urdu') || s.includes('punjabi')) return 'urdu';
  if (s.includes('islam') || s.includes('tarjuma')) return 'islamiat';
  if (
    s.includes('pak') ||
    s.includes('civic') ||
    s.includes('educat') ||
    s.includes('econ') ||
    s.includes('sociol') ||
    s.includes('comm')
  ) {
    return 'pakistan studies';
  }
  return 'physics';
}

export function computeSyllabusScopeLabel(
  syllabusMode: SyllabusMode,
  selectedChapters: string[],
  customScopeText: string
): string {
  if (syllabusMode === 'smart-syllabus') {
    return selectedChapters.length > 0
      ? `Smart Syllabus (ALP): ${selectedChapters.slice(0, 4).join(', ')}${selectedChapters.length > 4 ? ` (+${selectedChapters.length - 4} more)` : ''}`
      : 'Smart Syllabus (ALP Reduced Curriculum)';
  }
  if (syllabusMode === 'half-book-1') {
    return selectedChapters.length > 0
      ? `1st Half Book (${selectedChapters.map((c) => c.split(':')[0]).join(', ')})`
      : '1st Half Book (Chapters 1 to Mid)';
  }
  if (syllabusMode === 'half-book-2') {
    return selectedChapters.length > 0
      ? `2nd Half Book (${selectedChapters.map((c) => c.split(':')[0]).join(', ')})`
      : '2nd Half Book (Mid to Final Chapter)';
  }
  if (syllabusMode === 'chapter-wise' || syllabusMode === 'two-chapter') {
    if (selectedChapters.length > 0) {
      return selectedChapters.join(' | ');
    }
    return syllabusMode === 'two-chapter' ? '2-Chapter Unit Pair Test' : 'Selected Chapter Test';
  }
  if (syllabusMode === 'custom-topic' && customScopeText.trim()) {
    return customScopeText.trim();
  }
  return 'Full Book (100% Complete PCTB Curriculum)';
}

export function buildPresetBoardPaper(params: {
  boardName: PunjabBoardName;
  instituteName: string;
  classLevel: BoardClassLevel;
  subject: string;
  paperType: QuestionPaperType;
  syllabusMode?: SyllabusMode;
  selectedChapters?: string[];
  medium: PaperMedium;
  syllabusScope: string;
  groupShift: 'Group-I (Morning)' | 'Group-II (Evening)' | 'Test Series';
}): GeneratedPaperData {
  const scheme = getSubjectScheme(params.classLevel, params.subject);
  const bankKey = findBankSubjectKey(params.classLevel, params.subject);
  const bank = QUESTION_BANK[bankKey] || QUESTION_BANK.physics;

  const effectiveMode: SyllabusMode = params.syllabusMode || 'full-book';
  const effectiveChapters = params.selectedChapters || [];

  const isPureUrdu =
    params.medium === 'Urdu Medium (RTL)' ||
    params.subject.toLowerCase().includes('urdu') ||
    params.subject.toLowerCase().includes('islamiat') ||
    params.subject.toLowerCase().includes('tarjuma');

  const isDualMedium =
    params.medium === 'Both (Urdu & English)' &&
    !params.subject.toLowerCase().includes('english') &&
    !params.subject.toLowerCase().includes('urdu') &&
    !params.subject.toLowerCase().includes('islamiat') &&
    !params.subject.toLowerCase().includes('tarjuma');

  const effectiveMedium: PaperMedium = isPureUrdu
    ? 'Urdu Medium (RTL)'
    : isDualMedium
    ? 'Both (Urdu & English)'
    : params.medium;

  const uid = (prefix: string, idx: number) => `${prefix}_${Date.now()}_${idx}`;

  const matchesSelectedChapters = (itemChapter?: string) => {
    if (effectiveChapters.length === 0 || !itemChapter) return true;
    const chLower = itemChapter.toLowerCase();
    return effectiveChapters.some((sel) => {
      const sLower = sel.toLowerCase();
      return sLower.includes(chLower) || chLower.includes(sLower.split(':')[0].trim());
    });
  };

  const chapterFilteredMcqs =
    effectiveChapters.length > 0 && bank.mcqs.some((m) => matchesSelectedChapters(m.chapter))
      ? [
          ...bank.mcqs.filter((m) => matchesSelectedChapters(m.chapter)),
          ...bank.mcqs.filter((m) => !matchesSelectedChapters(m.chapter)),
        ]
      : bank.mcqs;

  const chapterFilteredShorts =
    effectiveChapters.length > 0 &&
    bank.shortQuestions.some((q: any) => matchesSelectedChapters(q.chapter))
      ? [
          ...bank.shortQuestions.filter((q: any) => matchesSelectedChapters(q.chapter)),
          ...bank.shortQuestions.filter((q: any) => !matchesSelectedChapters(q.chapter)),
        ]
      : bank.shortQuestions;

  const mcqCountTarget =
    params.paperType === 'objective-mcq'
      ? Math.min(chapterFilteredMcqs.length, 20)
      : params.paperType === 'chapter-test'
      ? Math.min(chapterFilteredMcqs.length, 8)
      : params.paperType === 'short-questions' ||
        params.paperType === 'long-essay' ||
        params.paperType === 'practical-viva'
      ? 0
      : Math.min(chapterFilteredMcqs.length, scheme.objectiveMarks);

  const mcqs: McqItem[] = Array.from({ length: mcqCountTarget }, (_, i) => {
    const src = chapterFilteredMcqs[i % chapterFilteredMcqs.length];
    return {
      id: uid('mcq', i),
      question: src.question,
      questionUrdu: src.questionUrdu || '',
      options: [...src.options] as [string, string, string, string],
      optionsUrdu: src.optionsUrdu
        ? ([...src.optionsUrdu] as [string, string, string, string])
        : undefined,
      correctIndex: src.correctIndex,
      chapter: src.chapter || effectiveChapters[i % Math.max(1, effectiveChapters.length)] || '',
    };
  });

  const buildShortGroup = (
    qNum: string,
    startIdx: number,
    count: number,
    attempt: number
  ): ShortQuestionGroup => ({
    id: uid('sg', startIdx),
    questionNumber: qNum,
    instruction: isPureUrdu
      ? `کوئی سے ${attempt} سوالات کے مختصر جوابات تحریر کریں۔`
      : `Write short answers to any ${attempt} questions.`,
    instructionUrdu: `کوئی سے ${attempt} سوالات کے مختصر جوابات تحریر کریں۔`,
    attemptCount: attempt,
    marksPerQuestion: scheme.shortMarksEach,
    questions: Array.from({ length: count }, (_, idx) => {
      const item = chapterFilteredShorts[(startIdx + idx) % chapterFilteredShorts.length];
      return {
        id: uid(`sq_${qNum}`, idx),
        text: item.text,
        textUrdu: item.textUrdu || '',
        answerHint: item.answerHint,
      };
    }),
  });

  const perGroupCount = Math.min(scheme.shortTotalPerGroup, chapterFilteredShorts.length);
  const perGroupAttempt = Math.min(scheme.shortAttemptCount, perGroupCount);
  const group3Attempt =
    scheme.shortAttemptCount >= 6
      ? perGroupAttempt
      : Math.min(4, perGroupAttempt);

  let shortGroups: ShortQuestionGroup[] = [];
  if (
    params.paperType === 'full-board' ||
    params.paperType === 'half-book' ||
    params.paperType === 'full-book-sendup' ||
    params.paperType === 'slo-conceptual'
  ) {
    shortGroups = [
      buildShortGroup('Q.2', 0, perGroupCount, perGroupAttempt),
      buildShortGroup('Q.3', perGroupCount, perGroupCount, perGroupAttempt),
      buildShortGroup('Q.4', perGroupCount * 2, perGroupCount, group3Attempt),
    ];
  } else if (params.paperType === 'short-questions') {
    shortGroups = [
      buildShortGroup('Q.1', 0, Math.min(9, chapterFilteredShorts.length), Math.min(6, perGroupAttempt)),
      buildShortGroup('Q.2', 8, Math.min(9, chapterFilteredShorts.length), Math.min(6, perGroupAttempt)),
    ];
  } else if (params.paperType === 'chapter-test') {
    shortGroups = [buildShortGroup('Q.2', 0, Math.min(7, chapterFilteredShorts.length), 5)];
  }

  let longQuestions: LongQuestionItem[] = [];
  if (params.paperType === 'practical-viva') {
    longQuestions = bank.practicalPrompts.map((p, idx) => ({
      id: uid('prac', idx),
      questionNumber: `Practical ${idx + 1}`,
      marks: 15,
      partA: p.partA,
      partAUrdu: p.partAUrdu || '',
      partAMarks: 10,
      partB: p.partB,
      partBUrdu: p.partBUrdu || '',
      partBMarks: p.partB ? 5 : 0,
    }));
  } else if (
    params.paperType === 'full-board' ||
    params.paperType === 'half-book' ||
    params.paperType === 'full-book-sendup' ||
    params.paperType === 'slo-conceptual' ||
    params.paperType === 'long-essay'
  ) {
    longQuestions = bank.longQuestions.map((lq, idx) => {
      const hasPartB = Boolean(lq.partB && lq.partB.trim());
      const aMarks = hasPartB ? scheme.longPartAMarks : scheme.longPartAMarks + scheme.longPartBMarks;
      const bMarks = hasPartB ? scheme.longPartBMarks : 0;
      return {
        id: uid('lq', idx),
        questionNumber: `Q.${shortGroups.length + 2 + idx}`,
        marks: aMarks + bMarks,
        partA: lq.partA,
        partAUrdu: lq.partAUrdu || '',
        partAMarks: aMarks,
        partB: lq.partB,
        partBUrdu: lq.partBUrdu || '',
        partBMarks: bMarks,
      };
    });
  } else if (params.paperType === 'chapter-test') {
    const first = bank.longQuestions[0];
    const hasPartB = Boolean(first.partB && first.partB.trim());
    const aMarks = hasPartB ? scheme.longPartAMarks : scheme.longPartAMarks + scheme.longPartBMarks;
    const bMarks = hasPartB ? scheme.longPartBMarks : 0;
    longQuestions = [
      {
        id: uid('lq', 0),
        questionNumber: 'Q.3',
        marks: aMarks + bMarks,
        partA: first.partA,
        partAUrdu: first.partAUrdu || '',
        partAMarks: aMarks,
        partB: first.partB,
        partBUrdu: first.partBUrdu || '',
        partBMarks: bMarks,
      },
    ];
  }

  const objMarks = mcqs.length;
  const shortTotalMarks = shortGroups.reduce(
    (sum, g) => sum + g.attemptCount * g.marksPerQuestion,
    0
  );
  const longAttempt =
    params.paperType === 'practical-viva'
      ? longQuestions.length
      : params.paperType === 'chapter-test'
      ? Math.min(1, longQuestions.length)
      : Math.min(scheme.longAttemptCount, longQuestions.length);

  const avgLongMarks =
    longQuestions.length > 0
      ? Math.round(longQuestions.reduce((s, q) => s + q.marks, 0) / longQuestions.length)
      : 0;
  const subMarks = shortTotalMarks + longAttempt * avgLongMarks;

  const typeLabel =
    PAPER_TYPE_OPTIONS.find((p) => p.id === params.paperType)?.shortLabel || 'Board Pattern';
  const syllabusModeTitle =
    SYLLABUS_MODE_OPTIONS.find((s) => s.id === effectiveMode)?.label || '';

  return {
    boardName: params.boardName,
    instituteName: params.instituteName || 'Educare Help Desk Model Test Academy',
    classLevel: params.classLevel,
    subject: params.subject,
    paperType: params.paperType,
    syllabusMode: effectiveMode,
    selectedChapters: effectiveChapters,
    medium: effectiveMedium,
    examTitle:
      effectiveMode === 'smart-syllabus'
        ? `${typeLabel} — Smart Syllabus (ALP)`
        : effectiveMode === 'half-book-1' || effectiveMode === 'half-book-2' || effectiveMode === 'chapter-wise' || effectiveMode === 'two-chapter'
        ? `${syllabusModeTitle} (${typeLabel})`
        : `${typeLabel} Examination`,
    syllabusScope: params.syllabusScope || computeSyllabusScopeLabel(effectiveMode, effectiveChapters, ''),
    sessionYear: '2026–2027',
    groupShift: params.groupShift,
    paperCode: String(Math.floor(1000 + Math.random() * 8999)),
    objectiveTime:
      params.paperType === 'objective-mcq'
        ? '25 Minutes'
        : mcqs.length > 0
        ? scheme.objectiveTime
        : '—',
    subjectiveTime:
      params.paperType === 'objective-mcq'
        ? '—'
        : params.paperType === 'chapter-test'
        ? '50 Minutes'
        : scheme.subjectiveTime,
    objectiveMarks: objMarks,
    subjectiveMarks: subMarks,
    shortNoteInstruction: isPureUrdu
      ? 'حصہ اول (مختصر سوالات): ہر سوال کے سامنے دی گئی ہدایات کے مطابق مختصر جوابات تحریر کریں۔'
      : effectiveMedium === 'Both (Urdu & English)'
      ? 'SECTION - I (Short Questions) | حصہ اول (مختصر سوالات)'
      : 'SECTION - I (Short Questions): Attempt required number of short questions from each group clearly.',
    longNoteInstruction:
      params.paperType === 'practical-viva'
        ? 'Perform allotted lab experiments carefully, draw labeled diagrams/tables, and submit practical notebook.'
        : isPureUrdu
        ? `حصہ دوم (تفصیلی سوالات): کوئی سے ${longAttempt} تفصیلی سوالات کے جوابات تحریر کریں۔`
        : effectiveMedium === 'Both (Urdu & English)'
        ? `SECTION - II (Essay / Long Questions): Attempt any ${longAttempt} questions. | حصہ دوم: کوئی سے ${longAttempt} سوالات حل کریں۔`
        : `SECTION - II (Essay / Long Questions): Attempt any ${longAttempt} questions out of ${longQuestions.length}.`,
    longAttemptRequired: longAttempt,
    mcqs,
    shortGroups,
    longQuestions,
  };
}

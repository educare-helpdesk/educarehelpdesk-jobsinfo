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

export type PaperMedium = 'English Medium' | 'Urdu / Bilingual' | 'Urdu Medium (RTL)';

export interface McqItem {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  chapter?: string;
}

export interface ShortQuestionGroup {
  id: string;
  questionNumber: string; // e.g. 'Q.2', 'Q.3', 'Q.4'
  instruction: string; // e.g. 'Write short answers to any FIVE (5) questions.'
  attemptCount: number;
  marksPerQuestion: number;
  questions: Array<{
    id: string;
    text: string;
    answerHint?: string;
  }>;
}

export interface LongQuestionItem {
  id: string;
  questionNumber: string; // e.g. 'Q.5', 'Q.6'
  marks: number;
  partA: string;
  partAMarks: number;
  partB: string;
  partBMarks: number;
  orAlternative?: string;
}

export interface GeneratedPaperData {
  boardName: PunjabBoardName;
  instituteName: string;
  classLevel: BoardClassLevel;
  subject: string;
  paperType: QuestionPaperType;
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
    desc: 'Focused classroom or academy test covering 1–2 chapters',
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

  // Science (Physics, Chemistry, Biology) default PBCC pattern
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

interface SubjectBankContent {
  mcqs: Omit<McqItem, 'id'>[];
  shortQuestions: Array<{ text: string; answerHint: string }>;
  longQuestions: Array<{ partA: string; partB: string }>;
  practicalPrompts: Array<{ partA: string; partB: string }>;
}

const QUESTION_BANK: Record<string, SubjectBankContent> = {
  physics: {
    mcqs: [
      { question: 'The SI unit of work and energy is:', options: ['Newton', 'Watt', 'Joule', 'Pascal'], correctIndex: 2, chapter: 'Ch 6' },
      { question: 'Which physical quantity is a vector quantity?', options: ['Speed', 'Distance', 'Mass', 'Velocity'], correctIndex: 3, chapter: 'Ch 2' },
      { question: 'Value of gravitational acceleration "g" near Earth surface is:', options: ['9.8 m/s²', '6.67 m/s²', '1.6 m/s²', '10.8 m/s²'], correctIndex: 0, chapter: 'Ch 5' },
      { question: 'The rate of change of momentum of a body is equal to:', options: ['Impulse', 'Applied Force', 'Torque', 'Power'], correctIndex: 1, chapter: 'Ch 3' },
      { question: 'A vernier callipers can accurately measure length up to:', options: ['1 mm', '0.1 mm', '0.01 mm', '0.001 mm'], correctIndex: 1, chapter: 'Ch 1' },
      { question: 'Inertia of a body directly depends upon its:', options: ['Velocity', 'Force', 'Mass', 'Volume'], correctIndex: 2, chapter: 'Ch 3' },
      { question: 'The turning effect of a force about an axis is called:', options: ['Momentum', 'Torque', 'Impulse', 'Centripetal Force'], correctIndex: 1, chapter: 'Ch 4' },
      { question: 'If velocity of a moving body is doubled, its kinetic energy becomes:', options: ['Double', 'Half', 'Four times', 'Eight times'], correctIndex: 2, chapter: 'Ch 6' },
      { question: 'SI unit of pressure is Pascal, which is equal to:', options: ['N·m', 'N/m²', 'J/s', 'kg·m/s'], correctIndex: 1, chapter: 'Ch 7' },
      { question: 'In vacuum, all electromagnetic waves travel with the speed of:', options: ['3 × 10⁸ m/s', '340 m/s', '1.5 × 10⁸ m/s', '3 × 10⁶ m/s'], correctIndex: 0, chapter: 'Wave Optics' },
      { question: 'Ohm’s law states that V = IR is valid when temperature remains:', options: ['Increasing', 'Decreasing', 'Constant', 'Zero'], correctIndex: 2, chapter: 'Current Electricity' },
      { question: 'Which device converts mechanical energy into electrical energy?', options: ['Electric Motor', 'Transformer', 'AC Generator', 'Galvanometer'], correctIndex: 2, chapter: 'Electromagnetism' },
    ],
    shortQuestions: [
      { text: 'Differentiate between base quantities and derived quantities with two examples each.', answerHint: 'Base: length, mass, time. Derived: velocity, force, density.' },
      { text: 'Define uniform velocity and uniform acceleration.', answerHint: 'Equal displacement in equal time intervals; equal velocity change in equal time.' },
      { text: 'State Newton’s Second Law of Motion and write its mathematical equation.', answerHint: 'F = ma; acceleration is directly proportional to net force.' },
      { text: 'Why are banking of roads and seat belts necessary for safe driving?', answerHint: 'Banking supplies centripetal force; seat belts counter forward inertia.' },
      { text: 'Define couple and give two daily life examples.', answerHint: 'Two equal opposite parallel forces not along same line; steering wheel, water tap.' },
      { text: 'State the Principle of Conservation of Energy.', answerHint: 'Energy can neither be created nor destroyed, only transformed.' },
      { text: 'Define Pascal’s Law and mention one hydraulic application.', answerHint: 'Pressure applied to enclosed fluid transmits equally; hydraulic press/brakes.' },
      { text: 'What is meant by Simple Harmonic Motion (SHM)? Write two conditions.', answerHint: 'Restoring force proportional to displacement and directed toward mean position.' },
      { text: 'Distinguish between longitudinal waves and transverse waves.', answerHint: 'Particle vibration parallel vs perpendicular to wave propagation.' },
      { text: 'State Coulomb’s Law and write the value of Coulomb constant k.', answerHint: 'F = k q1 q2 / r², k = 9 × 10⁹ N·m²/C².' },
      { text: 'What is the difference between ohmic and non-ohmic conductors?', answerHint: 'Ohmic obeys V=IR linearly (metals); non-ohmic does not (filament bulb, diode).' },
      { text: 'Define Lenz’s Law and explain how it obeys conservation of energy.', answerHint: 'Induced current opposes the cause producing it.' },
      { text: 'Write two differences between step-up and step-down transformers.', answerHint: 'Secondary turns > primary (increases V) vs primary > secondary (decreases V).' },
      { text: 'Define half-life of a radioactive element and give one medical use of isotopes.', answerHint: 'Time in which half of nuclei decay; Iodine-131 for thyroid therapy.' },
      { text: 'Why does the resistance of a metallic conductor increase with temperature?', answerHint: 'Increased thermal agitation causes more frequent electron-lattice collisions.' },
    ],
    longQuestions: [
      {
        partA: 'Derive the second and third equations of motion graphically using a velocity-time graph.',
        partB: 'A car initially moving at 20 m/s accelerates uniformly at 2 m/s² for 5 seconds. Calculate its final velocity and total distance covered.',
      },
      {
        partA: 'State and explain the Law of Conservation of Linear Momentum with the example of two colliding spheres.',
        partB: 'A bullet of mass 20 g is fired from a gun of mass 5 kg with velocity 200 m/s. Find the recoil velocity of the gun.',
      },
      {
        partA: 'Explain Kinetic Energy and Potential Energy. Derive expressions K.E = ½mv² and P.E = mgh.',
        partB: 'A machine lifts a 50 kg block vertically to a height of 12 m in 10 seconds. Calculate its power (g = 10 m/s²).',
      },
    ],
    practicalPrompts: [
      {
        partA: 'Measure the volume of a solid cylinder using a Vernier Callipers. Write apparatus, formula, and record at least three observations for diameter and length.',
        partB: 'Find the acceleration due to gravity "g" using a Simple Pendulum for lengths 60 cm, 80 cm, and 100 cm. Also mention two sources of error.',
      },
      {
        partA: 'Verify Ohm’s Law using a voltmeter, ammeter, rheostat, and resistor. Draw circuit diagram and plot a V–I graph.',
        partB: 'Viva Voce: Define least count, zero error, mean position, and specific resistance.',
      },
    ],
  },
  chemistry: {
    mcqs: [
      { question: 'Number of moles in 18 grams of pure water (H₂O) is:', options: ['0.5 mol', '1.0 mol', '2.0 mol', '18 mol'], correctIndex: 1, chapter: 'Ch 1' },
      { question: 'Who discovered the neutron in 1932?', options: ['J.J. Thomson', 'Rutherford', 'James Chadwick', 'Niels Bohr'], correctIndex: 2, chapter: 'Ch 2' },
      { question: 'Which element has the highest electronegativity on Pauling scale?', options: ['Chlorine', 'Oxygen', 'Nitrogen', 'Fluorine'], correctIndex: 3, chapter: 'Ch 3' },
      { question: 'Covalent bond is formed by:', options: ['Complete transfer of electrons', 'Mutual sharing of electrons', 'Loss of protons', 'Electrostatic attraction of ions'], correctIndex: 1, chapter: 'Ch 4' },
      { question: 'Standard atmospheric pressure at sea level equals:', options: ['760 mmHg', '100 mmHg', '76 mmHg', '1013 mmHg'], correctIndex: 0, chapter: 'Ch 5' },
      { question: 'pH value of a neutral aqueous solution at 25°C is:', options: ['0', '5', '7', '14'], correctIndex: 2, chapter: 'Acids & Bases' },
      { question: 'General formula of alkanes is:', options: ['CnH2n', 'CnH2n+2', 'CnH2n-2', 'CnHn'], correctIndex: 1, chapter: 'Hydrocarbons' },
      { question: 'Which gas causes depletion of the ozone layer?', options: ['Nitrogen', 'Argon', 'CFCs (Chlorofluorocarbons)', 'Helium'], correctIndex: 2, chapter: 'Atmosphere' },
      { question: 'Process of extracting metals from their ores economically is called:', options: ['Metallurgy', 'Sublimation', 'Distillation', 'Titration'], correctIndex: 0, chapter: 'Chemical Industries' },
      { question: 'A catalyst increases rate of reaction by:', options: ['Increasing enthalpy', 'Lowering activation energy', 'Increasing pressure', 'Changing equilibrium constant'], correctIndex: 1, chapter: 'Equilibrium' },
      { question: 'Molarity is defined as number of moles of solute dissolved in:', options: ['1 kg solvent', '1 dm³ of solution', '100 cm³ water', '1 mole solvent'], correctIndex: 1, chapter: 'Solutions' },
      { question: 'Functional group of carboxylic acids is:', options: ['-OH', '-CHO', '-COOH', '-CO-'], correctIndex: 2, chapter: 'Organic Chemistry' },
    ],
    shortQuestions: [
      { text: 'Define empirical formula and molecular formula with one example.', answerHint: 'Empirical shows simplest ratio (CH); molecular shows actual atoms (C6H6).' },
      { text: 'Write three defects of Rutherford’s atomic model.', answerHint: 'Could not explain stability of atom or line spectrum.' },
      { text: 'Define ionization energy and explain its trend across a period.', answerHint: 'Energy needed to remove valence electron; increases left to right.' },
      { text: 'Why do ionic compounds have high melting and boiling points?', answerHint: 'Strong electrostatic forces in crystal lattice require high thermal energy.' },
      { text: 'State Boyle’s Law and write its mathematical form.', answerHint: 'At constant T, P is inversely proportional to V (PV = k).' },
      { text: 'Differentiate between saturated and unsaturated solutions.', answerHint: 'Cannot dissolve more solute at given T vs can dissolve more solute.' },
      { text: 'Define oxidation and reduction in terms of electron transfer.', answerHint: 'Oxidation is loss of electrons; reduction is gain of electrons.' },
      { text: 'State Law of Mass Action and write Kc expression for N₂ + 3H₂ ⇌ 2NH₃.', answerHint: 'Rate proportional to active masses; Kc = [NH3]^2 / ([N2][H2]^3).' },
      { text: 'Write two physical properties and two uses of Ethyne (Acetylene).', answerHint: 'Colorless gas, garlic odor; oxy-acetylene welding and ripening fruits.' },
      { text: 'What is meant by temporary and permanent hardness of water?', answerHint: 'Temporary due to Ca/Mg bicarbonates; permanent due to chlorides/sulfates.' },
      { text: 'Define functional group and write formulas of Alcohol and Aldehyde groups.', answerHint: '-OH (hydroxyl) and -CHO (formyl).' },
      { text: 'Explain why greenhouse gases cause global warming.', answerHint: 'Trap outgoing infrared radiation from Earth surface.' },
      { text: 'What are electrolytes? Differentiate between strong and weak electrolytes.', answerHint: 'Ionize completely (NaCl/HCl) vs partially (CH3COOH).' },
      { text: 'Write any two raw materials used in Solvay’s process for sodium carbonate.', answerHint: 'Brine (NaCl), Limestone (CaCO3), Ammonia (NH3).' },
      { text: 'Define homologous series and give two characteristics.', answerHint: 'Same functional group, differ by -CH2- unit (14 amu).' },
    ],
    longQuestions: [
      {
        partA: 'Describe Bohr’s Atomic Theory postulates and explain how Bohr accounted for the stability of the hydrogen atom.',
        partB: 'Calculate the number of moles and molecules present in 110 grams of Carbon Dioxide (CO₂).',
      },
      {
        partA: 'Define Hydrogen Bonding. Explain with diagrams how hydrogen bonding affects the physical properties of water and ice.',
        partB: 'Write down four differences between covalent compounds and ionic compounds.',
      },
      {
        partA: 'Explain the manufacture of Ammonia by Haber’s Process with balanced equation and optimum conditions.',
        partB: 'Explain Lowry-Bronsted concept of Acids and Bases with conjugate acid-base pairs.',
      },
    ],
    practicalPrompts: [
      {
        partA: 'Standardize the given Hydrochloric Acid (HCl) solution using standard 0.1M Na₂CO₃ solution by titration. Write equation, indicator, end-point color change, and concordant readings table.',
        partB: 'Identify the acidic and basic radicals present in the given salt using dry and wet tests.',
      },
      {
        partA: 'Determine the melting point of Naphthalene / boiling point of Ethanol cleanly using capillary tube method.',
        partB: 'Viva Voce: Define molarity, normality, indicator, and primary standard.',
      },
    ],
  },
  biology: {
    mcqs: [
      { question: 'The structural and functional unit of the nervous system is:', options: ['Nephron', 'Neuron', 'Alveolus', 'Sarcomere'], correctIndex: 1, chapter: 'Coordination' },
      { question: 'Site of light-dependent reactions of photosynthesis in chloroplast is:', options: ['Stroma', 'Thylakoid membranes', 'Outer envelope', 'Cristae'], correctIndex: 1, chapter: 'Bioenergetics' },
      { question: 'Which blood cells lack a nucleus in mature mammals?', options: ['Leukocytes', 'Thrombocytes', 'Erythrocytes (RBCs)', 'Lymphocytes'], correctIndex: 2, chapter: 'Transport' },
      { question: 'The scientific name of frog is:', options: ['Homo sapiens', 'Rana tigrina', 'Brassica campestris', 'Allium cepa'], correctIndex: 1, chapter: 'Biodiversity' },
      { question: 'Enzyme pepsin works best in the stomach at pH around:', options: ['2.0', '7.0', '8.5', '10.0'], correctIndex: 0, chapter: 'Enzymes' },
      { question: 'During mitosis, chromosomes align at the equator of cell in:', options: ['Prophase', 'Metaphase', 'Anaphase', 'Telophase'], correctIndex: 1, chapter: 'Cell Cycle' },
      { question: 'Total number of chromosomes in a normal human body cell is:', options: ['23', '44', '46', '48'], correctIndex: 2, chapter: 'Inheritance' },
      { question: 'Which gland is known as the "Master Gland" of endocrine system?', options: ['Thyroid', 'Adrenal', 'Pituitary', 'Pancreas'], correctIndex: 2, chapter: 'Endocrinology' },
      { question: 'Nitrogen-fixing bacteria commonly live in root nodules of:', options: ['Wheat', 'Leguminous plants', 'Maize', 'Rice'], correctIndex: 1, chapter: 'Ecology' },
      { question: 'Mendel’s Law of Segregation applies to:', options: ['Linked genes', 'Monohybrid cross', 'Polyploidy', 'Mutation'], correctIndex: 1, chapter: 'Genetics' },
      { question: 'Which vitamin deficiency causes Scurvy?', options: ['Vitamin A', 'Vitamin B12', 'Vitamin C', 'Vitamin D'], correctIndex: 2, chapter: 'Nutrition' },
      { question: 'The process of ultrafiltration in kidney takes place inside:', options: ['Loop of Henle', 'Bowman’s Capsule / Glomerulus', 'Collecting Duct', 'Ureter'], correctIndex: 1, chapter: 'Homeostasis' },
    ],
    shortQuestions: [
      { text: 'Differentiate between prokaryotic and eukaryotic cells with two differences.', answerHint: 'Prokaryotes lack true nucleus and membrane-bound organelles.' },
      { text: 'What is binomial nomenclature? Who introduced this system?', answerHint: 'Two-part Latin naming (Genus + species) introduced by Carolus Linnaeus.' },
      { text: 'Define lock-and-key model of enzyme action.', answerHint: 'Specific substrate fits precisely into enzyme active site.' },
      { text: 'Write two differences between aerobic and anaerobic respiration.', answerHint: 'Uses O2, produces 36–38 ATP vs no O2, produces 2 ATP.' },
      { text: 'Why is transpiration called a necessary evil for plants?', answerHint: 'Causes water loss/wilting, yet drives ascent of sap and cooling.' },
      { text: 'Draw a neat labeled diagram of a Nephron or list its two main parts.', answerHint: 'Renal corpuscle (glomerulus + Bowman capsule) and renal tubule.' },
      { text: 'Differentiate between sensory, motor, and interneurons.', answerHint: 'Carry impulses to CNS, from CNS to effectors, and connect within CNS.' },
      { text: 'Define genotype and phenotype with one example from pea plant.', answerHint: 'Genetic makeup (TT/Tt) vs observable trait (Tall).' },
      { text: 'What is meant by symbiosis? Differentiate mutualism and parasitism.', answerHint: 'Both benefit vs one benefits at host’s expense.' },
      { text: 'Write two medical uses of Genetic Engineering (Recombinant DNA).', answerHint: 'Human insulin production, human growth hormone, vaccines.' },
      { text: 'Define homeostasis and name two homeostatic organs in humans.', answerHint: 'Maintenance of internal equilibrium; skin, lungs, kidneys.' },
      { text: 'What is the role of platelets and fibrinogen in blood clotting?', answerHint: 'Platelets trigger cascade converting soluble fibrinogen into fibrin clot.' },
      { text: 'Differentiate between cartilage and bone.', answerHint: 'Flexible matrix with chondrocytes vs rigid calcified matrix with osteocytes.' },
      { text: 'State any two causes and preventive steps for Dengue fever.', answerHint: 'Aedes aegypti mosquito; eliminate standing water, use nets/repellents.' },
      { text: 'Explain the significance of meiosis in sexual reproduction.', answerHint: 'Halves chromosome number and creates genetic variation via crossing over.' },
    ],
    longQuestions: [
      {
        partA: 'Explain the structure and functions of Mitochondria and Chloroplast with neat labeled diagrams.',
        partB: 'Write a detailed note on any four branches of Biology and their careers.',
      },
      {
        partA: 'Describe the human heart chambers, valves, and double circulation pathway.',
        partB: 'Explain the mechanism of breathing (inhalation and exhalation) in humans.',
      },
      {
        partA: 'State and explain Mendel’s Law of Independent Assortment with a dihybrid cross checkerboard.',
        partB: 'Describe the structure of DNA (Watson & Crick model) with base-pairing rules.',
      },
    ],
    practicalPrompts: [
      {
        partA: 'Prepare a temporary stained mount of onion epidermal peel / cheek cells and draw labeled diagram as observed under compound microscope.',
        partB: 'Perform biochemical food tests for Starch (Iodine test) and Reducing Sugars (Benedict’s test). Record color observations.',
      },
      {
        partA: 'Identify the given museum specimens (Amoeba, Paramecium, Frog skeleton / Dicot stem T.S.) and write two salient features of each.',
        partB: 'Viva Voce: Magnification of microscope, role of safranin/iodine, guard cells function.',
      },
    ],
  },
  mathematics: {
    mcqs: [
      { question: 'If A = [1  2; 3  4], then determinant |A| is equal to:', options: ['10', '-2', '2', '-10'], correctIndex: 1, chapter: 'Matrices' },
      { question: 'Value of i² (iota square) in complex numbers is:', options: ['1', '-1', '0', '√-1'], correctIndex: 1, chapter: 'Complex Numbers' },
      { question: 'If log₁₀(x) = 2, then the value of x is:', options: ['20', '100', '1000', '2'], correctIndex: 1, chapter: 'Logarithms' },
      { question: 'The discriminant of quadratic equation ax² + bx + c = 0 is:', options: ['b² - 4ac', 'b² + 4ac', '4ac - b²', '√(b² - 4ac)'], correctIndex: 0, chapter: 'Quadratic Equations' },
      { question: 'Value of sin²θ + cos²θ is always equal to:', options: ['0', '2', '1', '-1'], correctIndex: 2, chapter: 'Trigonometry' },
      { question: 'Distance between points A(0, 0) and B(3, 4) in Cartesian plane is:', options: ['7', '5', '1', '25'], correctIndex: 1, chapter: 'Coordinate Geometry' },
      { question: 'If two matrices A and B have orders 2×3 and 3×4, order of AB is:', options: ['2×4', '3×3', '4×2', 'Not possible'], correctIndex: 0, chapter: 'Matrices' },
      { question: 'Derivative d/dx (x⁵) with respect to x is:', options: ['x⁴', '5x⁴', '5x⁵', 'x⁶/6'], correctIndex: 1, chapter: 'Calculus' },
      { question: 'Arithmetic mean of observations 10, 20, 30, 40, 50 is:', options: ['25', '30', '35', '150'], correctIndex: 1, chapter: 'Statistics' },
      { question: 'Sum of all interior angles of a triangle is:', options: ['90°', '180°', '270°', '360°'], correctIndex: 1, chapter: 'Geometry' },
      { question: 'Integral ∫ cos(x) dx equals:', options: ['-sin(x) + c', 'sin(x) + c', 'sec²(x) + c', 'tan(x) + c'], correctIndex: 1, chapter: 'Integration' },
      { question: 'A circle has radius 7 cm. Its circumference (π = 22/7) is:', options: ['22 cm', '44 cm', '154 cm', '88 cm'], correctIndex: 1, chapter: 'Mensuration' },
    ],
    shortQuestions: [
      { text: 'Solve the matrix equation using Cramer’s rule or inverse method: 2x + y = 5, x - y = 1.', answerHint: 'x = 2, y = 1.' },
      { text: 'Simplify (2 + 3i)(4 - i) and express in standard form a + bi.', answerHint: '11 + 10i.' },
      { text: 'Evaluate using laws of logarithms: log 25 + log 4.', answerHint: 'log(100) = 2.' },
      { text: 'Factorize completely: x² - 7x + 12.', answerHint: '(x - 3)(x - 4).' },
      { text: 'Find the nature of roots of x² - 6x + 9 = 0 using discriminant.', answerHint: 'Discriminant = 0 -> Roots are real, rational, and equal.' },
      { text: 'Solve the equation: x² - 5x + 6 = 0 by quadratic formula.', answerHint: 'x = 2, 3.' },
      { text: 'If y varies directly as x² and y = 12 when x = 2, find y when x = 5.', answerHint: 'k = 3; y = 75.' },
      { text: 'Resolve into partial fractions: 1 / (x² - 1).', answerHint: '1/[2(x-1)] - 1/[2(x+1)].' },
      { text: 'Prove the trigonometric identity: (1 - cos²θ)(1 + cot²θ) = 1.', answerHint: 'sin²θ · csc²θ = 1.' },
      { text: 'Find the midpoint and distance between P(2, -3) and Q(6, 5).', answerHint: 'Midpoint (4, 1); Distance √80 = 4√5.' },
      { text: 'Find the arithmetic mean and median of: 4, 8, 6, 10, 12.', answerHint: 'Mean = 8, Median = 8.' },
      { text: 'Define collinear points and write the distance condition for collinearity.', answerHint: '|AB| + |BC| = |AC|.' },
      { text: 'Find dy/dx if y = 3x⁴ - 5x² + 7.', answerHint: '12x³ - 10x.' },
      { text: 'Evaluate the definite integral ∫₀² (3x² + 1) dx.', answerHint: '[x³ + x]₀² = 10.' },
      { text: 'Find the 10th term of the arithmetic sequence 3, 7, 11, 15, ...', answerHint: 'a10 = 3 + 9(4) = 39.' },
    ],
    longQuestions: [
      {
        partA: 'Solve the system of linear equations using Matrix Inversion Method: 3x - 2y = 4 and -6x + 4y = 7 (or verify consistency: 2x + 3y = 8, 5x - y = 3).',
        partB: 'Using logarithm tables/properties, evaluate: (78.42 × √0.456) / 3.18.',
      },
      {
        partA: 'Prove Theorem: Any point on the right bisector of a line segment is equidistant from its end points.',
        partB: 'Prove that the perpendicular from the centre of a circle to a chord bisects it.',
      },
      {
        partA: 'Verify that sin(α + β) = sin α cos β + cos α sin β for α = 45°, β = 30°.',
        partB: 'From the top of a 60 m high cliff, the angle of depression of a boat is 30°. Find the distance of the boat from the base of the cliff.',
      },
    ],
    practicalPrompts: [
      {
        partA: 'Construct a triangle ABC where AB = 5.5 cm, BC = 6 cm, and angle B = 60°, then draw its circumcircle cleanly showing arcs.',
        partB: 'Draw two tangents to a circle of radius 3.5 cm from an external point at distance 7 cm from the centre.',
      },
    ],
  },
  'computer science': {
    mcqs: [
      { question: 'Which symbol represents a Decision / Condition in a flowchart?', options: ['Rectangle', 'Oval', 'Diamond', 'Parallelogram'], correctIndex: 2, chapter: 'Problem Solving' },
      { question: 'Binary equivalent of decimal number 13 is:', options: ['1011', '1101', '1110', '1001'], correctIndex: 1, chapter: 'Binary System' },
      { question: 'HTML stands for:', options: ['Hyper Text Markup Language', 'High Text Machine Language', 'Hyper Tool Multi Language', 'Hyperlink Text Management'], correctIndex: 0, chapter: 'Web Designing' },
      { question: 'In C language, every statement must end with a:', options: ['Colon (:)', 'Comma (,)', 'Semicolon (;)', 'Period (.)'], correctIndex: 2, chapter: 'C Programming' },
      { question: 'Which format specifier is used for integer variables in printf()?', options: ['%f', '%c', '%d', '%s'], correctIndex: 2, chapter: 'Input/Output' },
      { question: 'Which logic gate outputs HIGH (1) only when ALL inputs are HIGH?', options: ['OR', 'AND', 'NOT', 'XOR'], correctIndex: 1, chapter: 'Boolean Logic' },
      { question: 'A loop that executes at least once before checking condition is:', options: ['for loop', 'while loop', 'do-while loop', 'if-else'], correctIndex: 2, chapter: 'Loops' },
      { question: 'Which network topology connects all nodes to a central hub/switch?', options: ['Bus', 'Ring', 'Star', 'Mesh'], correctIndex: 2, chapter: 'Networking' },
      { question: 'In SQL / Databases, a column that uniquely identifies each row is:', options: ['Foreign Key', 'Primary Key', 'Composite Field', 'Index Tag'], correctIndex: 1, chapter: 'DBMS' },
      { question: 'IPv4 address consists of how many bits?', options: ['16 bits', '32 bits', '64 bits', '128 bits'], correctIndex: 1, chapter: 'Networks' },
      { question: 'Which HTML tag creates a hyperlink?', options: ['<link>', '<a>', '<href>', '<url>'], correctIndex: 1, chapter: 'HTML' },
      { question: 'Array index in C language starts from:', options: ['1', '0', '-1', 'Depends on OS'], correctIndex: 1, chapter: 'Arrays' },
    ],
    shortQuestions: [
      { text: 'Define algorithm and write two qualities of a good algorithm.', answerHint: 'Step-by-step finite procedure; clear, finite, efficient.' },
      { text: 'Convert decimal 45 into binary and hexadecimal.', answerHint: 'Binary: 101101₂; Hex: 2D₁₆.' },
      { text: 'Draw the truth table of NAND gate and write its Boolean expression.', answerHint: 'Y = (A·B)′; outputs 0 only when both inputs are 1.' },
      { text: 'What is the difference between HTTP and HTTPS protocols?', answerHint: 'HTTPS encrypts data using SSL/TLS certificates for security.' },
      { text: 'Define variable and write two rules for naming identifiers in C.', answerHint: 'Named memory location; start with letter/underscore, no spaces/keywords.' },
      { text: 'Differentiate between = (assignment) and == (equality) operators in C.', answerHint: '= assigns value; == compares two values.' },
      { text: 'Trace the output of: int a = 5; printf("%d %d", a++, ++a); or simple loop 1 to 5.', answerHint: 'Explains post-increment vs pre-increment / loop sequence.' },
      { text: 'What is the use of break statement inside a switch or loop?', answerHint: 'Immediately exits the current switch or loop block.' },
      { text: 'Define function prototype and function call with a small syntax example.', answerHint: 'int add(int, int); vs sum = add(3, 4);' },
      { text: 'Differentiate between ordered list (<ol>) and unordered list (<ul>) in HTML.', answerHint: 'Numbered/lettered items vs bulleted items.' },
      { text: 'What is Entity-Relationship (ER) diagram? Define Entity and Attribute.', answerHint: 'Visual database model; object of interest and its properties.' },
      { text: 'Define cybercrime and give two ways to protect student passwords.', answerHint: 'Strong unique passwords, 2FA, avoiding phishing links.' },
    ],
    longQuestions: [
      {
        partA: 'What is a Flowchart? Explain five standard flowchart symbols with their shapes and uses, and draw a flowchart to find the largest of three numbers.',
        partB: '',
      },
      {
        partA: 'Explain for, while, and do-while loops in C language with syntax. Write a C program to print the multiplication table of a number entered by the user.',
        partB: '',
      },
      {
        partA: 'Explain Primary Key, Candidate Key, and Foreign Key in Relational Databases with an example Student & Course table.',
        partB: '',
      },
    ],
    practicalPrompts: [
      {
        partA: 'Write a C program to input 5 subject marks of a student, calculate total and percentage, and display Pass/Fail status. Write source code and sample output.',
        partB: 'Create a simple HTML webpage displaying your School Time Table using <table>, <tr>, <th>, and <td> tags.',
      },
    ],
  },
  english: {
    mcqs: [
      { question: 'Choose the correct form of verb: She _____ to school daily.', options: ['go', 'goes', 'going', 'gone'], correctIndex: 1, chapter: 'Grammar' },
      { question: 'The synonym of the word "Determination" is:', options: ['Weakness', 'Fear', 'Firmness', 'Doubt'], correctIndex: 2, chapter: 'Vocabulary' },
      { question: 'Choose the correct spelling:', options: ['Enviroment', 'Environment', 'Enviornment', 'Invironment'], correctIndex: 1, chapter: 'Spelling' },
      { question: '"He ran fast." The underlined word "fast" here is an:', options: ['Noun', 'Adjective', 'Adverb', 'Preposition'], correctIndex: 2, chapter: 'Parts of Speech' },
      { question: 'Passive voice of "Ali writes a letter." is:', options: ['A letter was written by Ali.', 'A letter is written by Ali.', 'A letter is being written by Ali.', 'Ali wrote a letter.'], correctIndex: 1, chapter: 'Voice' },
      { question: 'Identify the figure of speech in "The camel is the ship of the desert":', options: ['Simile', 'Metaphor', 'Personification', 'Alliteration'], correctIndex: 1, chapter: 'Poetry' },
      { question: 'She has been teaching in this college _____ 2018.', options: ['for', 'from', 'since', 'by'], correctIndex: 2, chapter: 'Prepositions' },
      { question: 'Antonym of "Generous" is:', options: ['Kind', 'Stingy', 'Noble', 'Brave'], correctIndex: 1, chapter: 'Vocabulary' },
      { question: 'Which sentence is punctuated correctly?', options: ['what a nice day', 'What a nice day!', 'What a nice day?', 'what a nice day.'], correctIndex: 1, chapter: 'Punctuation' },
      { question: 'If he worked hard, he _____ pass the examination.', options: ['will', 'would', 'shall', 'can'], correctIndex: 1, chapter: 'Conditionals' },
      { question: 'The plural of "Criterion" is:', options: ['Criterions', 'Criteria', 'Criterias', 'Criterion'], correctIndex: 1, chapter: 'Grammar' },
      { question: 'A story with a hidden moral or symbolic meaning is called:', options: ['Biography', 'Allegory', 'Sonnet', 'Satire'], correctIndex: 1, chapter: 'Literature' },
    ],
    shortQuestions: [
      { text: 'What qualities made Hazrat Muhammad (PBUH) the greatest role model of justice and tolerance?', answerHint: 'Truthfulness, forgiveness, fair judgment regardless of status.' },
      { text: 'How can youth play a constructive role in building a strong Pakistan?', answerHint: 'Education, discipline, honesty, hard work, civic responsibility.' },
      { text: 'What does the poet describe in "Daffodils" by William Wordsworth?', answerHint: 'Beauty of golden daffodils fluttering beside the lake brings lasting joy.' },
      { text: 'Why is noise pollution harmful to human health?', answerHint: 'Causes hypertension, hearing loss, insomnia, and stress.' },
      { text: 'How do media help people gain awareness in modern society?', answerHint: 'Shares news, education, public health alerts, and civic dialogue.' },
      { text: 'What lesson does the story "Button, Button" / "Try Again" teach us?', answerHint: 'Moral integrity vs greed; perseverance leads to success.' },
      { text: 'Why should students learn time management before board exams?', answerHint: 'Reduces anxiety, ensures balanced revision and complete paper attempt.' },
      { text: 'Explain the importance of female education in national development.', answerHint: 'Empowers families, economy, literacy, and community health.' },
    ],
    longQuestions: [
      {
        partA: 'Translate the following English passage into Urdu (OR paraphrase the given stanza from the textbook with reference to the context): "Patriotism means love for the motherland or devotion to one’s country. A patriot loves his country and is willing to sacrifice when the need arises."',
        partB: 'Write a letter to your father requesting him to send extra funds for purchase of textbooks and board examination fee. (OR Write an application to the Principal for Fee Concession.)',
      },
      {
        partA: 'Write a comprehensive Essay (250–300 words) on any ONE of the following topics: (i) My Aim in Life  (ii) Blessings of Science  (iii) Uses & Abuses of Mobile Phone.',
        partB: 'Change the narration (Direct to Indirect Speech) of any FIVE sentences: 1. He said, "I am unwell." 2. She said to me, "Do you like tea?" 3. The teacher said, "Honesty is the best policy." 4. Ali said, "Hurrah! We won the match." 5. Mother said to her son, "Work hard."',
      },
      {
        partA: 'Translate the following Urdu sentences into English (any FIVE): (1) محنت کامیابی کی کنجی ہے۔ (2) صبح سے بارش ہو رہی ہے۔ (3) ہم کل لاہور جائیں گے۔ (4) سچ ہمیشہ کڑوا ہوتا ہے۔ (5) طلبہ امتحان کی تیاری کر رہے ہیں۔',
        partB: 'Read the comprehension passage carefully and answer the questions given at the end.',
      },
    ],
    practicalPrompts: [
      {
        partA: 'Oral & Reading Assessment: Read a short unseen paragraph with correct pronunciation, stress, and intonation, and summarize its central idea in 5 sentences.',
        partB: 'Dialogue Writing: Write a dialogue between a Student and Librarian regarding borrowing reference books for board exams.',
      },
    ],
  },
  urdu: {
    mcqs: [
      { question: 'قواعد کی رو سے وہ اسم جو کسی خاص شخص، جگہ یا چیز کا نام ہو، کہلاتا ہے:', options: ['اسمِ نکرہ', 'اسمِ معرفہ', 'اسمِ صفت', 'اسمِ ضمیر'], correctIndex: 1, chapter: 'قواعد' },
      { question: 'لفظ "شمع" کا متضاد کیا ہے؟', options: ['چراغ', 'پروانہ', 'ظلمت / تاریکی', 'روشنی'], correctIndex: 2, chapter: 'متضاد الفاظ' },
      { question: 'محاورہ "باغ باغ ہونا" کا درست مفہوم ہے:', options: ['ناراض ہونا', 'بہت خوش ہونا', 'حیران ہونا', 'غمگین ہونا'], correctIndex: 1, chapter: 'محاورات' },
      { question: 'علامہ اقبال کی نظم "شکوہ" کس مجموعہ کلام میں شامل ہے؟', options: ['بالِ جبریل', 'بانگِ درا', 'ضربِ کلیم', 'ارمغانِ حجاز'], correctIndex: 1, chapter: 'ادب' },
      { question: 'ایسی نظم جس کے ہر بند میں چھ مصرعے ہوں، کہلاتی ہے:', options: ['رباعی', 'مخمس', 'مسدس', 'غزل'], correctIndex: 2, chapter: 'اصنافِ سخن' },
      { question: 'سبق "ہجرتِ نبویؐ" کے مصنف کون ہیں؟', options: ['مولانا شبلی نعمانی', 'سرسید احمد خان', 'ڈپٹی نذیر احمد', 'مولانا الطاف حسین حالی'], correctIndex: 0, chapter: 'نثر' },
      { question: 'کسی مشہور تاریخی واقعہ یا روایت کی طرف مختصر اشارہ کہلاتا ہے:', options: ['تشبیہ', 'استعارہ', 'تلمیح', 'کنایہ'], correctIndex: 2, chapter: 'صنائع بدائع' },
      { question: '"شیر کی طرح بہادر" قواعد کی رو سے مثال ہے:', options: ['تشبیہ کی', 'استعارہ کی', 'مبالغہ کی', 'مجازِ مرسل کی'], correctIndex: 0, chapter: 'علمِ بیان' },
      { question: 'اردو غزل کا پہلا شعر جس کے دونوں مصرعے ہم قافیہ و ہم ردیف ہوں:', options: ['مقطع', 'مطلع', 'ردیف', 'بیت'], correctIndex: 1, chapter: 'عروض' },
      { question: 'لفظ "آسمان" کی جمع یا مترادف درست انتخاب کریں (مترادف):', options: ['زمین', 'فلک / گگن', 'سمندر', 'صحرا'], correctIndex: 1, chapter: 'مترادفات' },
    ],
    shortQuestions: [
      { text: 'ہجرتِ نبویؐ کے وقت کفار نے آپؐ کے گھر کا محاصرہ کیوں کیا اور حضرت علیؓ کا کیا کردار تھا؟', answerHint: 'آپؐ نے امانتیں لوٹانے کے لیے حضرت علیؓ کو بستر پر چھوڑا۔' },
      { text: 'مرزا غالب کی طبیعت میں کون سی دو نمایاں خوبیاں پائی جاتی تھیں؟', answerHint: 'مروت، خوش طبعی اور دوست نوازی۔' },
      { text: 'سرسید احمد خان کے نزدیک کاہلی سے کیا مراد ہے؟', answerHint: 'دلی قوا کو بے کار چھوڑ دینا اصل کاہلی ہے۔' },
      { text: 'نظم "حمد" میں شاعر نے اللہ تعالیٰ کی کن کن نعمتوں کا ذکر کیا ہے؟', answerHint: 'کائنات کی تخلیق، موسم، رزق اور رحمتیں۔' },
      { text: 'تشبیہ اور استعارہ میں بنیادی فرق مثال کے ساتھ بیان کریں۔', answerHint: 'تشبیہ میں حرفِ تشبیہ (کی طرح) موجود ہوتا ہے، استعارہ میں ادھار لیا جاتا ہے۔' },
      { text: 'شہری زندگی اور دیہاتی زندگی میں دو فرق تحریر کریں۔', answerHint: 'ماحول، سادگی، سہولیات اور فضائی آلودگی۔' },
      { text: 'مطلع اور مقطع کی تعریف کریں۔', answerHint: 'غزل کا پہلا ہم قافیہ شعر مطلع اور تخلص والا آخری شعر مقطع کہلاتا ہے۔' },
      { text: 'محاورات کو جملوں میں استعمال کریں: (۱) چار چاند لگانا (۲) آسمان سر پر اٹھانا۔', answerHint: 'رونق بڑھانا؛ بہت شور مچانا۔' },
    ],
    longQuestions: [
      {
        partA: 'نظم اور غزل کے اشعار کی تشریح بمعہ حوالہ شاعر و نظم تحریر کریں۔',
        partB: 'درج ذیل نثری اقتباس کی تشریح سیاق و سباق کے حوالے سے کریں اور خط کشیدہ الفاظ کے معانی لکھیں۔',
      },
      {
        partA: 'کسی ایک سبق کا خلاصہ اپنے الفاظ میں تحریر کریں اور مصنف کا نام لکھیں۔',
        partB: 'پرنسپل صاحب کے نام فیس معافی کی درخواست یا اپنے دوست کو امتحان میں کامیابی پر مبارکباد کا خط لکھیں۔',
      },
      {
        partA: 'درج ذیل عنوانات میں سے کسی ایک پر مفصل مضمون تحریر کریں: (۱) محنت کی عظمت  (۲) علم کے فائدے  (۳) وطن سے محبت۔',
        partB: '',
      },
    ],
    practicalPrompts: [
      {
        partA: 'تحریری و تقریری جائزہ: اردو املا، خوشخطی اور درست تلفظ کے ساتھ عبارت خوانی۔',
        partB: '',
      },
    ],
  },
  islamiat: {
    mcqs: [
      { question: 'قرآن مجید کی سب سے طویل سورت کون سی ہے؟', options: ['سورۃ آلِ عمران', 'سورۃ البقرہ', 'سورۃ النساء', 'سورۃ المائدہ'], correctIndex: 1, chapter: 'قرآن مجید' },
      { question: 'نزولِ وحی کا سلسلہ کتنے عرصے میں مکمل ہوا؟', options: ['10 سال', '15 سال', '23 سال', '25 سال'], correctIndex: 2, chapter: 'وحی' },
      { question: 'اسلام کا سب سے پہلا رکن کون سا ہے؟', options: ['نماز', 'زکوٰۃ', 'توحید و رسالت (کلمہ طیبہ)', 'روزہ'], correctIndex: 2, chapter: 'عقائد' },
      { question: 'غزوہ بدر کس ہجری سال میں پیش آیا؟', options: ['1 ہجری', '2 ہجری', '3 ہجری', '5 ہجری'], correctIndex: 1, chapter: 'سیرتِ طیبہؐ' },
      { question: 'زکوٰۃ کا نصاب چاندی کے کتنے تولے ہے؟', options: ['ساڑھے سات تولے', 'ساڑھے باون تولے', 'پچاس تولے', 'ستّر تولے'], correctIndex: 1, chapter: 'عبادات' },
      { question: 'حدیثِ نبویؐ کے مطابق بہترین مسلمان وہ ہے جس کے ___ سے دوسرے مسلمان محفوظ رہیں:', options: ['مال و دولت', 'ہاتھ اور زبان', 'طاقت', 'گھر'], correctIndex: 1, chapter: 'حدیث' },
      { question: 'صلح حدیبیہ کس سن ہجری میں ہوئی؟', options: ['4 ہجری', '5 ہجری', '6 ہجری', '8 ہجری'], correctIndex: 2, chapter: 'سیرت' },
      { question: 'قرآن مجید میں کل کتنی سورتیں ہیں؟', options: ['110', '114', '120', '30'], correctIndex: 1, chapter: 'قرآن' },
      { question: 'حجتہ الوداع کے موقع پر آپؐ نے کس چیز کو باطل قرار دیا؟', options: ['تجارت', 'جاہلیت کے تمام خون اور سود', 'سفر', 'زراعت'], correctIndex: 1, chapter: 'خطبہ حجتہ الوداع' },
      { question: 'والدین کے ساتھ حسنِ سلوک کے بعد سب سے زیادہ حق کس کا بیان ہوا؟', options: ['رشتہ دار اور پڑوسی', 'حاکم', 'اجنبی', 'کھیل کے ساتھی'], correctIndex: 0, chapter: 'اخلاقیات' },
    ],
    shortQuestions: [
      { text: 'عقیدہ توحید کے انسانی زندگی پر دو اثرات تحریر کریں۔', answerHint: 'عزتِ نفس، بے خوفی، اور اللہ پر بھروسہ۔' },
      { text: 'ختمِ نبوتؐ کا مفہوم بیان کریں اور ایک قرآنی دلیل لکھیں۔', answerHint: 'حضرت محمدؐ آخری نبی ہیں، آپؐ کے بعد کوئی نبی نہیں آئے گا۔' },
      { text: 'قرآن مجید کی حفاظت کا ذمہ کس نے لیا ہے؟', answerHint: 'اللہ تعالیٰ نے خود قرآن مجید کی حفاظت کی ذمہ داری لی ہے۔' },
      { text: 'صلح حدیبیہ کو "فتح مبین" کیوں کہا گیا؟', answerHint: 'امن قائم ہوا اور اسلام تیزی سے پھیلا۔' },
      { text: 'نماز کی پابندی کے دو معاشرتی فوائد بیان کریں۔', answerHint: 'وقت کی پابندی، مساوات اور اتحاد۔' },
      { text: 'کسبِ حلال کی اہمیت پر دو نکات لکھیں۔', answerHint: 'دعاؤں کی قبولیت اور برکت۔' },
      { text: 'پڑوسیوں کے دو حقوق تحریر کریں۔', answerHint: 'خوشی غمی میں شرکت اور تکلیف نہ دینا۔' },
      { text: 'امانت و دیانت سے کیا مراد ہے؟', answerHint: 'حق دار کو اس کا حق پورا پورا ادا کرنا۔' },
    ],
    longQuestions: [
      {
        partA: 'عقیدہ رسالتؐ کی ضرورت و اہمیت اور ختمِ نبوتؐ پر تفصیلی نوٹ تحریر کریں۔',
        partB: '',
      },
      {
        partA: 'خطبہ حجتہ الوداع کے اہم انسانی حقوق اور معاشرتی اصول تفصیل سے بیان کریں۔',
        partB: '',
      },
      {
        partA: 'دی گئی قرآنی آیات / احادیثِ مبارکہ کا با محاورہ اردو ترجمہ اور تشریح تحریر کریں۔',
        partB: '',
      },
    ],
    practicalPrompts: [
      {
        partA: 'ناظرہ و حفظ: سورۃ الفاتحہ، آیۃ الکرسی اور آخری دس سورتوں کی درست تجوید کے ساتھ تلاوت۔',
        partB: '',
      },
    ],
  },
  'pakistan studies': {
    mcqs: [
      { question: 'The Lahore Resolution (Pakistan Resolution) was passed on:', options: ['14 August 1947', '23 March 1940', '3 June 1947', '11 September 1948'], correctIndex: 1, chapter: 'Pakistan Movement' },
      { question: 'The Objectives Resolution was passed by the Constituent Assembly in:', options: ['1947', '1948', '1949', '1956'], correctIndex: 2, chapter: 'Constitutional History' },
      { question: 'Who gave the Presidential Address at Allahabad in 1930?', options: ['Quaid-e-Azam', 'Allama Muhammad Iqbal', 'Liaquat Ali Khan', 'Sir Syed Ahmad Khan'], correctIndex: 1, chapter: 'Ideology of Pakistan' },
      { question: 'Which is the highest mountain peak in Pakistan?', options: ['Nanga Parbat', 'K-2 (Godwin Austen)', 'Tirich Mir', 'Rakaposhi'], correctIndex: 1, chapter: 'Geography' },
      { question: 'Indus Waters Treaty between Pakistan and India was signed in:', options: ['1958', '1960', '1965', '1973'], correctIndex: 1, chapter: 'Foreign Relations' },
      { question: 'Constitution of 1973 in Pakistan came into force on:', options: ['23 March 1973', '14 August 1973', '12 October 1973', '10 April 1973'], correctIndex: 1, chapter: 'Constitution' },
      { question: 'Total area of Pakistan is approximately:', options: ['696,096 sq km', '796,096 sq km', '896,096 sq km', '596,096 sq km'], correctIndex: 1, chapter: 'Land of Pakistan' },
      { question: 'Which country lies to the North-East of Pakistan?', options: ['Iran', 'Afghanistan', 'China', 'India'], correctIndex: 2, chapter: 'Neighbours' },
      { question: 'State Bank of Pakistan was inaugurated by Quaid-e-Azam on:', options: ['1 July 1948', '14 August 1947', '15 August 1948', '11 September 1948'], correctIndex: 0, chapter: 'Early Challenges' },
      { question: 'CPEC (China-Pakistan Economic Corridor) connects Kashgar to:', options: ['Karachi Port', 'Port Qasim', 'Gwadar Port', 'Pasni'], correctIndex: 2, chapter: 'Economic Development' },
    ],
    shortQuestions: [
      { text: 'Define Ideology of Pakistan in the light of Quaid-e-Azam’s statements.', answerHint: 'Establishing an Islamic democratic welfare state based on equality and social justice.' },
      { text: 'Write two main points of the Two-Nation Theory.', answerHint: 'Muslims and Hindus are two distinct nations in religion, culture, history, and social order.' },
      { text: 'State two early problems faced by Pakistan immediately after independence in 1947.', answerHint: 'Rehabilitation of refugees, Kashmir issue, division of assets, administrative shortage.' },
      { text: 'Write the names of four major rivers of Punjab.', answerHint: 'Indus, Jhelum, Chenab, Ravi, Sutlej.' },
      { text: 'What is the importance of the 1973 Constitution of Pakistan?', answerHint: 'Federal parliamentary system, Islamic provisions, fundamental human rights.' },
      { text: 'Write two major exports and two major imports of Pakistan.', answerHint: 'Exports: textiles, rice, leather, sports goods. Imports: petroleum, machinery, edible oil.' },
      { text: 'What are the main objectives of Pakistan’s foreign policy?', answerHint: 'Territorial sovereignty, peaceful coexistence, Kashmir support, Islamic solidarity.' },
      { text: 'Mention two ways to overcome energy crisis in Pakistan.', answerHint: 'Hydel dams (Diamer-Bhasha), solar/wind renewable parks, transmission upgrade.' },
    ],
    longQuestions: [
      {
        partA: 'Explain the Ideology of Pakistan in the light of the sayings of Allama Iqbal and Quaid-e-Azam Muhammad Ali Jinnah.',
        partB: '',
      },
      {
        partA: 'Describe the salient features of the 1973 Constitution of the Islamic Republic of Pakistan.',
        partB: '',
      },
      {
        partA: 'Discuss the geographical location of Pakistan and explain its strategic and economic importance in South Asia.',
        partB: '',
      },
    ],
    practicalPrompts: [
      {
        partA: 'Draw an outline map of Pakistan and mark all four provinces, Azad Jammu & Kashmir, Gilgit-Baltistan, Islamabad, and Gwadar Port.',
        partB: '',
      },
    ],
  },
};

function findBankSubjectKey(subject: string): string {
  const s = subject.toLowerCase();
  if (s.includes('phys')) return 'physics';
  if (s.includes('chem')) return 'chemistry';
  if (s.includes('bio') || s.includes('science')) return 'biology';
  if (s.includes('math') || s.includes('stat') || s.includes('account')) return 'mathematics';
  if (s.includes('comp')) return 'computer science';
  if (s.includes('eng')) return 'english';
  if (s.includes('urdu') || s.includes('punjabi')) return 'urdu';
  if (s.includes('islam') || s.includes('tarjuma')) return 'islamiat';
  if (s.includes('pak') || s.includes('civic') || s.includes('educat') || s.includes('econ') || s.includes('sociol') || s.includes('comm')) {
    return 'pakistan studies';
  }
  return 'physics';
}

export function buildPresetBoardPaper(params: {
  boardName: PunjabBoardName;
  instituteName: string;
  classLevel: BoardClassLevel;
  subject: string;
  paperType: QuestionPaperType;
  medium: PaperMedium;
  syllabusScope: string;
  groupShift: 'Group-I (Morning)' | 'Group-II (Evening)' | 'Test Series';
}): GeneratedPaperData {
  const scheme = getSubjectScheme(params.classLevel, params.subject);
  const bankKey = findBankSubjectKey(params.subject);
  const bank = QUESTION_BANK[bankKey] || QUESTION_BANK.physics;

  const isUrduScript =
    params.medium === 'Urdu Medium (RTL)' ||
    params.subject.toLowerCase().includes('urdu') ||
    params.subject.toLowerCase().includes('islamiat') ||
    params.subject.toLowerCase().includes('tarjuma');

  const uid = (prefix: string, idx: number) => `${prefix}_${Date.now()}_${idx}`;

  const mcqCountTarget =
    params.paperType === 'objective-mcq'
      ? Math.min(bank.mcqs.length, 20)
      : params.paperType === 'chapter-test'
      ? Math.min(bank.mcqs.length, 8)
      : params.paperType === 'short-questions' ||
        params.paperType === 'long-essay' ||
        params.paperType === 'practical-viva'
      ? 0
      : Math.min(bank.mcqs.length, scheme.objectiveMarks);

  const mcqs: McqItem[] = Array.from({ length: mcqCountTarget }, (_, i) => {
    const src = bank.mcqs[i % bank.mcqs.length];
    return {
      id: uid('mcq', i),
      question: src.question,
      options: [...src.options] as [string, string, string, string],
      correctIndex: src.correctIndex,
      chapter: src.chapter || '',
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
    instruction: isUrduScript
      ? `کوئی سے ${attempt} سوالات کے مختصر جوابات تحریر کریں۔`
      : `Write short answers to any ${attempt} questions.`,
    attemptCount: attempt,
    marksPerQuestion: scheme.shortMarksEach,
    questions: Array.from({ length: count }, (_, idx) => {
      const item = bank.shortQuestions[(startIdx + idx) % bank.shortQuestions.length];
      return {
        id: uid(`sq_${qNum}`, idx),
        text: item.text,
        answerHint: item.answerHint,
      };
    }),
  });

  let shortGroups: ShortQuestionGroup[] = [];
  if (
    params.paperType === 'full-board' ||
    params.paperType === 'half-book' ||
    params.paperType === 'full-book-sendup' ||
    params.paperType === 'slo-conceptual'
  ) {
    shortGroups = [
      buildShortGroup('Q.2', 0, Math.min(8, bank.shortQuestions.length), Math.min(5, scheme.shortAttemptCount)),
      buildShortGroup('Q.3', 5, Math.min(8, bank.shortQuestions.length), Math.min(5, scheme.shortAttemptCount)),
      buildShortGroup('Q.4', 10, Math.min(6, bank.shortQuestions.length), Math.min(4, scheme.shortAttemptCount)),
    ];
  } else if (params.paperType === 'short-questions') {
    shortGroups = [
      buildShortGroup('Q.1', 0, 8, 6),
      buildShortGroup('Q.2', 8, 7, 5),
    ];
  } else if (params.paperType === 'chapter-test') {
    shortGroups = [buildShortGroup('Q.2', 0, 6, 4)];
  }

  let longQuestions: LongQuestionItem[] = [];
  if (params.paperType === 'practical-viva') {
    longQuestions = bank.practicalPrompts.map((p, idx) => ({
      id: uid('prac', idx),
      questionNumber: `Practical ${idx + 1}`,
      marks: 15,
      partA: p.partA,
      partAMarks: 10,
      partB: p.partB,
      partBMarks: 5,
    }));
  } else if (
    params.paperType === 'full-board' ||
    params.paperType === 'half-book' ||
    params.paperType === 'full-book-sendup' ||
    params.paperType === 'slo-conceptual' ||
    params.paperType === 'long-essay'
  ) {
    longQuestions = bank.longQuestions.map((lq, idx) => ({
      id: uid('lq', idx),
      questionNumber: `Q.${shortGroups.length + 2 + idx}`,
      marks: scheme.longPartAMarks + scheme.longPartBMarks,
      partA: lq.partA,
      partAMarks: scheme.longPartAMarks,
      partB: lq.partB,
      partBMarks: lq.partB ? scheme.longPartBMarks : 0,
    }));
  } else if (params.paperType === 'chapter-test') {
    const first = bank.longQuestions[0];
    longQuestions = [
      {
        id: uid('lq', 0),
        questionNumber: 'Q.3',
        marks: scheme.longPartAMarks + (first.partB ? scheme.longPartBMarks : 0),
        partA: first.partA,
        partAMarks: scheme.longPartAMarks,
        partB: first.partB,
        partBMarks: first.partB ? scheme.longPartBMarks : 0,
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

  return {
    boardName: params.boardName,
    instituteName: params.instituteName || 'Educare Help Desk Model Test Academy',
    classLevel: params.classLevel,
    subject: params.subject,
    paperType: params.paperType,
    medium: isUrduScript && params.medium !== 'English Medium' ? 'Urdu Medium (RTL)' : params.medium,
    examTitle: `${typeLabel} Examination`,
    syllabusScope: params.syllabusScope || 'Full Prescribed Punjab Curriculum (PBCC / PCTB)',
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
    shortNoteInstruction: isUrduScript
      ? 'حصہ اول (مختصر سوالات): ہر سوال کے سامنے دی گئی ہدایات کے مطابق مختصر جوابات تحریر کریں۔'
      : 'SECTION - I (Short Questions): Attempt required number of short questions from each group clearly.',
    longNoteInstruction:
      params.paperType === 'practical-viva'
        ? 'Perform the allotted lab experiments carefully, draw labeled diagrams/tables, and submit practical notebook.'
        : isUrduScript
        ? `حصہ دوم (تفصیلی سوالات): کوئی سے ${longAttempt} تفصیلی سوالات کے جوابات تحریر کریں۔`
        : `SECTION - II (Essay / Long Questions): Attempt any ${longAttempt} questions out of ${longQuestions.length}.`,
    longAttemptRequired: longAttempt,
    mcqs,
    shortGroups,
    longQuestions,
  };
}

export const SCHOOL_CLASSES = [
  'Playgroup',
  'Montessori',
  'Advanced Montessori',
  'Pre-School',
  'Nursery',
  'Prep',
  'Grade 1',
  'Grade 2',
  'Grade 3',
  'Grade 4',
  'Grade 5',
  'Grade 6',
  'Grade 7',
  'Grade 8',
  'Grade 9',
  'Grade 10',
] as const;

export const SCHOOL_SECTIONS = ['A', 'B', 'C'] as const;

export const DEFAULT_SUBJECTS = [
  'English',
  'Urdu',
  'Mathematics',
  'Science',
  'Islamiat',
  'Social Studies',
  'Computer',
  'Nazra Quran',
] as const;

export const EXAM_TERMS = ['First Term', 'Mid Term', 'Final Term', 'Monthly Test'] as const;
export type ExamTerm = (typeof EXAM_TERMS)[number];

export const DAYS_OF_WEEK = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
] as const;
export type DayOfWeek = (typeof DAYS_OF_WEEK)[number];

export type AttendanceStatusCode = 'P' | 'A' | 'L' | 'T';
export type StudentStatus = 'Active' | 'On Leave' | 'Promoted' | 'Withdrawn';
export type StaffStatus = 'Active' | 'On Leave' | 'Resigned';
export type FeeStatus = 'Unpaid' | 'Partial' | 'Paid';
export type ExamGrade = 'A+' | 'A' | 'B' | 'C' | 'D' | 'F';
export type NoticeEntryType = 'Notice' | 'Homework' | 'Event';
export type NoticeAudience = 'All' | 'Parents' | 'Teachers' | 'Students';
export type AdmissionReviewStatus = 'Pending' | 'Approved' | 'Not Approved';
export type AdmissionSource = 'Online Form' | 'Google Form';

export const SCHOOL_FORM_CONTACT = '03451291610 / 03001291610';
export const SCHOOL_FORM_ADDRESS = 'Ali Town Notak';
export const SCHOOL_FORM_TAGLINE =
  'A BRIGHT START • A BETTER FUTURE ★ QUALITY EDUCATION • MONTESSORI LEARNING ★ LEARN • EXPLORE • CREATE • GROW';
export const SCHOOL_FORM_DECLARATION =
  'I hereby declare that the information provided in this admission form is true and complete to the best of my knowledge. I agree to abide by the rules and regulations of Educare Kids Grammar School Notak and understand that admission is subject to school policy and availability.';

export const ADMISSION_DOCUMENT_OPTIONS = [
  'Birth Certificate / B-Form',
  'Previous School Certificate',
  'Passport Size Photos',
  'Parent/Guardian CNIC Copy',
] as const;

export const SCHOOL_OFFICIAL_PROFILE = {
  groupName: 'Educare Group of Institutes',
  schoolName: 'Educare Kids Grammar School Notak',
  shortBannerText: 'ADMISSIONS OPEN • PLAYGROUP TO GRADE 5 • CALL / WHATSAPP: 0345-1291610',
  mottoLine: 'LEARN • GROW • SUCCEED',
  groupTagline: 'Education • Skills • Confidence • Character',
  heroSummary:
    'A caring, disciplined and child-friendly learning environment focused on strong foundations, confidence, character and academic progress.',
  location: 'Ali Town, Notak',
  phoneDisplay: '0345-1291610',
  phoneAlt: '0300-1291610',
  email: 'educarehelpdesk@gmail.com',
  whatsappUrl: 'https://wa.me/923451291610',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ali+Town+Notak',
  blogUrl: 'https://educaregroupofinstitutes.blogspot.com/p/educare-kids-grammar-school-notak.html',
  earlyYearsTitle: 'A Caring Start for Every Child',
  earlyYearsDescription:
    'Our early-years learners are introduced to a colourful, welcoming classroom environment that encourages curiosity, confidence, language development and independent learning.',
  earlyYearsTags: [
    'Playgroup',
    'Montessori',
    'Advanced Montessori',
    'Pre-School',
    'Nursery',
  ],
  whyChoose: [
    {
      title: 'Strong Foundations',
      description: 'Early learning and academic basics developed step by step.',
    },
    {
      title: 'Caring Environment',
      description: 'A supportive school environment where children can learn with confidence.',
    },
    {
      title: 'Confidence & Character',
      description: 'Respect, discipline, responsibility and positive social development.',
    },
    {
      title: 'Activity-Based Learning',
      description: 'Opportunities for creativity, participation, communication and discovery.',
    },
  ],
  programs: [
    {
      name: 'Playgroup',
      description: 'Early childhood learning and social development.',
    },
    {
      name: 'Montessori',
      description: 'Hands-on early learning and independent development.',
    },
    {
      name: 'Advanced Montessori',
      description: 'Preparation for a confident transition into formal schooling.',
    },
    {
      name: 'Nursery / Pre-School',
      description: 'Language, numeracy, general knowledge and classroom readiness.',
    },
    {
      name: 'Grade 1–5',
      description: 'Primary education with balanced academic and personal development.',
    },
  ],
  fees: {
    admissionFee: 5000,
    tuitionFeeMonthly: 1500,
    examinationFee: 500,
  },
  timings: {
    regularClasses: '08:00 AM – 2:00 PM',
    preClasses: '08:00 AM – 12:00 PM',
    friday: '08:00 AM – 12:00 PM',
  },
  examinationSystem:
    "Term-wise assessment, classwork, homework and regular progress monitoring. Parents are encouraged to stay connected with the school regarding their child's progress.",
  admissionsCta:
    'Build a strong foundation through caring teachers, activity-based learning, confidence building and a safe, supportive school environment.',
  mission:
    'To nurture every child’s natural love for learning through authentic Montessori methods, caring individual attention, balanced English & Urdu foundations, creative discovery, and strong Islamic moral character in a safe, joyful, and affordable school environment.',
  vision:
    'To be the best, most trusted, and unique Montessori and grammar institute in Notak and surrounding areas — shaping confident, honest, curious, and academically capable young learners prepared for a bright future.',
  coreValues: [
    'Respect & Manners',
    'Joyful Curiosity',
    'Self-Confidence',
    'Discipline & Routine',
    'Honesty & Kindness',
    'Strong Foundations',
  ],
  uniqueTagline: 'The Best & Most Unique Montessori & Grammar Institute in Ali Town, Notak',
  advertisement: {
    kicker: 'Admissions Open · Limited Seats Per Class',
    headline: 'Give Your Child the Best Start at Educare Kids Grammar School Notak',
    subheadline:
      'Discover the area’s most caring, activity-based Montessori and grammar campus — where young learners grow with confidence, spoken English, strong basics, and timeless values.',
    highlights: [
      'Authentic hands-on Montessori learning environment (Playgroup to Grade 5)',
      'Individual care from trained, patient, and dedicated teachers',
      'Balanced focus on English phonics, Urdu reading, mathematics, and Islamic manners',
      'Affordable excellence with transparent monthly fee — no hidden burden on families',
    ],
    shareMessage:
      'ADMISSIONS OPEN — Educare Kids Grammar School Notak (Ali Town, Notak)\n\nGive your child a brighter start at the best & most unique Montessori and grammar school in the area!\n\nClasses: Playgroup • Montessori • Advanced Montessori • Pre-School • Nursery • Grade 1–5\nHighlights: Activity-based Montessori learning, caring teachers, strong English/Urdu basics, Islamic character & safe campus.\n\nFee Structure:\n• Admission Fee: Rs. 5,000\n• Monthly Tuition: Rs. 1,500 / month\n• Exam Fee: Rs. 500\n\nTimings:\n• Regular Classes: 08:00 AM – 2:00 PM\n• Pre-Classes: 08:00 AM – 12:00 PM\n• Friday: 08:00 AM – 12:00 PM\n\nCall / WhatsApp: 0345-1291610 / 0300-1291610\nAddress: Ali Town, Notak',
  },
  montessoriFeatures: [
    {
      title: 'Child-Sized Montessori Classrooms',
      description: 'Low wooden tables, reachable open shelves, and calm bright spaces built for independent movement and focus.',
    },
    {
      title: 'Authentic Sensory & Practical Materials',
      description: 'Pink tower, dressing frames, pouring trays, sandpaper letters, and counting beads turn concepts into real touch.',
    },
    {
      title: 'Caring & Trained Montessori Faculty',
      description: 'Warm, patient teachers who guide each child at their own pace with kindness, encouragement, and daily care.',
    },
    {
      title: 'Low Ratio & Individual Attention',
      description: 'Small class groups ensure every shy or energetic learner is noticed, heard, and supported personally.',
    },
    {
      title: 'Phonics, Spoken English & Urdu Adab',
      description: 'Early literacy built through sounds, story circles, picture cards, and confident everyday speaking practice.',
    },
    {
      title: 'Islamic Values & Character Building',
      description: 'Daily Duas, Kalma, Nazra basics, greetings, respect for parents and elders, cleanliness, and sharing habits.',
    },
    {
      title: 'Safe, Clean & Secure Campus',
      description: 'Monitored, welcoming school environment with clean drinking water, hygienic classrooms, and careful dispersal.',
    },
    {
      title: 'Close Parent-Teacher Partnership',
      description: 'Daily home diary, term-wise progress cards, and regular meetings so parents stay informed at every milestone.',
    },
  ],
  dailySchedule: [
    { time: '08:00 AM', title: 'Warm Welcome & Morning Assembly', detail: 'Greetings, Dua, national values, and positive start to the day.' },
    { time: '08:25 AM', title: 'Montessori Practical & Sensorial Cycle', detail: 'Hands-on trays, sorting, pouring, buttoning, and concentration work.' },
    { time: '09:30 AM', title: 'Phonics, Language & Story Circle', detail: 'English sounds, Urdu letters, vocabulary cards, and speaking time.' },
    { time: '10:15 AM', title: 'Snack Break & Good Manners', detail: 'Handwashing, eating etiquette, sharing, and outdoor fresh air.' },
    { time: '10:45 AM', title: 'Numeracy, Art & Discovery', detail: 'Counting beads, shapes, painting, clay craft, and general knowledge.' },
    { time: '12:00 PM', title: 'Pre-Classes & Friday Dispersal', detail: 'Nazra review, diary notes & home-time (Regular Classes continue till 2:00 PM).' },
  ],
  parentStatements: [
    {
      headline: 'Every Great Future Begins with a Joyful First School',
      statement:
        'A child’s earliest school memories shape how they view learning for life. At Educare Kids Grammar School Notak, children walk in smiling, learn without fear, and build real confidence step by step.',
      note: 'Warm Early-Years Transition',
    },
    {
      headline: 'Choose Understanding Over Rote Memorization',
      statement:
        'When young minds touch, build, sort, and speak what they learn, lessons stay forever. Our Montessori approach replaces heavy pressure with curiosity, real comprehension, and joyful discovery.',
      note: 'Active Hands-On Learning',
    },
    {
      headline: 'Academic Strength Rooted in Character & Values',
      statement:
        'Marks matter, yet manners, honesty, respect for parents, and self-discipline matter even more. We partner closely with families so every student shines both in class and at home.',
      note: 'Balanced Moral & Academic Growth',
    },
    {
      headline: 'Quality Montessori Education Every Family Can Afford',
      statement:
        'Parents in Ali Town, Notak should not have to travel far or bear heavy fees for a modern, caring school. Educare delivers high standards, dedicated teachers, and transparent fees right in your neighborhood.',
      note: 'Trusted Local Excellence',
    },
  ],
  uniqueReasons: [
    {
      number: '01',
      title: 'Unique Montessori-First Approach',
      description: 'Combining classic Montessori materials with structured grammar school academics for effortless primary readiness.',
    },
    {
      number: '02',
      title: 'Strong Spoken English & Basic Numeracy',
      description: 'Confidence in everyday communication, clear handwriting, phonics reading, and logical number sense from day one.',
    },
    {
      number: '03',
      title: 'Safe Neighborhood Campus in Ali Town',
      description: 'A clean, family-trusted campus where parents can visit anytime, meet teachers directly, and stay connected.',
    },
    {
      number: '04',
      title: 'Honest, Transparent Fee Structure',
      description: 'Straightforward Rs. 1,500 monthly tuition with caring full-week instruction and regular progress reporting.',
    },
  ],
  images: {
    logo: '/assets/aistudio/Mo_e2488797.jpg',
    heroStrip: '/assets/aistudio/ss_54f0f988.jpg',
    banner: '/assets/aistudio/Welcome_to_Educare_Kids_School_4e66fedf.png',
    principal: '/assets/aistudio/Principal_Kiran_Batool_at_Educare_Kids_School_5ebd16c4.png',
    uniform: '/assets/aistudio/Young_Student_in_School_Uniform_e773eac9.png',
    shapesPoster: '/assets/aistudio/Let_s_Learn_Shapes_Poster_ed5bbc17.png',
    studyTipPoster: '/assets/aistudio/Study_Smart__Dream_Big_22bddcfa.png',
    playgroup: '/assets/school/ekgs-playgroup-montessori.jpg',
    activities: '/assets/aistudio/FB_IMG_1728129755296_c2fb9379.jpg',
    calendar: '/assets/aistudio/FB_IMG_1728129747845_d00cc614.jpg',
    alphabet: '/assets/aistudio/aa_24673807.jpg',
  },
  learningPosters: [
    {
      src: '/assets/aistudio/Let_s_Learn_Shapes_Poster_ed5bbc17.png',
      alt: "Educare Kids Grammar School Notak — Let's Learn Shapes poster",
      title: "Let's Learn Shapes! (Daily Visual Lesson)",
      caption:
        'Fun activity-based shapes learning covering Circle, Square, Triangle, Rectangle, Star, and Heart to build observation and early creativity.',
    },
    {
      src: '/assets/aistudio/Study_Smart__Dream_Big_22bddcfa.png',
      alt: 'Educare Kids Grammar School Notak — Study Tip of the Day poster',
      title: 'Study Tip of the Day — Make a Study Plan!',
      caption:
        'Helping students build focus, time management, homework confidence, and practical computer skills alongside Educare Help Desk.',
    },
  ],
  phonicsPosters: [
    {
      src: '/assets/aistudio/aa_24673807.jpg',
      alt: 'Phonics flashcard poster for letter a with apple, ant, astronaut, airplane, axe, and alligator',
      letter: 'a /æ/',
      words: 'apple · ant · astronaut · airplane · axe · alligator',
    },
    {
      src: '/assets/aistudio/bb_bbcd3716.jpg',
      alt: 'Phonics flashcard poster for letter b with bear, ball, bag, boat, butterfly, and banana',
      letter: 'b /bi:/',
      words: 'bear · ball · bag · boat · butterfly · banana',
    },
    {
      src: '/assets/aistudio/cc_833a095c.jpg',
      alt: 'Phonics flashcard poster for letter c with cat, carrot, car, crab, cake, and cow',
      letter: 'c /k/',
      words: 'cat · carrot · car · crab · cake · cow',
    },
  ],
  galleryActivities: [
    {
      src: '/assets/aistudio/FB_IMG_1728129747845_d00cc614.jpg',
      alt: 'Bright classroom reading corner with tree bookshelf and colorful 1 to 100 number chart wall',
      title: 'Reading Corner & 1–100 Number Wall',
      caption:
        'Inviting library tree and bold colorful 1–100 counting chart helping early learners recognize numbers and love reading.',
    },
    {
      src: '/assets/aistudio/FB_IMG_1728129588711_678b86c6.jpg',
      alt: 'Montessori classroom display shelf decorated with colorful butterflies and flowers',
      title: 'Butterfly & Flower Creative Display',
      caption:
        'Organized, child-friendly shelves decorated with handmade butterflies, flowers, and color-coded learning bins.',
    },
    {
      src: '/assets/aistudio/FB_IMG_1728129786687_0cc5befa.jpg',
      alt: 'Cheerful early-years room with colorful 1 to 10 caterpillar number wall and Montessori cubbies',
      title: '1–10 Number Caterpillar & Play Area',
      caption:
        'Playful counting caterpillar, open cubby shelves, chalkboard corner, and soft rug built for joyful discovery.',
    },
  ],
} as const;

export interface SchoolSettingsDoc {
  id?: string;
  schoolName: string;
  campusAddress: string;
  phone: string;
  email: string;
  principalName: string;
  academicSession: string;
  feeDueDay: number;
  motto: string;
  ownerUid?: string;
  ownerEmail?: string;
}

export interface SchoolStudentDoc {
  id: string;
  admissionNo: string;
  rollNo: string;
  fullName: string;
  fatherName: string;
  gender: 'Male' | 'Female';
  dob: string;
  bForm: string;
  className: string;
  section: string;
  phone: string;
  address: string;
  monthlyFee: number;
  admissionFee: number;
  status: StudentStatus;
  admissionDate: string;
  remarks: string;
  ownerUid?: string;
  ownerEmail?: string;
}

export interface SchoolStaffDoc {
  id: string;
  employeeId: string;
  fullName: string;
  guardianName: string;
  cnic: string;
  phone: string;
  qualification: string;
  designation: string;
  assignedClass: string;
  subjectSpecialty: string;
  joiningDate: string;
  monthlySalary: number;
  salaryPaidMonth: string;
  status: StaffStatus;
  ownerUid?: string;
  ownerEmail?: string;
}

export interface SchoolAttendanceDoc {
  id: string;
  date: string;
  className: string;
  section: string;
  records: Record<string, AttendanceStatusCode>;
  presentCount: number;
  absentCount: number;
  leaveCount: number;
  lateCount: number;
  totalCount: number;
  ownerUid?: string;
  ownerEmail?: string;
}

export interface SchoolFeeVoucherDoc {
  id: string;
  challanNo: string;
  studentId: string;
  studentName: string;
  fatherName: string;
  className: string;
  section: string;
  rollNo: string;
  billingMonth: string;
  tuitionFee: number;
  extraFee: number;
  discount: number;
  lateFine: number;
  totalAmount: number;
  paidAmount: number;
  dueDate: string;
  paidDate: string;
  status: FeeStatus;
  notes: string;
  ownerUid?: string;
  ownerEmail?: string;
}

export interface ExamSubjectMark {
  name: string;
  total: number;
  obtained: number;
}

export interface SchoolExamResultDoc {
  id: string;
  term: ExamTerm;
  examYear: string;
  studentId: string;
  studentName: string;
  fatherName: string;
  rollNo: string;
  className: string;
  section: string;
  subjects: ExamSubjectMark[];
  totalMarks: number;
  obtainedMarks: number;
  percentage: number;
  grade: ExamGrade;
  remarks: string;
  ownerUid?: string;
  ownerEmail?: string;
}

export interface SchoolNoticeDoc {
  id: string;
  entryType: NoticeEntryType;
  title: string;
  body: string;
  className: string;
  audience: NoticeAudience;
  eventDate: string;
  ownerUid?: string;
  ownerEmail?: string;
}

export interface TimetablePeriod {
  periodNo: number;
  time: string;
  subject: string;
  teacherName: string;
}

export interface SchoolTimetableDoc {
  id: string;
  className: string;
  section: string;
  dayOfWeek: DayOfWeek;
  periods: TimetablePeriod[];
  ownerUid?: string;
  ownerEmail?: string;
}

export interface SchoolAdmissionDoc {
  id: string;
  referenceNo: string;
  appliedDate: string;
  classApplied: string;
  session: string;
  studentName: string;
  gender: 'Male' | 'Female';
  dob: string;
  bForm: string;
  religion: string;
  nationality: string;
  previousSchool: string;
  lastClassPassed: string;
  fatherName: string;
  fatherCnic: string;
  motherName: string;
  motherCnic: string;
  occupation: string;
  mobileNo: string;
  emergencyName: string;
  emergencyContact: string;
  permanentAddress: string;
  city: string;
  district: string;
  documentsSubmitted: string[];
  otherDocument: string;
  declarationAccepted: boolean;
  parentSignature: string;
  studentSignature: string;
  source: AdmissionSource;
  externalResponseId: string;
  status: AdmissionReviewStatus;
  admissionNo: string;
  assignedSection: string;
  feeChallanNo: string;
  officeRemarks: string;
  enrolledStudentId: string;
  approvedDate: string;
  ownerEmail?: string;
}

export interface SchoolGoogleFormDoc {
  id: string;
  formId: string;
  title: string;
  responderUri: string;
  editUri: string;
  academicSession: string;
  lastSyncedAt: string;
  responseCount: number;
  ownerUid?: string;
  ownerEmail?: string;
}

export const DEFAULT_SCHOOL_SETTINGS: SchoolSettingsDoc = {
  id: 'main',
  schoolName: 'Educare Kids Grammar School System Notak',
  campusAddress: 'Ali Town, Notak, Tehsil Bhakkar, Punjab',
  phone: '0345-1291610 / 0300-1291610',
  email: 'educarehelpdesk@gmail.com',
  principalName: 'Nusrat Waqar',
  academicSession: '2026-2027',
  feeDueDay: 10,
  motto: 'Learn • Grow • Succeed | Education • Skills • Confidence • Character',
};

export function safeStr(val: unknown, max: number): string {
  return typeof val === 'string' ? val.trim().slice(0, max) : '';
}

export function safeNum(val: unknown, min: number, max: number): number {
  const n = Number(val);
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, Math.round(n * 100) / 100));
}

export function safeInt(val: unknown, min: number, max: number): number {
  const n = Number(val);
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, Math.round(n)));
}

export function sanitizeDocId(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '_').replace(/_+/g, '_');
  return cleaned.slice(0, 120) || `doc_${Date.now()}`;
}

export function computeGradeFromPercentage(pct: number): ExamGrade {
  if (pct >= 80) return 'A+';
  if (pct >= 70) return 'A';
  if (pct >= 60) return 'B';
  if (pct >= 50) return 'C';
  if (pct >= 33) return 'D';
  return 'F';
}

export function computeFeeTotals(
  tuitionFee: number,
  extraFee: number,
  discount: number,
  lateFine: number,
  paidAmount: number
): { totalAmount: number; balance: number; status: FeeStatus } {
  const rawTotal = Math.max(0, tuitionFee + extraFee + lateFine - discount);
  const totalAmount = safeNum(rawTotal, 0, 10000000);
  const paid = safeNum(paidAmount, 0, 10000000);
  const balance = Math.max(0, totalAmount - paid);
  let status: FeeStatus = 'Unpaid';
  if (paid >= totalAmount && totalAmount > 0) status = 'Paid';
  else if (paid > 0 && paid < totalAmount) status = 'Partial';
  else if (totalAmount === 0) status = 'Paid';
  return { totalAmount, balance, status };
}

export function getTodayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

export function getCurrentMonthKey(): string {
  return new Date().toISOString().slice(0, 7);
}

export function formatCurrency(amount: number): string {
  return `Rs. ${Math.round(Number(amount) || 0).toLocaleString('en-PK')}`;
}

export function sanitizeSettings(raw: Partial<SchoolSettingsDoc>): Omit<SchoolSettingsDoc, 'id' | 'ownerUid' | 'ownerEmail'> {
  return {
    schoolName: safeStr(raw.schoolName, 120) || DEFAULT_SCHOOL_SETTINGS.schoolName,
    campusAddress: safeStr(raw.campusAddress, 200),
    phone: safeStr(raw.phone, 40),
    email: safeStr(raw.email, 120),
    principalName: safeStr(raw.principalName, 100),
    academicSession: safeStr(raw.academicSession, 30) || '2026-2027',
    feeDueDay: safeInt(raw.feeDueDay ?? 10, 1, 28),
    motto: safeStr(raw.motto, 160),
  };
}

export function sanitizeStudent(raw: Partial<SchoolStudentDoc>): Omit<SchoolStudentDoc, 'id' | 'ownerUid' | 'ownerEmail'> {
  const status: StudentStatus =
    raw.status === 'On Leave' || raw.status === 'Promoted' || raw.status === 'Withdrawn'
      ? raw.status
      : 'Active';
  return {
    admissionNo: safeStr(raw.admissionNo, 40) || `ADM-${Date.now().toString().slice(-5)}`,
    rollNo: safeStr(raw.rollNo, 30),
    fullName: safeStr(raw.fullName, 120) || 'Unnamed Student',
    fatherName: safeStr(raw.fatherName, 120) || 'Guardian',
    gender: raw.gender === 'Female' ? 'Female' : 'Male',
    dob: safeStr(raw.dob, 20),
    bForm: safeStr(raw.bForm, 30),
    className: safeStr(raw.className, 40) || 'Playgroup',
    section: safeStr(raw.section, 10) || 'A',
    phone: safeStr(raw.phone, 30),
    address: safeStr(raw.address, 240),
    monthlyFee: safeNum(raw.monthlyFee ?? 1500, 0, 10000000),
    admissionFee: safeNum(raw.admissionFee ?? 0, 0, 10000000),
    status,
    admissionDate: safeStr(raw.admissionDate, 20) || getTodayIso(),
    remarks: safeStr(raw.remarks, 300),
  };
}

export function sanitizeStaff(raw: Partial<SchoolStaffDoc>): Omit<SchoolStaffDoc, 'id' | 'ownerUid' | 'ownerEmail'> {
  const status: StaffStatus =
    raw.status === 'On Leave' || raw.status === 'Resigned' ? raw.status : 'Active';
  return {
    employeeId: safeStr(raw.employeeId, 40) || `EMP-${Date.now().toString().slice(-4)}`,
    fullName: safeStr(raw.fullName, 120) || 'Staff Member',
    guardianName: safeStr(raw.guardianName, 120),
    cnic: safeStr(raw.cnic, 30),
    phone: safeStr(raw.phone, 30),
    qualification: safeStr(raw.qualification, 100),
    designation: safeStr(raw.designation, 80) || 'Teacher',
    assignedClass: safeStr(raw.assignedClass, 40),
    subjectSpecialty: safeStr(raw.subjectSpecialty, 100),
    joiningDate: safeStr(raw.joiningDate, 20) || getTodayIso(),
    monthlySalary: safeNum(raw.monthlySalary ?? 0, 0, 10000000),
    salaryPaidMonth: safeStr(raw.salaryPaidMonth, 20),
    status,
  };
}

export function sanitizeFee(raw: Partial<SchoolFeeVoucherDoc>): Omit<SchoolFeeVoucherDoc, 'id' | 'ownerUid' | 'ownerEmail'> {
  const tuitionFee = safeNum(raw.tuitionFee ?? 0, 0, 10000000);
  const extraFee = safeNum(raw.extraFee ?? 0, 0, 10000000);
  const discount = safeNum(raw.discount ?? 0, 0, 10000000);
  const lateFine = safeNum(raw.lateFine ?? 0, 0, 10000000);
  const paidAmount = safeNum(raw.paidAmount ?? 0, 0, 10000000);
  const { totalAmount, status } = computeFeeTotals(tuitionFee, extraFee, discount, lateFine, paidAmount);

  return {
    challanNo: safeStr(raw.challanNo, 40) || `CH-${Date.now().toString().slice(-6)}`,
    studentId: sanitizeDocId(raw.studentId || 'unknown'),
    studentName: safeStr(raw.studentName, 120) || 'Student',
    fatherName: safeStr(raw.fatherName, 120),
    className: safeStr(raw.className, 40),
    section: safeStr(raw.section, 10) || 'A',
    rollNo: safeStr(raw.rollNo, 30),
    billingMonth: safeStr(raw.billingMonth, 20) || getCurrentMonthKey(),
    tuitionFee,
    extraFee,
    discount,
    lateFine,
    totalAmount,
    paidAmount,
    dueDate: safeStr(raw.dueDate, 20) || getTodayIso(),
    paidDate: safeStr(raw.paidDate, 20),
    status,
    notes: safeStr(raw.notes, 240),
  };
}

export function sanitizeExam(raw: Partial<SchoolExamResultDoc>): Omit<SchoolExamResultDoc, 'id' | 'ownerUid' | 'ownerEmail'> {
  const validTerm: ExamTerm =
    raw.term === 'First Term' ||
    raw.term === 'Mid Term' ||
    raw.term === 'Final Term' ||
    raw.term === 'Monthly Test'
      ? raw.term
      : 'First Term';

  const cleanSubjects: ExamSubjectMark[] = Array.isArray(raw.subjects)
    ? raw.subjects.slice(0, 12).map((s) => ({
        name: safeStr(s.name, 40) || 'Subject',
        total: safeNum(s.total ?? 100, 1, 500),
        obtained: safeNum(s.obtained ?? 0, 0, 500),
      }))
    : [];

  const totalMarks = safeNum(
    cleanSubjects.reduce((acc, s) => acc + s.total, 0),
    0,
    5000
  );
  const obtainedMarks = safeNum(
    cleanSubjects.reduce((acc, s) => acc + Math.min(s.obtained, s.total), 0),
    0,
    5000
  );
  const percentage =
    totalMarks > 0 ? safeNum((obtainedMarks / totalMarks) * 100, 0, 100) : 0;

  return {
    term: validTerm,
    examYear: safeStr(raw.examYear, 12) || '2026',
    studentId: sanitizeDocId(raw.studentId || 'unknown'),
    studentName: safeStr(raw.studentName, 120) || 'Student',
    fatherName: safeStr(raw.fatherName, 120),
    rollNo: safeStr(raw.rollNo, 30),
    className: safeStr(raw.className, 40),
    section: safeStr(raw.section, 10) || 'A',
    subjects: cleanSubjects,
    totalMarks,
    obtainedMarks,
    percentage,
    grade: computeGradeFromPercentage(percentage),
    remarks: safeStr(raw.remarks, 240),
  };
}

export function sanitizeNotice(raw: Partial<SchoolNoticeDoc>): Omit<SchoolNoticeDoc, 'id' | 'ownerUid' | 'ownerEmail'> {
  const entryType: NoticeEntryType =
    raw.entryType === 'Homework' || raw.entryType === 'Event' ? raw.entryType : 'Notice';
  const audience: NoticeAudience =
    raw.audience === 'Parents' || raw.audience === 'Teachers' || raw.audience === 'Students'
      ? raw.audience
      : 'All';
  return {
    entryType,
    title: safeStr(raw.title, 160) || 'School Notice',
    body: safeStr(raw.body, 1000),
    className: safeStr(raw.className, 40) || 'All Classes',
    audience,
    eventDate: safeStr(raw.eventDate, 20) || getTodayIso(),
  };
}

export function sanitizeTimetable(raw: Partial<SchoolTimetableDoc>): Omit<SchoolTimetableDoc, 'id' | 'ownerUid' | 'ownerEmail'> {
  const validDay: DayOfWeek = DAYS_OF_WEEK.includes(raw.dayOfWeek as DayOfWeek)
    ? (raw.dayOfWeek as DayOfWeek)
    : 'Monday';
  const periods: TimetablePeriod[] = Array.isArray(raw.periods)
    ? raw.periods.slice(0, 10).map((p, idx) => ({
        periodNo: safeInt(p.periodNo ?? idx + 1, 1, 12),
        time: safeStr(p.time, 30) || '08:00 - 08:40',
        subject: safeStr(p.subject, 50) || 'Free',
        teacherName: safeStr(p.teacherName, 60),
      }))
    : [];
  return {
    className: safeStr(raw.className, 40) || 'Grade 1',
    section: safeStr(raw.section, 10) || 'A',
    dayOfWeek: validDay,
    periods,
  };
}

export function generateAdmissionReferenceNo(): string {
  const year = new Date().getFullYear();
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return `EKGS-ADM-${year}-${suffix}`;
}

export function sanitizeAdmission(
  raw: Partial<SchoolAdmissionDoc>
): Omit<SchoolAdmissionDoc, 'id' | 'ownerEmail'> {
  const validStatus: AdmissionReviewStatus =
    raw.status === 'Approved' || raw.status === 'Not Approved' ? raw.status : 'Pending';
  const validSource: AdmissionSource =
    raw.source === 'Google Form' ? 'Google Form' : 'Online Form';
  const docs: string[] = Array.isArray(raw.documentsSubmitted)
    ? raw.documentsSubmitted
        .map((d) => safeStr(d, 60))
        .filter((d) => d.length > 0)
        .slice(0, 6)
    : [];

  return {
    referenceNo: safeStr(raw.referenceNo, 40) || generateAdmissionReferenceNo(),
    appliedDate: safeStr(raw.appliedDate, 20) || getTodayIso(),
    classApplied: safeStr(raw.classApplied, 40) || 'Playgroup',
    session: safeStr(raw.session, 20) || '2026-2027',
    studentName: safeStr(raw.studentName, 120),
    gender: raw.gender === 'Female' ? 'Female' : 'Male',
    dob: safeStr(raw.dob, 20),
    bForm: safeStr(raw.bForm, 30),
    religion: safeStr(raw.religion, 40) || 'Islam',
    nationality: safeStr(raw.nationality, 40) || 'Pakistani',
    previousSchool: safeStr(raw.previousSchool, 140),
    lastClassPassed: safeStr(raw.lastClassPassed, 40),
    fatherName: safeStr(raw.fatherName, 120),
    fatherCnic: safeStr(raw.fatherCnic, 30),
    motherName: safeStr(raw.motherName, 120),
    motherCnic: safeStr(raw.motherCnic, 30),
    occupation: safeStr(raw.occupation, 80),
    mobileNo: safeStr(raw.mobileNo, 30),
    emergencyName: safeStr(raw.emergencyName, 100),
    emergencyContact: safeStr(raw.emergencyContact, 30),
    permanentAddress: safeStr(raw.permanentAddress, 260),
    city: safeStr(raw.city, 60) || 'Notak',
    district: safeStr(raw.district, 60) || 'Bhakkar',
    documentsSubmitted: docs,
    otherDocument: safeStr(raw.otherDocument, 120),
    declarationAccepted: Boolean(raw.declarationAccepted),
    parentSignature: safeStr(raw.parentSignature, 120),
    studentSignature: safeStr(raw.studentSignature, 120),
    source: validSource,
    externalResponseId: safeStr(raw.externalResponseId, 120),
    status: validStatus,
    admissionNo: safeStr(raw.admissionNo, 40),
    assignedSection: safeStr(raw.assignedSection, 10),
    feeChallanNo: safeStr(raw.feeChallanNo, 40),
    officeRemarks: safeStr(raw.officeRemarks, 300),
    enrolledStudentId: safeStr(raw.enrolledStudentId, 128),
    approvedDate: safeStr(raw.approvedDate, 20),
  };
}

export function sanitizeGoogleForm(
  raw: Partial<SchoolGoogleFormDoc>
): Omit<SchoolGoogleFormDoc, 'id' | 'ownerUid' | 'ownerEmail'> {
  return {
    formId: safeStr(raw.formId, 128),
    title: safeStr(raw.title, 180) || 'Educare Kids Grammar School Notak — Admission Form',
    responderUri: safeStr(raw.responderUri, 300),
    editUri: safeStr(raw.editUri, 300),
    academicSession: safeStr(raw.academicSession, 20) || '2026-2027',
    lastSyncedAt: safeStr(raw.lastSyncedAt, 40),
    responseCount: safeInt(raw.responseCount ?? 0, 0, 100000),
  };
}

// Explicit one-click starter dataset (<= 10 docs per collection) for quick evaluation
export function getSampleSchoolSeed(monthKey: string, todayIso: string) {
  const students: SchoolStudentDoc[] = [
    {
      id: 'stu_ntk_1001',
      admissionNo: 'EKGS-1001',
      rollNo: '1',
      fullName: 'Muhammad Ayaan Khan',
      fatherName: 'Tariq Mahmood Khan',
      gender: 'Male',
      dob: '2021-04-12',
      bForm: '38101-1234567-1',
      className: 'Nursery',
      section: 'A',
      phone: '0300-4455110',
      address: 'Mohallah Islamia, Notak',
      monthlyFee: 1500,
      admissionFee: 2000,
      status: 'Active',
      admissionDate: '2026-03-10',
      remarks: 'Bright and punctual',
    },
    {
      id: 'stu_ntk_1002',
      admissionNo: 'EKGS-1002',
      rollNo: '2',
      fullName: 'Ayesha Noor',
      fatherName: 'Muhammad Imran',
      gender: 'Female',
      dob: '2019-09-20',
      bForm: '38101-2345678-2',
      className: 'Grade 1',
      section: 'A',
      phone: '0301-7788221',
      address: 'Main Bazaar, Notak',
      monthlyFee: 1800,
      admissionFee: 2000,
      status: 'Active',
      admissionDate: '2026-03-12',
      remarks: 'Excellent handwriting',
    },
    {
      id: 'stu_ntk_1003',
      admissionNo: 'EKGS-1003',
      rollNo: '3',
      fullName: 'Hamza Raza',
      fatherName: 'Raza Ullah',
      gender: 'Male',
      dob: '2016-02-15',
      bForm: '38101-3456789-3',
      className: 'Grade 5',
      section: 'A',
      phone: '0345-6677881',
      address: 'Chak 12, Notak Road',
      monthlyFee: 2200,
      admissionFee: 2500,
      status: 'Active',
      admissionDate: '2026-03-15',
      remarks: 'Class monitor',
    },
    {
      id: 'stu_ntk_1004',
      admissionNo: 'EKGS-1004',
      rollNo: '4',
      fullName: 'Zainab Fatima',
      fatherName: 'Ghulam Abbas',
      gender: 'Female',
      dob: '2014-07-08',
      bForm: '38101-4567890-4',
      className: 'Grade 7',
      section: 'A',
      phone: '0333-9900112',
      address: 'Station Road, Notak',
      monthlyFee: 2500,
      admissionFee: 3000,
      status: 'Active',
      admissionDate: '2026-03-18',
      remarks: 'Position holder in English',
    },
    {
      id: 'stu_ntk_1005',
      admissionNo: 'EKGS-1005',
      rollNo: '5',
      fullName: 'Bilal Ahmed',
      fatherName: 'Shafqat Ali',
      gender: 'Male',
      dob: '2012-11-25',
      bForm: '38101-5678901-5',
      className: 'Grade 9',
      section: 'A',
      phone: '0312-3344556',
      address: 'Notak City, Bhakkar',
      monthlyFee: 3000,
      admissionFee: 3500,
      status: 'Active',
      admissionDate: '2026-03-20',
      remarks: 'Science Group (Biology)',
    },
  ];

  const staff: SchoolStaffDoc[] = [
    {
      id: 'emp_ntk_01',
      employeeId: 'EKGS-T01',
      fullName: 'Nusrat Waqar',
      guardianName: 'Waqar Ahmad',
      cnic: '38101-0000000-2',
      phone: '0345-1291610',
      qualification: 'M.A English, B.Ed',
      designation: 'Principal',
      assignedClass: 'All Classes',
      subjectSpecialty: 'English Grammar & Spoken',
      joiningDate: '2022-04-01',
      monthlySalary: 45000,
      salaryPaidMonth: monthKey,
      status: 'Active',
    },
    {
      id: 'emp_ntk_02',
      employeeId: 'EKGS-T02',
      fullName: 'Sadia Parveen',
      guardianName: 'Khalid Mehmood',
      cnic: '38101-1122334-4',
      phone: '0300-8899112',
      qualification: 'M.Sc Mathematics',
      designation: 'Senior Teacher',
      assignedClass: 'Grade 7',
      subjectSpecialty: 'Mathematics & Physics',
      joiningDate: '2024-03-01',
      monthlySalary: 28000,
      salaryPaidMonth: '',
      status: 'Active',
    },
    {
      id: 'emp_ntk_03',
      employeeId: 'EKGS-T03',
      fullName: 'Umer Farooq',
      guardianName: 'Farooq Ahmad',
      cnic: '38101-2233445-1',
      phone: '0342-5566778',
      qualification: 'BS Computer Science',
      designation: 'Subject Specialist',
      assignedClass: 'Grade 9',
      subjectSpecialty: 'Computer & Science',
      joiningDate: '2025-01-15',
      monthlySalary: 26000,
      salaryPaidMonth: monthKey,
      status: 'Active',
    },
  ];

  const fees: SchoolFeeVoucherDoc[] = students.map((s, idx) => {
    const isPaid = idx < 3;
    const isPartial = idx === 3;
    const extraFee = idx === 4 ? 500 : 0;
    const discount = idx === 1 ? 200 : 0;
    const totalAmount = s.monthlyFee + extraFee - discount;
    const paidAmount = isPaid ? totalAmount : isPartial ? 1000 : 0;
    return {
      id: `fee_${s.id}_${monthKey}`,
      challanNo: `CH-${monthKey.replace('-', '')}-${101 + idx}`,
      studentId: s.id,
      studentName: s.fullName,
      fatherName: s.fatherName,
      className: s.className,
      section: s.section,
      rollNo: s.rollNo,
      billingMonth: monthKey,
      tuitionFee: s.monthlyFee,
      extraFee,
      discount,
      lateFine: 0,
      totalAmount,
      paidAmount,
      dueDate: `${monthKey}-10`,
      paidDate: isPaid || isPartial ? todayIso : '',
      status: isPaid ? 'Paid' : isPartial ? 'Partial' : 'Unpaid',
      notes: extraFee > 0 ? 'Includes science lab fee' : discount > 0 ? 'Sibling concession' : '',
    };
  });

  const exams: SchoolExamResultDoc[] = [
    {
      id: `exam_stu_ntk_1002_Mid_Term_2026`,
      term: 'Mid Term',
      examYear: '2026',
      studentId: 'stu_ntk_1002',
      studentName: 'Ayesha Noor',
      fatherName: 'Muhammad Imran',
      rollNo: '2',
      className: 'Grade 1',
      section: 'A',
      subjects: [
        { name: 'English', total: 100, obtained: 92 },
        { name: 'Urdu', total: 100, obtained: 88 },
        { name: 'Mathematics', total: 100, obtained: 95 },
        { name: 'Science', total: 100, obtained: 86 },
        { name: 'Islamiat', total: 50, obtained: 46 },
      ],
      totalMarks: 450,
      obtainedMarks: 407,
      percentage: 90.44,
      grade: 'A+',
      remarks: 'Outstanding performance. Keep it up!',
    },
    {
      id: `exam_stu_ntk_1004_Mid_Term_2026`,
      term: 'Mid Term',
      examYear: '2026',
      studentId: 'stu_ntk_1004',
      studentName: 'Zainab Fatima',
      fatherName: 'Ghulam Abbas',
      rollNo: '4',
      className: 'Grade 7',
      section: 'A',
      subjects: [
        { name: 'English', total: 100, obtained: 89 },
        { name: 'Urdu', total: 100, obtained: 82 },
        { name: 'Mathematics', total: 100, obtained: 78 },
        { name: 'Science', total: 100, obtained: 85 },
        { name: 'Computer', total: 50, obtained: 44 },
      ],
      totalMarks: 450,
      obtainedMarks: 378,
      percentage: 84,
      grade: 'A+',
      remarks: 'Very good conceptual clarity.',
    },
  ];

  const notices: SchoolNoticeDoc[] = [
    {
      id: 'ntc_ntk_ptm_1',
      entryType: 'Notice',
      title: 'Parent-Teacher Meeting (PTM) & Result Announcement',
      body: 'Respected parents are informed that the Parent-Teacher Meeting for Mid Term results will be held this Saturday from 09:00 AM to 01:00 PM at the Main Campus, Notak.',
      className: 'All Classes',
      audience: 'Parents',
      eventDate: todayIso,
    },
    {
      id: 'ntc_ntk_hw_1',
      entryType: 'Homework',
      title: 'Daily Diary — Math Tables & English Reading',
      body: 'Learn multiplication tables 2 to 6 and read Lesson 3 "Our Environment" aloud. Complete exercises on neat notebook.',
      className: 'Grade 1',
      audience: 'Students',
      eventDate: todayIso,
    },
    {
      id: 'ntc_ntk_evt_1',
      entryType: 'Event',
      title: 'Annual Sports & Qirat Competition',
      body: 'Students from Playgroup to Grade 10 are invited to register with their class teachers for Naat, Qirat, Speech, and Sports events.',
      className: 'All Classes',
      audience: 'All',
      eventDate: todayIso,
    },
  ];

  const timetables: SchoolTimetableDoc[] = [
    {
      id: 'tt_Grade_1_A_Monday',
      className: 'Grade 1',
      section: 'A',
      dayOfWeek: 'Monday',
      periods: [
        { periodNo: 1, time: '08:00 - 08:40', subject: 'Nazra Quran', teacherName: 'Qari Sahib' },
        { periodNo: 2, time: '08:40 - 09:20', subject: 'English', teacherName: 'Nusrat Waqar' },
        { periodNo: 3, time: '09:20 - 10:00', subject: 'Mathematics', teacherName: 'Sadia Parveen' },
        { periodNo: 4, time: '10:30 - 11:10', subject: 'Urdu', teacherName: 'Ayesha Bibi' },
        { periodNo: 5, time: '11:10 - 11:50', subject: 'Science', teacherName: 'Umer Farooq' },
      ],
    },
  ];

  return { students, staff, fees, exams, notices, timetables };
}

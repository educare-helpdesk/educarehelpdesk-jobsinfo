import { AIOU_OFFICIAL_FACEBOOK_URL } from './aiouData';

export const AIOU_RESULT_PORTAL_URL = 'https://result.aiou.edu.pk';
export const AIOU_CMS_PORTAL_URL = 'https://enrollment.aiou.edu.pk';
export const AIOU_OAS_PORTAL_URL = 'https://oas.aiou.edu.pk';
export const AIOU_MAIN_URL = 'https://www.aiou.edu.pk';

export interface AiouAdmissionScheduleItem {
  id: string;
  programGroup: string;
  programsIncluded: string;
  studyMode: 'Open Distance Learning' | 'Face-to-Face / On-Campus' | 'ODL & Overseas';
  openingDate: string;
  closingDate: string;
  status: 'Opening Jan 1, 2027' | 'Tests & Interviews Mar 2027';
  note: string;
}

export interface AiouResultAnnouncement {
  id: string;
  levelKey: 'matric-fa' | 'ba-adp' | 'bs' | 'bed' | 'pgd-higher';
  programTitle: string;
  semester: string;
  declarationWindow: string;
  statusLabel: string;
  isDeclared: boolean;
  portalName: string;
  portalUrl: string;
  secondaryUrl?: string;
  checkNote: string;
}

export interface AiouOfficialNotice {
  id: string;
  category: 'Admission Advertisement' | 'Result Notification' | 'Exam Schedule' | 'Assignment & LMS' | 'Program Update';
  title: string;
  dateLabel: string;
  reference: string;
  summary: string;
  highlights: string[];
  primaryLabel: string;
  primaryUrl: string;
  secondaryLabel: string;
  secondaryUrl: string;
  posterType: 'admission' | 'result' | 'exam' | 'lms';
}

export const AIOU_SPRING_2027_KEY_DATES = {
  openingDate: 'January 1, 2027',
  closingDate: 'March 5, 2027',
  f2fTestsWindow: 'March 6 – 30, 2027',
  semesterStart: 'April 1, 2027',
  sourceNote: 'Official AIOU Academic Calendar (check phase-wise extensions on aiou.edu.pk)',
};

export const AIOU_SPRING_2027_ADMISSIONS: AiouAdmissionScheduleItem[] = [
  {
    id: 'adm-matric-ssc',
    programGroup: 'Matric (SSC)',
    programsIncluded: 'General Matric, Dars-e-Nizami (Saanvia Aama) & New ICT Group',
    studyMode: 'ODL & Overseas',
    openingDate: 'January 1, 2027',
    closingDate: 'March 5, 2027',
    status: 'Opening Jan 1, 2027',
    note: 'Fresh apply via OAS; continuing students enroll on CMS.',
  },
  {
    id: 'adm-fa-icom',
    programGroup: 'Intermediate (FA / I.Com)',
    programsIncluded: 'FA General, Dars-e-Nizami (Saanvia Khasa), I.Com & Open Electives',
    studyMode: 'ODL & Overseas',
    openingDate: 'January 1, 2027',
    closingDate: 'March 5, 2027',
    status: 'Opening Jan 1, 2027',
    note: 'Verified Matric certificate and CNIC/B-Form required.',
  },
  {
    id: 'adm-ba-adp',
    programGroup: 'Associate Degree / BA',
    programsIncluded: 'ADA (Arts), ADS, ADC (B.Com), Associate Degree in Education & Open Courses',
    studyMode: 'Open Distance Learning',
    openingDate: 'January 1, 2027',
    closingDate: 'March 5, 2027',
    status: 'Opening Jan 1, 2027',
    note: 'Pay 1-Link fee challan via JazzCash, EasyPaisa, ABL, MCB, UBL, or FWBL.',
  },
  {
    id: 'adm-bs-4yr',
    programGroup: 'BS (4-Year Programs)',
    programsIncluded: 'English, Urdu, Islamic Studies, Pak Studies, Mass Comm, Accounting, Economics & CS (check campus)',
    studyMode: 'Open Distance Learning',
    openingDate: 'January 1, 2027',
    closingDate: 'March 5, 2027',
    status: 'Opening Jan 1, 2027',
    note: '2-Year / 2.5-Year lateral entry tracks available after ADA/ADS/ADC.',
  },
  {
    id: 'adm-bed',
    programGroup: 'Teacher Education (B.Ed)',
    programsIncluded: 'B.Ed (1.5 Year), B.Ed (2.5 Year) & B.Ed (4 Year) Hon.',
    studyMode: 'Open Distance Learning',
    openingDate: 'January 1, 2027',
    closingDate: 'March 5, 2027',
    status: 'Opening Jan 1, 2027',
    note: 'Mandatory MS Teams online workshops on AAGHI LMS each semester.',
  },
  {
    id: 'adm-pgd-cert',
    programGroup: 'PGD & Short Certificates',
    programsIncluded: 'Postgraduate Diplomas (HRM, TEFL, Gender Studies, Criminology), E-Commerce & IT Skills',
    studyMode: 'Open Distance Learning',
    openingDate: 'January 1, 2027',
    closingDate: 'March 5, 2027',
    status: 'Opening Jan 1, 2027',
    note: 'Career-focused short courses and diploma certifications.',
  },
  {
    id: 'adm-mphil-phd',
    programGroup: 'MS / M.Phil & Ph.D.',
    programsIncluded: 'Selected Face-to-Face Research Programs at Main Campus Islamabad & Offered Campuses',
    studyMode: 'Face-to-Face / On-Campus',
    openingDate: 'January 1, 2027',
    closingDate: 'March 5, 2027',
    status: 'Tests & Interviews Mar 2027',
    note: 'Entry tests & interviews scheduled March 6 – March 30, 2027.',
  },
];

export const AIOU_RESULT_ANNOUNCEMENTS: AiouResultAnnouncement[] = [
  {
    id: 'res-spr26-matric',
    levelKey: 'matric-fa',
    programTitle: 'Matric (SSC) — General & Dars-e-Nizami',
    semester: 'Spring 2026',
    declarationWindow: 'Dec 30, 2026 – Jan 2027',
    statusLabel: 'Declared · Rolling Out',
    isDeclared: true,
    portalName: 'CMS / Result Portal',
    portalUrl: AIOU_CMS_PORTAL_URL,
    secondaryUrl: AIOU_RESULT_PORTAL_URL,
    checkNote: 'Open CMS → Academic Management → View Results (or check result.aiou.edu.pk).',
  },
  {
    id: 'res-spr26-fa',
    levelKey: 'matric-fa',
    programTitle: 'Intermediate (FA / I.Com / Saanvia Khasa)',
    semester: 'Spring 2026',
    declarationWindow: 'Dec 30, 2026 – Jan 2027',
    statusLabel: 'Declared · Rolling Out',
    isDeclared: true,
    portalName: 'CMS / Result Portal',
    portalUrl: AIOU_CMS_PORTAL_URL,
    secondaryUrl: AIOU_RESULT_PORTAL_URL,
    checkNote: 'Combined assignment + written exam marks display sequentially per batch.',
  },
  {
    id: 'res-spr26-ba-adp',
    levelKey: 'ba-adp',
    programTitle: 'BA / Associate Degree (ADA, ADS, ADC / B.Com)',
    semester: 'Spring 2026',
    declarationWindow: 'Dec 30, 2026 – Jan 2027',
    statusLabel: 'Declared · Rolling Out',
    isDeclared: true,
    portalName: 'CMS Student Profile',
    portalUrl: AIOU_CMS_PORTAL_URL,
    secondaryUrl: AIOU_RESULT_PORTAL_URL,
    checkNote: 'Download provisional web transcript directly under Exam & Grades.',
  },
  {
    id: 'res-spr26-bs',
    levelKey: 'bs',
    programTitle: 'BS (4-Year & 2.5-Year Programs — All Disciplines)',
    semester: 'Spring 2026',
    declarationWindow: 'Dec 30, 2026 – Jan 2027',
    statusLabel: 'Phase-Wise Rollout',
    isDeclared: true,
    portalName: 'CMS Exam & Grades',
    portalUrl: AIOU_CMS_PORTAL_URL,
    secondaryUrl: AIOU_RESULT_PORTAL_URL,
    checkNote: 'Results upload batch by batch; refresh CMS if a course code is still pending.',
  },
  {
    id: 'res-spr26-bed',
    levelKey: 'bed',
    programTitle: 'B.Ed (1.5-Year, 2.5-Year & 4-Year Programs)',
    semester: 'Spring 2026',
    declarationWindow: 'Dec 30, 2026 – Jan 2027',
    statusLabel: 'Phase-Wise Rollout',
    isDeclared: true,
    portalName: 'CMS Exam & Grades',
    portalUrl: AIOU_CMS_PORTAL_URL,
    secondaryUrl: AIOU_RESULT_PORTAL_URL,
    checkNote: 'Includes workshop attendance, quiz grades & teaching practice marks.',
  },
  {
    id: 'res-spr26-pgd',
    levelKey: 'pgd-higher',
    programTitle: 'PGD, Diploma & Short Certificate Courses',
    semester: 'Spring 2026',
    declarationWindow: 'Dec 30, 2026 – Jan 2027',
    statusLabel: 'Declared · Rolling Out',
    isDeclared: true,
    portalName: 'CMS / Result Portal',
    portalUrl: AIOU_CMS_PORTAL_URL,
    secondaryUrl: AIOU_RESULT_PORTAL_URL,
    checkNote: 'Check final course completion status before applying for DTS certificate.',
  },
  {
    id: 'res-aut26-mphil-phd',
    levelKey: 'pgd-higher',
    programTitle: 'M.Phil / MS & Ph.D. (Autumn 2026 Batch)',
    semester: 'Autumn 2026',
    declarationWindow: 'Expected Mar 5, 2027',
    statusLabel: 'Exams Feb 10–22, 2027',
    isDeclared: false,
    portalName: 'AIOU Official Notice',
    portalUrl: AIOU_MAIN_URL,
    secondaryUrl: AIOU_OFFICIAL_FACEBOOK_URL,
    checkNote: 'Final term exams run Feb 10 – Feb 22, 2027; results expected around March 5, 2027.',
  },
];

export const AIOU_OFFICIAL_NOTICES: AiouOfficialNotice[] = [
  {
    id: 'notice-spring-2027-ad',
    category: 'Admission Advertisement',
    title: 'AIOU Spring 2027 Official Admission Advertisement (Matric to Ph.D.)',
    dateLabel: 'Opens Jan 1, 2027 · Closes Mar 5, 2027',
    reference: 'AIOU Academic Calendar & OAS Portal',
    summary:
      'Allama Iqbal Open University opens Spring 2027 fresh admissions on January 1, 2027 across Matric, FA/I.Com, Associate Degree, BS, B.Ed, PGD, MS/M.Phil, and Ph.D. programs. Prospectus and online forms are available on OAS, while continuing students enroll directly through CMS.',
    highlights: [
      'Admission Window: January 1, 2027 to March 5, 2027 (verify program-wise extensions on aiou.edu.pk)',
      'Face-to-Face MS/M.Phil/Ph.D./BS Tests & Interviews: March 6 – March 30, 2027',
      'Spring 2027 Semester Classes Commence: April 1, 2027',
      'Fee payable digitally via 1-Link Consumer ID, JazzCash, EasyPaisa, ABL, MCB, UBL, or FWBL',
    ],
    primaryLabel: 'Apply on OAS Portal',
    primaryUrl: AIOU_OAS_PORTAL_URL,
    secondaryLabel: 'Check Official Facebook',
    secondaryUrl: AIOU_OFFICIAL_FACEBOOK_URL,
    posterType: 'admission',
  },
  {
    id: 'notice-spring-2026-results',
    category: 'Result Notification',
    title: 'Spring 2026 Semester Results Declared — All Programs Rollout Notice',
    dateLabel: 'Updated Dec 30, 2026 – Jan 2027',
    reference: 'Controller of Examinations · CMS & Result Portal',
    summary:
      'AIOU has begun sequential declaration of Spring 2026 semester results covering Matric, FA/I.Com, BA/ADP, BS, B.Ed, and PGD programs. Results appear dynamically on student CMS profiles as each batch finishes uploading.',
    highlights: [
      'Check marks on CMS (enrollment.aiou.edu.pk) → Academic Management → View Results',
      'Public inquiry also accessible via result.aiou.edu.pk and aiou.edu.pk',
      'Uncredited assignment marks or errors can be reported to your Regional Campus / CMS Helpdesk',
      'Apply for provisional transcript or original degree via Degree Tracking System (dts.aiou.edu.pk)',
    ],
    primaryLabel: 'Check Result on CMS',
    primaryUrl: AIOU_CMS_PORTAL_URL,
    secondaryLabel: 'Open Result Portal',
    secondaryUrl: AIOU_RESULT_PORTAL_URL,
    posterType: 'result',
  },
  {
    id: 'notice-mphil-phd-feb27',
    category: 'Exam Schedule',
    title: 'Autumn 2026 M.Phil / MS & Ph.D. Final Term Examination Schedule',
    dateLabel: 'Feb 10 – Feb 22, 2027',
    reference: 'AIOU Academic Calendar',
    summary:
      'Final term examinations for enrolled Autumn 2026 MS/M.Phil and Ph.D. cohorts are scheduled from February 10 to February 22, 2027, with results expected around March 5, 2027.',
    highlights: [
      'Final Term Written Exams: February 10 – February 22, 2027',
      'Expected Result Declaration: March 5, 2027',
      'Download Roll Number Slip & exam hall notice on CMS before exam week',
    ],
    primaryLabel: 'Open Official Website',
    primaryUrl: AIOU_MAIN_URL,
    secondaryLabel: 'Verify on Official FB',
    secondaryUrl: AIOU_OFFICIAL_FACEBOOK_URL,
    posterType: 'exam',
  },
  {
    id: 'notice-lms-assign2',
    category: 'Assignment & LMS',
    title: 'Autumn 2026 Assignment #2 AAGHI LMS Upload Window Active',
    dateLabel: 'Active till Jan 25, 2027',
    reference: 'AAGHI LMS & Tutor Allocation Portal',
    summary:
      'BS, B.Ed, and Master students must upload typed PDF Assignment #2 files on AAGHI LMS before January 25, 2027. Note: Matric/FA postal assignment dispatch concluded on December 20, 2026.',
    highlights: [
      'Keep PDF file size under 5 MB and verify status reads "Submitted for Grading"',
      'Mandatory 70%+ MS Teams workshop attendance for B.Ed, BS, and postgraduate tracks',
      'Check assigned tutor phone & address inside CMS under Tutor Information',
    ],
    primaryLabel: 'Open AAGHI LMS',
    primaryUrl: 'https://aaghi.aiou.edu.pk',
    secondaryLabel: 'Check Tutor Info on CMS',
    secondaryUrl: AIOU_CMS_PORTAL_URL,
    posterType: 'lms',
  },
];

export const AIOU_APPLY_STEPS = [
  {
    step: '01',
    title: 'Download Prospectus & Check Eligibility',
    detail: 'Visit aiou.edu.pk or OAS portal and pick your program (Matric, FA, ADP, BS, B.Ed, PGD, MS/PhD).',
  },
  {
    step: '02',
    title: 'Create Account on OAS (Fresh) or CMS (Continuing)',
    detail: 'Fresh students register at oas.aiou.edu.pk; already-enrolled students enroll courses at enrollment.aiou.edu.pk.',
  },
  {
    step: '03',
    title: 'Upload Clear Documents & Select Subjects',
    detail: 'Attach clear CNIC/B-Form, domicile, photo, and previous academic certificates (JPEG/PDF).',
  },
  {
    step: '04',
    title: 'Pay Fee Challan via 1-Link or Bank',
    detail: 'Generate your challan and pay through JazzCash, EasyPaisa, U-Paisa, ABL, MCB, UBL, or FWBL before closing date.',
  },
];

export const AIOU_RESULT_CHECK_STEPS = [
  {
    step: '01',
    title: 'Open CMS or Result Inquiry Portal',
    detail: 'Go to enrollment.aiou.edu.pk (recommended for detailed marks) or result.aiou.edu.pk.',
  },
  {
    step: '02',
    title: 'Sign In with Your 10-Digit Student ID',
    detail: 'Enter your AIOU User ID and password received by SMS. Call 0345-1291610 if you need login help.',
  },
  {
    step: '03',
    title: 'Open Academic Management → View Results',
    detail: 'Select "Exam & Grades" or "My Grades" and choose Spring 2026 to view course-by-course marks.',
  },
  {
    step: '04',
    title: 'Save or Print Your Provisional Transcript',
    detail: 'Keep a PDF/printed copy. If a subject is still uploading, check again after 2–3 days during rollout.',
  },
];

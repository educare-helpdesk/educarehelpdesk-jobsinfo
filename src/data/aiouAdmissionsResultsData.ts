import { AIOU_OFFICIAL_FACEBOOK_URL } from './aiouData';

export const AIOU_FMBP_PORTAL_URL = 'https://fmbp.aiou.edu.pk';
export const AIOU_CMS_PORTAL_URL = 'https://enrollment.aiou.edu.pk';
export const AIOU_OAS_PORTAL_URL = 'https://oas.aiou.edu.pk';
export const AIOU_RESULT_PORTAL_URL = 'https://result.aiou.edu.pk';
export const AIOU_MAIN_URL = 'https://aiou.edu.pk';
export const AIOU_ADMS_EMAIL = 'adms@aiou.edu.pk';
export const AIOU_HELPLINE = '(051) 111 112 468';
export const AIOU_OVERSEAS_EMAIL = 'overseas@aiou.edu.pk';
export const AIOU_OVERSEAS_PHONE = '+92519572495';

// Official user-uploaded AIOU posters (do not modify filenames — exact paths in /public/assets/aistudio/)
export const AIOU_ADMISSION_POSTER_URL = '/assets/aistudio/admission_adverisement_9e1c80df.jpg';

export interface AiouPosterAsset {
  id: string;
  title: string;
  shortLabel: string;
  semester: string;
  urduSummary: string;
  englishSummary: string;
  imageUrl: string;
  alt: string;
  portalUrl: string;
  portalLabel: string;
  levelKey: 'bs' | 'matric-fa' | 'pgd-higher' | 'ba-adp';
}

export const AIOU_RESULT_POSTERS: AiouPosterAsset[] = [
  {
    id: 'poster-res-bs',
    title: 'All BS Programs (ODL & Overseas)',
    shortLabel: 'BS Programs',
    semester: 'Spring 2026',
    urduSummary:
      'علامہ اقبال اوپن یونیورسٹی نے سمسٹر بہار 2026 کے بی ایس کے تمام پروگرامز (ODL & Overseas) کے نتائج کا اعلان کر دیا ہے۔ نتائج طلبہ کے CMS پورٹل پر اپلوڈ کر دئے گئے ہیں۔',
    englishSummary:
      'All BS Programs (ODL & Overseas) results for Semester Spring 2026 have been declared and uploaded to student CMS portals.',
    imageUrl: '/assets/aistudio/939121957_122312184332246218_3114554300860741559_n_99d67d65.jpg',
    alt: 'Official AIOU Urdu announcement poster declaring Spring 2026 results for all BS Programs (ODL and Overseas) uploaded on CMS',
    portalUrl: AIOU_CMS_PORTAL_URL,
    portalLabel: 'Check BS Result on CMS',
    levelKey: 'bs',
  },
  {
    id: 'poster-res-matric-inter',
    title: 'Matric, Intermediate & Certificate Programs (ODL & Overseas)',
    shortLabel: 'Matric, FA & Cert.',
    semester: 'Spring 2026',
    urduSummary:
      'علامہ اقبال اوپن یونیورسٹی نے سمسٹر بہار 2026 کے تمام میٹرک، انٹرمیڈیٹ اور سرٹیفکیٹ پروگرامز (ODL & Overseas) کے نتائج کا اعلان کر دیا ہے۔ نتائج طلبہ کے CMS پورٹل پر اپلوڈ کر دئے گئے ہیں۔',
    englishSummary:
      'All Matric, Intermediate (FA/I.Com), and Certificate Programs (ODL & Overseas) results for Semester Spring 2026 are uploaded on CMS.',
    imageUrl: '/assets/aistudio/982479942_1125047537247815_9048061199826764005_n_828b8fd3.jpg',
    alt: 'Official AIOU Urdu announcement poster declaring Spring 2026 results for all Matric, Intermediate and Certificate Programs (ODL and Overseas) uploaded on CMS',
    portalUrl: AIOU_CMS_PORTAL_URL,
    portalLabel: 'Check Matric/FA on CMS',
    levelKey: 'matric-fa',
  },
  {
    id: 'poster-res-pgd-ma',
    title: 'PGD & MA / MSc Programs (ODL & Overseas)',
    shortLabel: 'PGD & MA / MSc',
    semester: 'Spring 2026',
    urduSummary:
      'علامہ اقبال اوپن یونیورسٹی نے سمسٹر بہار 2026 کے پوسٹ گریجویٹ ڈپلومہ اور ایم اے، ایم ایس سی (ODL and Overseas) پروگرامز کے نتائج کا اعلان کر دیا ہے۔ نتائج طلبہ کے CMS پورٹل پر اپلوڈ کر دئے گئے ہیں۔',
    englishSummary:
      'Postgraduate Diploma (PGD) and MA / MSc Programs (ODL & Overseas) results for Semester Spring 2026 are live on student CMS portals.',
    imageUrl: '/assets/aistudio/990340650_1667466961847964_7576772614289243011_n_8cb5619a.jpg',
    alt: 'Official AIOU Urdu announcement poster declaring Spring 2026 results for Postgraduate Diploma (PGD) and MA/MSc Programs (ODL and Overseas) uploaded on CMS',
    portalUrl: AIOU_CMS_PORTAL_URL,
    portalLabel: 'Check PGD/MA on CMS',
    levelKey: 'pgd-higher',
  },
  {
    id: 'poster-res-ba-adp',
    title: 'BA & Associate Degree Programs (Overseas & ODL)',
    shortLabel: 'BA & Associate Degree',
    semester: 'Spring 2026',
    urduSummary:
      'علامہ اقبال اوپن یونیورسٹی نے سمسٹر بہار 2026 کے بی اے اور ایسوسی ایٹ ڈگری (Overseas & ODL) پروگرامز کے نتائج کا اعلان کر دیا ہے۔ نتائج طلبہ کے CMS پورٹل پر اپلوڈ کر دئے گئے ہیں۔',
    englishSummary:
      'BA and Associate Degree (ADA, ADS, ADC/B.Com) Programs (Overseas & ODL) results for Semester Spring 2026 have been uploaded to CMS.',
    imageUrl: '/assets/aistudio/990908589_1998184311151554_2254745910210639232_n_8d0bbff4.jpg',
    alt: 'Official AIOU Urdu announcement poster declaring Spring 2026 results for BA and Associate Degree Programs (Overseas and ODL) uploaded on CMS',
    portalUrl: AIOU_CMS_PORTAL_URL,
    portalLabel: 'Check BA/AD on CMS',
    levelKey: 'ba-adp',
  },
];

export interface AiouEntryTestItem {
  faculty: string;
  testDate: string;
  time: string;
}

export const AIOU_ENTRY_TEST_SCHEDULE: AiouEntryTestItem[] = [
  { faculty: 'Arabic & Islamic Studies', testDate: '22-02-2027', time: '09:00 AM' },
  { faculty: 'Social Sciences & Humanities', testDate: '23-02-2027', time: '09:00 AM' },
  { faculty: 'Sciences', testDate: '24-02-2027', time: '09:00 AM' },
  { faculty: 'Education', testDate: '25-02-2027', time: '09:00 AM' },
];

export const AIOU_ENTRY_TEST_VENUES: string[] = [
  '1. Academic Complex Main Campus AIOU, H-8, Islamabad',
  '2. Regional Campus, AIOU CF-7, Shah Rukn-e-Alam Colony, Near Thana Stop Multan',
  '3. Regional Campus, AIOU, Eastern By Pass, Takhtani Road, Quetta',
  "4. Regional Campus, AIOU, St #6, D-1, Block No. 14, Federal 'B' Area, Karachi",
  '5. Regional Campus, AIOU, Shahra-e-Quaid-e-Azam, Near Army Public School & College, Khumer Cantt, Gilgit',
];

export interface AiouAdmissionScheduleItem {
  id: string;
  programGroup: string;
  programsIncluded: string;
  studyMode: 'Open Distance Learning' | 'Face-to-Face / On-Campus' | 'ODL & Overseas' | 'ODL & Face-to-Face';
  openingDate: string;
  closingDate: string;
  applyUrl: string;
  applyLabel: string;
  status: string;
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
  posterUrl?: string;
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
  posterUrl?: string;
}

export const AIOU_SPRING_2027_KEY_DATES = {
  freshClosingDate: '08-02-2027 (Feb 8, 2027)',
  mphilPhdClosingDate: '15-02-2027 (Feb 15, 2027)',
  continuingClosingDate: '15-02-2027 (Feb 15, 2027)',
  entryTestWindow: '22-02-2027 to 25-02-2027 (09:00 AM)',
  openingDate: 'Open Now (Spring 2027)',
  closingDate: '08-02-2027 (Fresh) · 15-02-2027 (PhD/MPhil/Cont.)',
  f2fTestsWindow: '22 – 25 Feb 2027 (09:00 AM)',
  semesterStart: 'Spring 2027',
  sourceNote: 'Exact schedule from Official AIOU Spring 2027 Admission Advertisement (fmbp.aiou.edu.pk / enrollment.aiou.edu.pk)',
};

export const AIOU_SPRING_2027_ADMISSIONS: AiouAdmissionScheduleItem[] = [
  {
    id: 'adm-matric-ssc',
    programGroup: 'Matric Programmes (SSC)',
    programsIncluded: 'Matric (General), Matric (Science), Matric (Dars-e-Nizami) & Matric (Open Courses)',
    studyMode: 'ODL & Overseas',
    openingDate: 'Open Now',
    closingDate: '08-02-2027',
    applyUrl: AIOU_FMBP_PORTAL_URL,
    applyLabel: 'Apply (FMBP)',
    status: 'Fresh Closing 08-02-2027',
    note: 'Manual forms also available at Regional Offices & Sale Points.',
  },
  {
    id: 'adm-fa-icom',
    programGroup: 'Intermediate Programmes (HSSC)',
    programsIncluded: 'FA (General), FA (Dars-e-Nizami), ICom, FSc (Pre-Medical / Pre-Engineering), ICS & FA (Open Courses)',
    studyMode: 'ODL & Overseas',
    openingDate: 'Open Now',
    closingDate: '08-02-2027',
    applyUrl: AIOU_FMBP_PORTAL_URL,
    applyLabel: 'Apply (FMBP)',
    status: 'Fresh Closing 08-02-2027',
    note: 'Manual forms also available at Regional Offices & Sale Points.',
  },
  {
    id: 'adm-ba-adp',
    programGroup: 'Associate Degree Programmes (2 Years)',
    programsIncluded:
      'General (ADA, ADC/BCom, BA/BS Open) & Subject-wise (Arabic, Business Admin, ADE, Islamic Studies, Islamic Finance, E-Commerce, Economics, English, History, IR, Mass Comm, Pak Studies, Psychology, Sociology, Political Science, Urdu, Library Science)',
    studyMode: 'ODL & Face-to-Face',
    openingDate: 'Open Now',
    closingDate: '08-02-2027',
    applyUrl: AIOU_FMBP_PORTAL_URL,
    applyLabel: 'Apply (FMBP)',
    status: 'Fresh Closing 08-02-2027',
    note: 'F2F AD available in Botany, Chemistry, Data Analytics, Math, Physics & Statistics at selected campuses.',
  },
  {
    id: 'adm-bs-4yr',
    programGroup: 'BS & BBA Programmes (4 / 2.5 / 2 Years)',
    programsIncluded:
      'ODL BS (HSSC 4-Yr, BA/BSc 2.5-Yr, AD 2-Yr), BBA (HSSC / BA-BSc / AD based) & Face-to-Face BS (Biochemistry, Botany, Chemistry, CS w/ AI/Cyber/DS/IT/SE, Data Analytics, Human Nutrition, Math, Microbiology, Physics, Statistics)',
    studyMode: 'ODL & Face-to-Face',
    openingDate: 'Open Now',
    closingDate: '08-02-2027',
    applyUrl: AIOU_FMBP_PORTAL_URL,
    applyLabel: 'Apply (FMBP)',
    status: 'Open Merit — No Test',
    note: 'BS programmes are offered on open merit — deposit fee after applying; no entry test/interview.',
  },
  {
    id: 'adm-bed',
    programGroup: 'Teacher Training (BEd Programmes)',
    programsIncluded:
      'BEd (1.5 Yr BS/MA/MSc based & Special Ed), BEd (2 Yr ADE based), BEd (2.5 Yr BA/BSc/AD based & Special Ed) & BEd (4 Yr HSSC based & Special Ed)',
    studyMode: 'Open Distance Learning',
    openingDate: 'Open Now',
    closingDate: '08-02-2027',
    applyUrl: AIOU_FMBP_PORTAL_URL,
    applyLabel: 'Apply (FMBP)',
    status: 'Fresh Closing 08-02-2027',
    note: 'Manual forms for BEd & ATTC also available at Regional Offices & Sale Points.',
  },
  {
    id: 'adm-pgd-cert',
    programGroup: 'PGD, Diplomas & Certificates',
    programsIncluded:
      'PGD (Criminology, ECE, ELM, EPM, Gender Studies, HRM, IFRS, Population & Dev, Supply Chain Mgmt, TEFL), ODL Certificates (Al Lisanul Arabi, ATTC, Tajweed ul Quran, Special Ed, Islamic Law/Finance) & F2F Diplomas (CS, Floricultural, AutoCAD Civil, Surfactant)',
    studyMode: 'ODL & Face-to-Face',
    openingDate: 'Open Now',
    closingDate: '08-02-2027',
    applyUrl: AIOU_FMBP_PORTAL_URL,
    applyLabel: 'Apply (FMBP)',
    status: 'Fresh Closing 08-02-2027',
    note: 'Also CoL MBA & CoL MPA programmes offered in Face-to-Face mode.',
  },
  {
    id: 'adm-mphil-phd',
    programGroup: 'PhD, MPhil / MS / MSc (Hons)',
    programsIncluded:
      'MPhil (Arabic, Islamic Studies, Education, EPM, ELM, Special Ed, Physics, Stats, Agri Tech, Applied Linguistics, LIS, Mass Comm, Pak Studies, Sociology, Urdu, Pakistani Languages), MS Mgmt Sciences, MS Commerce, MSc (Hons) & PhD (8 disciplines)',
    studyMode: 'Face-to-Face / On-Campus',
    openingDate: 'Open Now',
    closingDate: '15-02-2027',
    applyUrl: AIOU_FMBP_PORTAL_URL,
    applyLabel: 'Apply (FMBP)',
    status: 'Entry Tests 22–25 Feb 2027',
    note: 'Only test-qualifying candidates are called for interview. Fully funded scholarships available for specific PhD disciplines.',
  },
  {
    id: 'adm-continuing',
    programGroup: 'All Programmes (Continuing Students)',
    programsIncluded: 'Semester course enrollment for all currently enrolled AIOU students (Matric to PhD)',
    studyMode: 'ODL & Overseas',
    openingDate: 'Open Now',
    closingDate: '15-02-2027',
    applyUrl: AIOU_CMS_PORTAL_URL,
    applyLabel: 'Enroll (CMS)',
    status: 'Continuing Deadline 15-02-2027',
    note: 'Continuing students must register courses on CMS (enrollment.aiou.edu.pk), not FMBP.',
  },
];

export const AIOU_RESULT_ANNOUNCEMENTS: AiouResultAnnouncement[] = [
  {
    id: 'res-spr26-bs',
    levelKey: 'bs',
    programTitle: 'All BS Programs (ODL & Overseas)',
    semester: 'Spring 2026',
    declarationWindow: 'Declared · Official Notice Posted',
    statusLabel: 'Live on CMS',
    isDeclared: true,
    portalName: 'CMS Portal',
    portalUrl: AIOU_CMS_PORTAL_URL,
    secondaryUrl: AIOU_RESULT_PORTAL_URL,
    posterUrl: '/assets/aistudio/939121957_122312184332246218_3114554300860741559_n_99d67d65.jpg',
    checkNote: 'Results uploaded to student CMS accounts (enrollment.aiou.edu.pk) → Academic Management → View Results.',
  },
  {
    id: 'res-spr26-matric-inter-cert',
    levelKey: 'matric-fa',
    programTitle: 'All Matric, Intermediate (FA/I.Com) & Certificate Programs (ODL & Overseas)',
    semester: 'Spring 2026',
    declarationWindow: 'Declared · Official Notice Posted',
    statusLabel: 'Live on CMS',
    isDeclared: true,
    portalName: 'CMS Portal',
    portalUrl: AIOU_CMS_PORTAL_URL,
    secondaryUrl: AIOU_RESULT_PORTAL_URL,
    posterUrl: '/assets/aistudio/982479942_1125047537247815_9048061199826764005_n_828b8fd3.jpg',
    checkNote: 'Combined assignment + written exam marks for Matric, FA/I.Com & Certificates uploaded on CMS.',
  },
  {
    id: 'res-spr26-pgd-ma',
    levelKey: 'pgd-higher',
    programTitle: 'Postgraduate Diploma (PGD) & MA / MSc Programs (ODL & Overseas)',
    semester: 'Spring 2026',
    declarationWindow: 'Declared · Official Notice Posted',
    statusLabel: 'Live on CMS',
    isDeclared: true,
    portalName: 'CMS Portal',
    portalUrl: AIOU_CMS_PORTAL_URL,
    secondaryUrl: AIOU_RESULT_PORTAL_URL,
    posterUrl: '/assets/aistudio/990340650_1667466961847964_7576772614289243011_n_8cb5619a.jpg',
    checkNote: 'PGD and MA / MSc course results uploaded to CMS. Verify completion before applying for degree on DTS.',
  },
  {
    id: 'res-spr26-ba-adp',
    levelKey: 'ba-adp',
    programTitle: 'BA & Associate Degree Programs — ADA, ADS, ADC (Overseas & ODL)',
    semester: 'Spring 2026',
    declarationWindow: 'Declared · Official Notice Posted',
    statusLabel: 'Live on CMS',
    isDeclared: true,
    portalName: 'CMS Portal',
    portalUrl: AIOU_CMS_PORTAL_URL,
    secondaryUrl: AIOU_RESULT_PORTAL_URL,
    posterUrl: '/assets/aistudio/990908589_1998184311151554_2254745910210639232_n_8d0bbff4.jpg',
    checkNote: 'Download your provisional transcript directly inside CMS under Exam & Grades.',
  },
  {
    id: 'res-spr26-bed',
    levelKey: 'bed',
    programTitle: 'B.Ed (1.5-Year, 2-Year, 2.5-Year & 4-Year Programs)',
    semester: 'Spring 2026',
    declarationWindow: 'Dec 30, 2026 – Jan 2027',
    statusLabel: 'Check on CMS',
    isDeclared: true,
    portalName: 'CMS Exam & Grades',
    portalUrl: AIOU_CMS_PORTAL_URL,
    secondaryUrl: AIOU_RESULT_PORTAL_URL,
    checkNote: 'Includes workshop attendance, quiz grades & teaching practice marks on CMS.',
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
    title: 'AIOU Spring 2027 Official Admission Advertisement (Matric to PhD)',
    dateLabel: 'Fresh: 08-02-2027 · PhD/MPhil & Cont.: 15-02-2027',
    reference: 'Director Admissions · adms@aiou.edu.pk · (051) 111 112 468',
    summary:
      'Allama Iqbal Open University invites applications for admissions in various programs from Matric to PhD level for Semester Spring 2027 (ODL, Face-to-Face & Overseas). Apply online and start your journey of learning, growth, and success with AIOU.',
    highlights: [
      'Matric, FA, AD, BS, BEd, PGD & Certificate Courses (Fresh) Closing Date: 08-02-2027',
      'PhD, MPhil / MS / MSc (Hons) Closing Date: 15-02-2027 (Entry Tests: 22–25 Feb 2027 at 09:00 AM)',
      'All Programmes (Enrollment for Continuing Students) Closing Date: 15-02-2027 on CMS',
      'Fee Deposit: ABL, MCB, Bank Alfalah, FWBL, NBP OR U-Paisa, EasyPaisa, JazzCash',
      'Overseas Students: overseas@aiou.edu.pk · Ph: +92519572495',
    ],
    primaryLabel: 'Apply Online (Fresh)',
    primaryUrl: AIOU_FMBP_PORTAL_URL,
    secondaryLabel: 'Continuing (CMS)',
    secondaryUrl: AIOU_CMS_PORTAL_URL,
    posterType: 'admission',
    posterUrl: AIOU_ADMISSION_POSTER_URL,
  },
  {
    id: 'notice-spring-2026-results',
    category: 'Result Notification',
    title: 'Spring 2026 Results Declared — BS, Matric/Inter/Cert, PGD/MA-MSc & BA/AD',
    dateLabel: 'Uploaded on CMS Portal (ODL & Overseas)',
    reference: 'Controller of Examinations · (051) 111 112 468',
    summary:
      'Official Urdu result announcements confirm Spring 2026 results for All BS Programs, All Matric/Intermediate/Certificate Programs, PGD & MA/MSc Programs, and BA & Associate Degree Programs (ODL & Overseas) have been uploaded to student CMS portals.',
    highlights: [
      'All BS Programs (ODL & Overseas) — Live on CMS',
      'All Matric, Intermediate & Certificate Programs (ODL & Overseas) — Live on CMS',
      'PGD & MA / MSc Programs (ODL & Overseas) — Live on CMS',
      'BA & Associate Degree Programs (Overseas & ODL) — Live on CMS',
    ],
    primaryLabel: 'Check Result on CMS',
    primaryUrl: AIOU_CMS_PORTAL_URL,
    secondaryLabel: 'Open Result Portal',
    secondaryUrl: AIOU_RESULT_PORTAL_URL,
    posterType: 'result',
    posterUrl: '/assets/aistudio/939121957_122312184332246218_3114554300860741559_n_99d67d65.jpg',
  },
  {
    id: 'notice-entry-tests-feb27',
    category: 'Exam Schedule',
    title: 'PhD & MPhil / MS Spring 2027 Entry Test Schedule (09:00 AM)',
    dateLabel: '22-02-2027 to 25-02-2027',
    reference: '5 Test Centres: Islamabad, Multan, Quetta, Karachi & Gilgit',
    summary:
      'Only applicants who qualify the faculty entry test will be called for interview, after which final merit is determined. Candidates may appear at any of the 5 regional centres as per convenience.',
    highlights: [
      '22-02-2027 (09:00 AM): Arabic & Islamic Studies',
      '23-02-2027 (09:00 AM): Social Sciences & Humanities',
      '24-02-2027 (09:00 AM): Sciences',
      '25-02-2027 (09:00 AM): Education',
    ],
    primaryLabel: 'Apply PhD / MPhil (FMBP)',
    primaryUrl: AIOU_FMBP_PORTAL_URL,
    secondaryLabel: 'Official Website',
    secondaryUrl: AIOU_MAIN_URL,
    posterType: 'exam',
    posterUrl: AIOU_ADMISSION_POSTER_URL,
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
    title: 'Check Eligibility in Prospectus',
    detail: 'Download the Spring 2027 prospectus from aiou.edu.pk and verify your program track (ODL, Face-to-Face, or Overseas).',
  },
  {
    step: '02',
    title: 'Apply Online: Fresh (FMBP) vs Continuing (CMS)',
    detail: 'Fresh students submit online at fmbp.aiou.edu.pk; continuing students register courses at enrollment.aiou.edu.pk.',
  },
  {
    step: '03',
    title: 'Upload Documents or Use Manual Form',
    detail: 'Upload clear CNIC/B-Form, certificates & photo. Manual forms for Matric, Inter, ADA/ADC, BEd & ATTC are also at Regional Offices.',
  },
  {
    step: '04',
    title: 'Pay Fee Before Closing Date',
    detail: 'Deposit fee in ABL, MCB, Bank Alfalah, FWBL, NBP OR via U-Paisa, EasyPaisa, JazzCash by 08-02-2027 (Fresh) / 15-02-2027 (PhD/MPhil/Cont.).',
  },
];

export const AIOU_RESULT_CHECK_STEPS = [
  {
    step: '01',
    title: 'Open CMS or Result Inquiry Portal',
    detail: 'Go to enrollment.aiou.edu.pk (official CMS where all 4 Spring 2026 result notices are uploaded) or result.aiou.edu.pk.',
  },
  {
    step: '02',
    title: 'Sign In with Your Student User ID',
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
    detail: 'Keep a PDF/printed copy. For helpdesk queries call AIOU at (051) 111 112 468 or Educare at 0345-1291610.',
  },
];

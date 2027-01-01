export type CalendarCategory = 
  | 'All' 
  | 'Admissions' 
  | 'Assignment Deadlines' 
  | 'Workshops & LMS' 
  | 'Exam Forms & Dates' 
  | 'Result Declarations' 
  | 'Enrollment & Fees';

export type SemesterCycle = 'All' | 'Autumn Semester' | 'Spring Semester' | 'Continuous';

export type EventUrgency = 'Critical Milestone' | 'Active Window' | 'Upcoming' | 'Standard';

export interface AcademicCalendarEvent {
  id: string;
  title: string;
  semesterCycle: 'Autumn Semester' | 'Spring Semester' | 'Continuous';
  phase: string;
  category: 'Admissions' | 'Assignment Deadlines' | 'Workshops & LMS' | 'Exam Forms & Dates' | 'Result Declarations' | 'Enrollment & Fees';
  targetPrograms: string[];
  startDate: string;
  endDate: string;
  deadlineLabel: string;
  status: 'Active / Open' | 'Upcoming' | 'Continuous' | 'Closed / Archive';
  urgency: EventUrgency;
  badge: string;
  iconName: 'admission' | 'assignment' | 'workshop' | 'exam' | 'result' | 'fee' | 'calendar';
  description: string;
  keyActionItems: string[];
  officialPortalUrl?: string;
  officialPortalName?: string;
  helplineHelpTopic: string;
  isHighImpact?: boolean;
}

export const AIOU_ACADEMIC_CALENDAR_EVENTS: AcademicCalendarEvent[] = [
  // ==================== SCHOOL & ADMISSIONS ====================
  {
    id: 'cal-adm-ekgs-notak-2027',
    title: 'Educare Kids Grammar School Notak — 2027 Admissions Open (PG to Grade 5)',
    semesterCycle: 'Continuous',
    phase: 'Annual Campus Intake (Ali Town, Notak)',
    category: 'Admissions',
    targetPrograms: ['Playgroup', 'Montessori', 'Advanced Montessori', 'Pre-School', 'Nursery', 'Grade 1–5'],
    startDate: 'Open Now',
    endDate: 'Limited Seats Per Class',
    deadlineLabel: 'Regular: 08:00 AM–2:00 PM · Pre & Fri: 08:00 AM–12:00 PM',
    status: 'Active / Open',
    urgency: 'Active Window',
    badge: 'SCHOOL ADMISSIONS 2027',
    iconName: 'admission',
    description: 'Admissions open for Playgroup, Montessori, Advanced Montessori, Pre-School, Nursery, and Grade 1–5 at Ali Town, Notak. View our 8-page official Prospectus (PDF & 300 DPI JPG), Pre-Classes syllabus, and submit the Online Admission Form.',
    keyActionItems: [
      'Updated School Timings — Regular Classes: 08:00 AM – 2:00 PM | Pre-Classes & Friday: 08:00 AM – 12:00 PM.',
      'Transparent Fees: Admission Fee Rs. 5,000 | Monthly Tuition Rs. 1,500 | Term Exam Fee Rs. 500.',
      'Official Uniform: White shirt, black pant, green striped tie, black belt & shoes.',
      'Call / WhatsApp: 0345-1291610 / 0300-1291610 for campus visits and seat booking.'
    ],
    helplineHelpTopic: 'Educare Kids Grammar School Notak Admissions & Prospectus',
    isHighImpact: true
  },
  // ==================== ADMISSIONS ====================
  {
    id: 'cal-adm-aut-phase1',
    title: 'Autumn 2026 Admissions (Phase I: Matric & FA / I.Com)',
    semesterCycle: 'Autumn Semester',
    phase: 'Phase I (Matric / FA)',
    category: 'Admissions',
    targetPrograms: ['Matric (SSC)', 'FA / I.Com (HSSC)', 'Certificate Courses', 'Open Academy'],
    startDate: 'July 15, 2026',
    endDate: 'September 05, 2026',
    deadlineLabel: 'Sep 05, 2026 (Without Late Fee)',
    status: 'Closed / Archive',
    urgency: 'Standard',
    badge: 'PHASE I CONCLUDED',
    iconName: 'admission',
    description: 'Admissions for Matric General, Dars-e-Nizami, FA General, FA with Open Electives, and I.Com for Autumn 2026. Next intake (Spring 2027) closes 08-02-2027 (Fresh) and 15-02-2027 (Continuing CMS).',
    keyActionItems: [
      'Fresh applicants submit application at fmbp.aiou.edu.pk with scanned CNIC/B-Form and Middle/Matric Sanad.',
      'Continuing students enroll via CMS Portal (enrollment.aiou.edu.pk).',
      'Pay fee in ABL, MCB, Bank Alfalah, FWBL, NBP OR U-Paisa, EasyPaisa, JazzCash.',
      'Spring 2027 fresh admissions close 08-02-2027 (Continuing CMS: 15-02-2027).'
    ],
    officialPortalUrl: 'https://fmbp.aiou.edu.pk',
    officialPortalName: 'AIOU Fresh Admission Portal (FMBP)',
    helplineHelpTopic: 'Autumn Phase I Admission & Challan Verification',
    isHighImpact: false
  },
  {
    id: 'cal-adm-aut-phase2',
    title: 'Autumn 2026 Admissions (Phase II: BS, B.Ed, AD, MA/MSc, MPhil & PhD)',
    semesterCycle: 'Autumn Semester',
    phase: 'Phase II (Higher Education)',
    category: 'Admissions',
    targetPrograms: ['BS (4-Year)', 'B.Ed (1.5, 2.5, 4-Year)', 'Associate Degree (BA/B.Com)', 'Postgraduate Diplomas', 'M.Phil / MS', 'Ph.D.'],
    startDate: 'September 01, 2026',
    endDate: 'October 31, 2026',
    deadlineLabel: 'Closed Oct 31, 2026 (Spring 2027: 08 / 15 Feb)',
    status: 'Closed / Archive',
    urgency: 'Standard',
    badge: 'PHASE II CONCLUDED',
    iconName: 'admission',
    description: 'Autumn 2026 admission cycle for B.Ed, BS 4-Year, Associate Degrees, Postgraduate Diplomas, and M.Phil/Ph.D. Next cycle (Spring 2027) closes 08-02-2027 (Fresh) and 15-02-2027 (PhD/MPhil & Continuing).',
    keyActionItems: [
      'Enrolled Autumn 2026 students can now view course codes and tutor allocations on CMS.',
      'Verify fee confirmation status on enrollment.aiou.edu.pk.',
      'Spring 2027 fresh admissions close 08-02-2027 (PhD/MPhil/MS & Continuing: 15-02-2027; tests 22–25 Feb 2027).',
      'Educare Help Desk (03451291610) provides instant prospectus guidance and fee calculation.'
    ],
    officialPortalUrl: 'https://fmbp.aiou.edu.pk',
    officialPortalName: 'AIOU FMBP Portal',
    helplineHelpTopic: 'BS / B.Ed Autumn Phase II Admission Support',
    isHighImpact: false
  },
  {
    id: 'cal-adm-spr-phase1',
    title: 'Spring 2027 Admissions (Fresh: Matric, FA, AD, BS, BEd, PGD & Certificates)',
    semesterCycle: 'Spring Semester',
    phase: 'ODL, Face-to-Face & Overseas Fresh',
    category: 'Admissions',
    targetPrograms: ['Matric', 'FA', 'I.Com', 'FSc / ICS', 'BA / AD', 'BS / BBA', 'BEd', 'PGD / Certificates'],
    startDate: 'Open Now',
    endDate: '08-02-2027',
    deadlineLabel: 'Fresh Closing: 08-02-2027 (Cont. CMS: 15-02-2027)',
    status: 'Active / Open',
    urgency: 'Active Window',
    badge: 'SPRING 2027 OPEN',
    iconName: 'admission',
    description: 'Official AIOU Spring 2027 Admission Advertisement closing date for all Fresh Matric, Intermediate, AD, BS, BBA, BEd, PGD & Certificate programs is February 8, 2027. Continuing students enroll on CMS by February 15, 2027.',
    keyActionItems: [
      'Fresh applicants apply online at fmbp.aiou.edu.pk; continuing students enroll on CMS (enrollment.aiou.edu.pk) by 15-02-2027.',
      'Pay fee in ABL, MCB, Bank Alfalah, FWBL, NBP OR U-Paisa, EasyPaisa, JazzCash.',
      'BS programmes are open merit — no entry test or interview required.'
    ],
    officialPortalUrl: 'https://fmbp.aiou.edu.pk',
    officialPortalName: 'AIOU Fresh Admission Portal (FMBP)',
    helplineHelpTopic: 'Spring 2027 Admission & Challan Guidance',
    isHighImpact: true
  },
  {
    id: 'cal-adm-spr-phase2',
    title: 'Spring 2027 PhD, MPhil / MS / MSc (Hons) & Entry Test Schedule',
    semesterCycle: 'Spring Semester',
    phase: 'Research & Graduate Programs',
    category: 'Admissions',
    targetPrograms: ['PhD', 'MPhil / MS', 'MSc (Hons)', 'CoL MBA / MPA'],
    startDate: 'Open Now',
    endDate: '15-02-2027 (Tests 22–25 Feb)',
    deadlineLabel: 'Apply by 15-02-2027 · Tests 22–25 Feb 2027',
    status: 'Active / Open',
    urgency: 'Active Window',
    badge: 'TESTS 22–25 FEB',
    iconName: 'admission',
    description: 'Spring 2027 intake for PhD, MPhil/MS/MSc (Hons). Entry tests run at 09:00 AM across Islamabad, Multan, Quetta, Karachi & Gilgit: 22 Feb (Arabic & Islamic), 23 Feb (Social Sciences & Humanities), 24 Feb (Sciences), 25 Feb (Education).',
    keyActionItems: [
      'Submit online application & transcripts at fmbp.aiou.edu.pk by 15-02-2027.',
      'Entry Tests (09:00 AM): 22–25 Feb 2027. Only test-qualifying candidates are called for interview.'
    ],
    officialPortalUrl: 'https://fmbp.aiou.edu.pk',
    officialPortalName: 'AIOU Fresh Admission Portal (FMBP)',
    helplineHelpTopic: 'MS/M.Phil & Ph.D. Spring 2027 Guidance'
  },
  {
    id: 'cal-adm-bise-sargodha-2027',
    title: 'PBCC & Punjab Boards SSC (Matric) 1st Annual 2027 — Triple Fee Active',
    semesterCycle: 'Continuous',
    phase: 'Annual Board Admission (Starts 16-03-2027)',
    category: 'Admissions',
    targetPrograms: ['Matric (9th & 10th)', 'Intermediate (11th & 12th / FA/FSc/ICS/I.Com)'],
    startDate: 'December 29, 2026',
    endDate: 'January 11, 2027 (Triple Fee)',
    deadlineLabel: 'Single (Dec 21) & Double (Dec 28) Closed · Triple Active: Dec 29 – Jan 11',
    status: 'Active / Open',
    urgency: 'Critical Milestone',
    badge: 'PBCC TRIPLE FEE ACTIVE',
    iconName: 'admission',
    description: 'Per PBCC Notification No. SO(Boards)Meetings/PBCC/2026: Single Fee (Dec 21) and Double Fee (Dec 28) have closed. Triple Fee admission window is ACTIVE from Dec 29, 2026 to Jan 11, 2027 across all 9 Punjab BISEs for SSC 1st Annual Exam 2027 (starts 16-03-2027; Result 20-07-2027).',
    keyActionItems: [
      'Fee Schedule: Single (10-11 to 21-12 Closed) | Double (22-12 to 28-12 Closed) | Triple ACTIVE (29-12-2026 to 11-01-2027, +PKR 500/day from 12-01-2027).',
      'SSC Part-II (10th Class) Exam Commences: 16-03-2027 | SSC (10th) Result Declaration: 20-07-2027.',
      'Pay ONLY the linked challan downloaded with your Proofread Form at any UBL branch or via QR Scan & Pay (JazzCash, EasyPaisa, UBL Digital).',
      'Educare Help Desk (0345-1291610 / 0300-1291610) provides urgent form submission, proofread review, and challan verification.'
    ],
    officialPortalUrl: 'https://bisesargodha.edu.pk',
    officialPortalName: 'BISE Sargodha / PBCC Portal',
    helplineHelpTopic: 'PBCC & BISE Matric 2027 Triple Fee Urgent Submission',
    isHighImpact: true
  },
  {
    id: 'cal-hec-lat-attest-2027',
    title: 'HEC Online Registration (LAT / USAT / HAT) & Degree Attestation Window',
    semesterCycle: 'Continuous',
    phase: 'HEC Testing & E-Services',
    category: 'Enrollment & Fees',
    targetPrograms: ['LLB Applicants (LAT)', 'Undergraduate (USAT)', 'MS/MPhil/PhD (HAT)', 'Graduates'],
    startDate: 'December 2026',
    endDate: 'January 2027',
    deadlineLabel: 'Online Portal Active (etc.hec.gov.pk)',
    status: 'Active / Open',
    urgency: 'Active Window',
    badge: 'HEC REGISTRATION & ATTESTATION',
    iconName: 'fee',
    description: 'Higher Education Commission (HEC) online registrations for LAT, USAT, and HAT alongside online Degree Attestation & Foreign Equivalence verification on eservices.hec.gov.pk.',
    keyActionItems: [
      'Register on etc.hec.gov.pk for upcoming Law Admission Test (LAT) and USAT entrance cycles.',
      'Book urgent walk-in or TCS courier attestation slots on eservices.hec.gov.pk after verifying IBCC/board records.',
      'Verify HEC recognition status of BA/BSc/BS/B.Ed degrees before applying for PPSC/FPSC posts.'
    ],
    officialPortalUrl: 'https://eservices.hec.gov.pk',
    officialPortalName: 'HEC E-Services & ETC Portal',
    helplineHelpTopic: 'HEC Registration & Degree Attestation Support',
    isHighImpact: true
  },
  {
    id: 'cal-sed-hed-winter-2026',
    title: 'Punjab Education Dept (SED/HED): Winter Vacations, Timings & Postponement SOPs',
    semesterCycle: 'Continuous',
    phase: 'Winter Schedule 2026-27',
    category: 'Exam Forms & Dates',
    targetPrograms: ['Govt & Private Schools (SED)', 'Colleges & Universities (HED)', 'Board Candidates'],
    startDate: 'December 12, 2026',
    endDate: 'January 10, 2027',
    deadlineLabel: 'Winter Break ~Dec 20 – Jan 05 / Reschedule Alerts',
    status: 'Active / Open',
    urgency: 'Critical Milestone',
    badge: 'EDUCATION DEPT ALERT',
    iconName: 'calendar',
    description: 'Official Punjab School Education Department (SED) & Higher Education Department (HED) schedule covering winter timings, Dec 2026–Jan 2027 winter holidays, smog/fog precautions, and district exam/assessment rescheduling rules.',
    keyActionItems: [
      'Monitor District Education Authority (DEA) & SED official circulars for district-specific fog/smog timing adjustments or holidays.',
      'Board & university practical/theory exam postponements are ONLY valid when issued via official BISE/PBCC or Controller of Examinations press release.',
      'Private & public schools must follow official notification regarding winter break dates without unauthorized early closure.'
    ],
    officialPortalUrl: 'https://schools.punjab.gov.pk',
    officialPortalName: 'Punjab SED Official Portal',
    helplineHelpTopic: 'Education Dept Winter Schedule & Exam Postponement Check',
    isHighImpact: true
  },
  {
    id: 'cal-adm-overseas-2026',
    title: 'AIOU International & Overseas Pakistani Admissions (Worldwide Intake)',
    semesterCycle: 'Continuous',
    phase: 'Overseas Admissions',
    category: 'Admissions',
    targetPrograms: ['Matric', 'FA', 'I.Com', 'BS (4-Year)', 'B.Ed', 'Postgraduate'],
    startDate: 'Round-the-Year',
    endDate: 'Open Intake',
    deadlineLabel: 'Online Admission Portal Open 24/7',
    status: 'Active / Open',
    urgency: 'Active Window',
    badge: 'OVERSEAS PAKISTANIS',
    iconName: 'admission',
    description: 'Special online academic intake for Overseas Pakistanis living in UAE, Saudi Arabia, Kuwait, Qatar, Oman, Bahrain, USA, UK, and Europe with 100% online exams and online workshops.',
    keyActionItems: [
      'Register on AIOU Overseas Portal: overseas.aiou.edu.pk.',
      'Submit scanned passport copy, valid visa / Iqama, and academic certificates.',
      'Pay fee online using international credit/debit card (Visa / MasterCard).',
      'All assignments uploaded on LMS and examinations conducted through proctored online system.'
    ],
    officialPortalUrl: 'https://overseas.aiou.edu.pk',
    officialPortalName: 'AIOU Overseas Portal',
    helplineHelpTopic: 'Overseas Student Online Admission Guidance',
    isHighImpact: true
  },

  // ==================== ASSIGNMENT DEADLINES ====================
  {
    id: 'cal-ass-aut-mat-fa',
    title: 'Autumn Assignment Submission Deadlines (Matric & FA)',
    semesterCycle: 'Autumn Semester',
    phase: 'Assignment Cycle (School)',
    category: 'Assignment Deadlines',
    targetPrograms: ['Matric (SSC)', 'FA / I.Com (HSSC)'],
    startDate: 'October 15, 2026',
    endDate: 'December 20, 2026',
    deadlineLabel: 'Concluded Dec 20, 2026 (Verify Tutor Receipt)',
    status: 'Closed / Archive',
    urgency: 'Standard',
    badge: 'POSTAL WINDOW CLOSED',
    iconName: 'assignment',
    description: 'Matric and FA students must submit handwritten assignments directly by registered postal mail or courier to their allocated tutor address before the designated cutoff dates.',
    keyActionItems: [
      'Check allocated tutor name, phone number, and postal address on CMS (enrollment.aiou.edu.pk).',
      'Attach 3 copies of AIOU Assignment Cover Forms (Parat) with each handwritten assignment.',
      'Obtain and save postal courier tracking receipts as proof of timely submission.',
      'Educare Help Desk (03451291610) provides verified solved handwritten & printed keybooks.'
    ],
    officialPortalUrl: 'https://enrollment.aiou.edu.pk',
    officialPortalName: 'AIOU CMS Tutor Details',
    helplineHelpTopic: 'Matric / FA Solved Assignments & Tutor Tracking',
    isHighImpact: true
  },
  {
    id: 'cal-ass-aut-bed-bs',
    title: 'Autumn Assignment Upload Deadlines (BS, B.Ed, AD & Master)',
    semesterCycle: 'Autumn Semester',
    phase: 'LMS Submission Cycle',
    category: 'Assignment Deadlines',
    targetPrograms: ['BS (4-Year)', 'B.Ed (All Tracks)', 'Associate Degree', 'Postgraduate'],
    startDate: 'November 01, 2026',
    endDate: 'January 25, 2027',
    deadlineLabel: 'Ass #1: Dec 20, 2026 | Ass #2: Jan 25, 2027',
    status: 'Active / Open',
    urgency: 'Critical Milestone',
    badge: 'AAGHI LMS UPLOAD',
    iconName: 'assignment',
    description: 'All BS, B.Ed, and Master level students must type and upload assignments in single PDF format (file size strictly under 5MB) onto the AAGHI LMS portal before 11:59 PM of the respective deadline.',
    keyActionItems: [
      'Do NOT submit handwritten scans for BS/B.Ed unless instructed for mathematical/Urdu courses.',
      'Ensure single typed PDF file is uploaded in the correct course code slot.',
      'Confirm the submission status changes from "Draft" to "Submitted for Grading".',
      'Educare Help Desk provides 100% plagiarism-free typed solved assignments (8601, 8611, 8612, etc.).'
    ],
    officialPortalUrl: 'https://aaghi.aiou.edu.pk',
    officialPortalName: 'AAGHI LMS Portal',
    helplineHelpTopic: 'Typed B.Ed / BS Solved Assignments & LMS Upload',
    isHighImpact: true
  },
  {
    id: 'cal-ass-spr-bs-bed',
    title: 'Spring 2027 Assignment Upload Deadlines (BS, B.Ed & Postgraduate)',
    semesterCycle: 'Spring Semester',
    phase: 'Spring 2027 LMS Cycle',
    category: 'Assignment Deadlines',
    targetPrograms: ['BS', 'B.Ed', 'MA / MSc', 'Postgraduate'],
    startDate: 'May 01, 2027',
    endDate: 'August 15, 2027',
    deadlineLabel: 'Ass #1: June 30 | Ass #2: August 15, 2027',
    status: 'Upcoming',
    urgency: 'Upcoming',
    badge: 'SPRING 2027 ASSIGNMENTS',
    iconName: 'assignment',
    description: 'Spring 2027 semester assignment submission windows on AAGHI LMS for teacher education and professional degree programs.',
    keyActionItems: [
      'Check course syllabus question files on AIOU official website.',
      'Maintain continuous backup of all submitted assignment files.',
      'Tutor grading marks must appear on CMS before final examination date.'
    ],
    officialPortalUrl: 'https://aaghi.aiou.edu.pk',
    officialPortalName: 'AAGHI LMS Portal',
    helplineHelpTopic: 'Spring Solved Assignments Help'
  },

  // ==================== WORKSHOPS & LMS ====================
  {
    id: 'cal-wsp-aut-phase1',
    title: 'Autumn Mandatory Online Workshops (B.Ed, BS & Master on MS Teams)',
    semesterCycle: 'Autumn Semester',
    phase: 'Interactive Workshop Phase',
    category: 'Workshops & LMS',
    targetPrograms: ['B.Ed (1.5, 2.5, 4-Year)', 'BS (4-Year)', 'Associate Degree in Education', 'Master Level'],
    startDate: 'December 15, 2026',
    endDate: 'February 15, 2027',
    deadlineLabel: 'Active Weekly Batches (70%+ Attendance Req)',
    status: 'Active / Open',
    urgency: 'Critical Milestone',
    badge: 'ACTIVE NOW',
    iconName: 'workshop',
    description: 'Online interactive workshops conducted via Microsoft Teams integrated inside AAGHI LMS. Students must attend daily scheduled lectures for 6 days per course code.',
    keyActionItems: [
      'Minimum 70% online attendance is compulsory per course code; failing workshops results in course reappear.',
      'Login credentials: Username is StudentID@aiou.edu.pk, password provided via official SMS.',
      'If workshop schedule clashes or password fails, contact Regional Office or Educare Help Desk (03451291610) immediately.',
      'Quizzes are conducted during or immediately following the final workshop session.'
    ],
    officialPortalUrl: 'https://aaghi.aiou.edu.pk',
    officialPortalName: 'AAGHI LMS Workshop Desk',
    helplineHelpTopic: 'MS Teams Workshop Login & Clashing Resolution',
    isHighImpact: true
  },
  {
    id: 'cal-wsp-spr-phase',
    title: 'Spring 2027 Semester Online Workshop Batches (MS Teams)',
    semesterCycle: 'Spring Semester',
    phase: 'Spring 2027 Workshop Batches',
    category: 'Workshops & LMS',
    targetPrograms: ['B.Ed', 'BS', 'Postgraduate'],
    startDate: 'June 10, 2027',
    endDate: 'August 20, 2027',
    deadlineLabel: 'Weekly Batches June - August 2027',
    status: 'Upcoming',
    urgency: 'Standard',
    badge: 'SPRING 2027 WORKSHOPS',
    iconName: 'workshop',
    description: 'Spring 2027 workshop batches for all enrolled semester coursework and specialized teaching practice / research orientation components.',
    keyActionItems: [
      'Check individual student workshop schedule on AAGHI LMS portal.',
      'Join meeting exactly at scheduled time to record server-side attendance timestamps.'
    ],
    officialPortalUrl: 'https://aaghi.aiou.edu.pk',
    officialPortalName: 'AAGHI LMS Portal',
    helplineHelpTopic: 'Spring Workshop Attendance Verification'
  },

  // ==================== EXAM FORMS & DATES ====================
  {
    id: 'cal-exam-aut-phase1-mat-fa',
    title: 'Autumn Final Written Examinations (Phase I: Matric & FA / I.Com)',
    semesterCycle: 'Autumn Semester',
    phase: 'Phase I Final Exams',
    category: 'Exam Forms & Dates',
    targetPrograms: ['Matric (SSC)', 'FA / I.Com (HSSC)'],
    startDate: 'March 01, 2027',
    endDate: 'April 10, 2027',
    deadlineLabel: 'Roll No Slips Released: Mid February 2027',
    status: 'Upcoming',
    urgency: 'Upcoming',
    badge: 'EXAM PHASE I',
    iconName: 'exam',
    description: 'Final physical board examination across all designated AIOU examination centers for Matric and Intermediate programs.',
    keyActionItems: [
      'Download Web Roll Number Slip from CMS (enrollment.aiou.edu.pk) 10 days before exams.',
      'Carry original CNIC / B-Form along with the printed Roll Number Slip to the examination hall.',
      'Educare provides 5-year solved past papers and guess papers for top-tier scores.'
    ],
    officialPortalUrl: 'https://enrollment.aiou.edu.pk',
    officialPortalName: 'CMS Roll No Slip Portal',
    helplineHelpTopic: 'Matric / FA Roll Number Slip & Past Papers',
    isHighImpact: true
  },
  {
    id: 'cal-exam-aut-phase2-bs-bed',
    title: 'Autumn Final Written Examinations (Phase II: BS, B.Ed, AD & Master)',
    semesterCycle: 'Autumn Semester',
    phase: 'Phase II Final Exams',
    category: 'Exam Forms & Dates',
    targetPrograms: ['BS (4-Year)', 'B.Ed (All Tracks)', 'Associate Degree (BA/B.Com)', 'Master', 'M.Phil'],
    startDate: 'April 15, 2027',
    endDate: 'June 05, 2027',
    deadlineLabel: 'Roll No Slips Live: Early April 2027',
    status: 'Upcoming',
    urgency: 'Critical Milestone',
    badge: 'HIGHER ED EXAMS',
    iconName: 'exam',
    description: 'Final written subjective examinations for all University-level degrees. Standard 3-hour papers (attempt 5 questions out of 8, 20 marks each).',
    keyActionItems: [
      'Strict 35-Minute per question rule applies for optimal 5-question completion.',
      'Center change requests must be submitted to Controller Examinations at least 15 days before paper start.',
      'Pass criterion: 50% in written exam AND 50% in continuous assessment (assignments).',
      'Educare Help Desk (03451291610) provides compiled 5-year question banks & answer outlines.'
    ],
    officialPortalUrl: 'https://enrollment.aiou.edu.pk',
    officialPortalName: 'CMS Examination Portal',
    helplineHelpTopic: 'B.Ed & BS Exam Strategy & Solved Keybooks',
    isHighImpact: true
  },
  {
    id: 'cal-exam-spr-phase1-mat-fa',
    title: 'Spring 2026 Final Written Examinations (Phase I: Matric & FA)',
    semesterCycle: 'Spring Semester',
    phase: 'Spring Exam Phase I',
    category: 'Exam Forms & Dates',
    targetPrograms: ['Matric', 'FA', 'I.Com'],
    startDate: 'September 01, 2026',
    endDate: 'October 05, 2026',
    deadlineLabel: 'Concluded (Results Expected Late Dec 2026)',
    status: 'Closed / Archive',
    urgency: 'Standard',
    badge: 'EXAMS CONCLUDED',
    iconName: 'exam',
    description: 'Spring 2026 written exams for SSC and HSSC concluded across national examination centers. Result declarations expected late December 2026.',
    keyActionItems: [
      'Verify examination hall location and shift timing (Morning 08:30 AM / Evening 02:00 PM).',
      'Electronic gadgets and mobile phones are strictly prohibited in examination centers.'
    ],
    officialPortalUrl: 'https://enrollment.aiou.edu.pk',
    officialPortalName: 'CMS Portal',
    helplineHelpTopic: 'Exam Center Verification & Roll No Slip'
  },
  {
    id: 'cal-exam-spr-phase2-bs-bed',
    title: 'Spring Final Written Examinations (Phase II: BS, B.Ed & Master)',
    semesterCycle: 'Spring Semester',
    phase: 'Spring Exam Phase II',
    category: 'Exam Forms & Dates',
    targetPrograms: ['BS', 'B.Ed', 'BA / AD', 'Master'],
    startDate: 'October 15, 2026',
    endDate: 'December 05, 2026',
    deadlineLabel: 'Concluded Dec 05, 2026 (Results Expected Jan–Feb 2027)',
    status: 'Closed / Archive',
    urgency: 'Standard',
    badge: 'EXAMS CONCLUDED',
    iconName: 'exam',
    description: 'Final semester examinations for all Bachelor, Teacher Education, and Postgraduate candidates.',
    keyActionItems: [
      'Download roll number slip directly from CMS portal.',
      'Check assignment marks reflection on CMS prior to entering the exam hall.'
    ],
    officialPortalUrl: 'https://enrollment.aiou.edu.pk',
    officialPortalName: 'CMS Exam Desk',
    helplineHelpTopic: 'Spring BS / B.Ed Exam Preparation & Past Papers',
    isHighImpact: true
  },

  // ==================== RESULT DECLARATIONS ====================
  {
    id: 'cal-res-aut-mat-fa',
    title: 'Autumn Semester Result Declaration (Matric & FA)',
    semesterCycle: 'Autumn Semester',
    phase: 'Result & DMC Gazette',
    category: 'Result Declarations',
    targetPrograms: ['Matric (SSC)', 'FA / I.Com (HSSC)'],
    startDate: 'June 15, 2027',
    endDate: 'July 10, 2027',
    deadlineLabel: 'Expected: Mid June 2027',
    status: 'Upcoming',
    urgency: 'Upcoming',
    badge: 'RESULT GAZETTE',
    iconName: 'result',
    description: 'Official result announcement and composite DMC scorecard release on CMS portal for Matric and Intermediate programs.',
    keyActionItems: [
      'View individual result card with course-wise breakdown on CMS.',
      'Re-checking application window is open for 15 days following the result notification.',
      'Passing students receive provisional certificate (Sanad) by post within 60 days.'
    ],
    officialPortalUrl: 'https://enrollment.aiou.edu.pk',
    officialPortalName: 'AIOU Web Result Portal',
    helplineHelpTopic: 'Matric/FA Result Verification & Rechecking Forms'
  },
  {
    id: 'cal-res-aut-bs-bed',
    title: 'Autumn Semester Result Declaration (BS, B.Ed, AD & Master)',
    semesterCycle: 'Autumn Semester',
    phase: 'Higher Ed Results',
    category: 'Result Declarations',
    targetPrograms: ['BS (4-Year)', 'B.Ed (All Tracks)', 'Associate Degree', 'Master / PGD'],
    startDate: 'July 25, 2027',
    endDate: 'August 31, 2027',
    deadlineLabel: 'Expected: Late July / August 2027',
    status: 'Upcoming',
    urgency: 'Upcoming',
    badge: 'CMS TRANSCRIPT',
    iconName: 'result',
    description: 'Semester transcript compilation, GPA calculation, and complete degree completion status updates on CMS portal.',
    keyActionItems: [
      'Check combined assignment marks (30%) + exam marks (70%) on the unofficial transcript.',
      'Reappear / Again Reappear course codes can be registered in the subsequent enrollment cycle.',
      'Graduates can submit online Degree Tracking System (DTS) applications for fast-track degree issuance.',
      'Educare Help Desk (03451291610) provides assistance with degree issuance and HEC attestation guidance.'
    ],
    officialPortalUrl: 'https://enrollment.aiou.edu.pk',
    officialPortalName: 'AIOU CMS Portal',
    helplineHelpTopic: 'Transcript Verification & Degree Application',
    isHighImpact: true
  },
  {
    id: 'cal-res-spr-mat-fa',
    title: 'Spring 2026 Result Declared (Matric, Intermediate & Certificates — ODL & Overseas)',
    semesterCycle: 'Spring Semester',
    phase: 'Official Result Notice · Uploaded on CMS',
    category: 'Result Declarations',
    targetPrograms: ['Matric', 'FA / I.Com', 'Certificates'],
    startDate: 'Declared',
    endDate: 'Live on CMS',
    deadlineLabel: 'Declared & Uploaded on CMS Portal',
    status: 'Active / Open',
    urgency: 'Active Window',
    badge: 'LIVE ON CMS',
    iconName: 'result',
    description: 'Official Urdu result announcement confirms Spring 2026 results for all Matric, Intermediate & Certificate Programs (ODL & Overseas) are uploaded on student CMS portals.',
    keyActionItems: [
      'Log in to CMS (enrollment.aiou.edu.pk) → Academic Management → View Results.',
      'Also check general result inquiry at result.aiou.edu.pk.'
    ],
    officialPortalUrl: 'https://enrollment.aiou.edu.pk',
    officialPortalName: 'AIOU CMS Portal',
    helplineHelpTopic: 'Spring 2026 Result Verification & Scrutiny'
  },
  {
    id: 'cal-res-spr-bs-bed',
    title: 'Spring 2026 Results Declared (BS, BA/AD, PGD & MA/MSc — ODL & Overseas)',
    semesterCycle: 'Spring Semester',
    phase: 'Official Result Notices · Uploaded on CMS',
    category: 'Result Declarations',
    targetPrograms: ['BS (All Programs)', 'BA / Associate Degree', 'PGD', 'MA / MSc', 'B.Ed'],
    startDate: 'Declared',
    endDate: 'Live on CMS',
    deadlineLabel: 'Declared & Uploaded on CMS Portal',
    status: 'Active / Open',
    urgency: 'Active Window',
    badge: 'ALL 4 NOTICES LIVE',
    iconName: 'result',
    description: 'Official Urdu result announcements confirm Spring 2026 results for All BS Programs, PGD & MA/MSc Programs, and BA & Associate Degree Programs (ODL & Overseas) are live on CMS.',
    keyActionItems: [
      'Check combined assignment + exam marks inside CMS → Exam & Grades.',
      'View all 4 official Urdu result posters inside the AIOU Ads & Results Hub.',
      'M.Phil/MS & Ph.D. Autumn 2026 final exams run Feb 10–22, 2027 (results expected Mar 5, 2027).'
    ],
    officialPortalUrl: 'https://enrollment.aiou.edu.pk',
    officialPortalName: 'CMS Portal',
    helplineHelpTopic: 'Unofficial Web Transcript & DTS Support',
    isHighImpact: true
  },

  // ==================== ENROLLMENT & CONTINUOUS FEES ====================
  {
    id: 'cal-enr-cont-students',
    title: 'Continuing Student Semester Course Registration & Fee Challan',
    semesterCycle: 'Continuous',
    phase: 'All Continuing Batches',
    category: 'Enrollment & Fees',
    targetPrograms: ['Matric', 'FA', 'BA', 'BS', 'B.Ed', 'Master', 'MPhil', 'PhD'],
    startDate: 'Active Throughout Admission Periods',
    endDate: 'Aligned with Phase I / Phase II Deadlines',
    deadlineLabel: 'Must Enroll Before Late Fee Cutoff',
    status: 'Continuous',
    urgency: 'Critical Milestone',
    badge: 'CMS COURSE SELECTION',
    iconName: 'fee',
    description: 'All 2nd, 3rd, 4th, 5th, 6th, 7th, and 8th semester continuing students must login to CMS (Course Registration tile) to select subsequent semester course codes and generate digital fee challans.',
    keyActionItems: [
      'Go to enrollment.aiou.edu.pk → Course Registration → Student Enrollment.',
      'Select your next semester from the dropdown (e.g., 02, 03, 04) and add required compulsory/elective courses.',
      'Download fee invoice and pay via Mobile App (JazzCash/Easypaisa/Upaisa) using the 1Link Consumer ID.',
      'Educare Help Desk (03451291610) provides step-by-step guidance for failed challans or missed codes.'
    ],
    officialPortalUrl: 'https://enrollment.aiou.edu.pk',
    officialPortalName: 'CMS Course Enrollment',
    helplineHelpTopic: 'Continuing Course Enrollment & Challan Payment Help',
    isHighImpact: true
  },
  {
    id: 'cal-deg-verification-window',
    title: 'Fast-Track Degree Issuance & HEC Attestation Window',
    semesterCycle: 'Continuous',
    phase: 'All Graduates',
    category: 'Enrollment & Fees',
    targetPrograms: ['All Graduating Batches (BA, BS, B.Ed, MA, MPhil, PhD)'],
    startDate: 'Continuous Year-Round',
    endDate: 'Open 365 Days',
    deadlineLabel: 'Urgent: 7 Days | Normal: 45 Days',
    status: 'Continuous',
    urgency: 'Standard',
    badge: 'DEGREE TRACKING (DTS)',
    iconName: 'calendar',
    description: 'Graduating students can track, apply, and expedite urgent degree issuance, provisional certificates, and HEC equivalence certificates via the online Degree Tracking System (DTS).',
    keyActionItems: [
      'Verify that all semester assignments and exam marks are complete on the CMS transcript.',
      'Submit DTS online application with attested copies of Matric, Inter, and previous degree certificates.',
      'Educare Help Desk facilitates regional collection and courier dispatch verification across Pakistan.'
    ],
    officialPortalUrl: 'https://dts.aiou.edu.pk',
    officialPortalName: 'AIOU Degree Tracking System (DTS)',
    helplineHelpTopic: 'Degree Tracking & Urgent Certificate Dispatch',
    isHighImpact: true
  }
];

export const CALENDAR_CATEGORIES: CalendarCategory[] = [
  'All',
  'Admissions',
  'Assignment Deadlines',
  'Workshops & LMS',
  'Exam Forms & Dates',
  'Result Declarations',
  'Enrollment & Fees'
];

export const SEMESTER_CYCLES: SemesterCycle[] = [
  'All',
  'Autumn Semester',
  'Spring Semester',
  'Continuous'
];

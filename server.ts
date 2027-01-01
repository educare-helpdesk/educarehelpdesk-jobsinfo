import express from "express";
import fs from "fs";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import { STUDENT_RECORDS_SEED } from "./src/server/studentSeedData";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Security Guard: Never serve server source files, seed ledger data, compiled server bundles, sourcemaps, or sensitive configs over HTTP
app.use((req, res, next) => {
  let decoded = req.path || "";
  try {
    decoded = decodeURIComponent(decoded);
  } catch {
    return res.status(400).send("Bad Request");
  }
  const normalized = path.posix.normalize(decoded).toLowerCase();
  const fullUrlLower = (req.originalUrl || "").toLowerCase();

  const isSensitiveTarget =
    normalized === "/server.ts" ||
    normalized === "/server.cjs" ||
    normalized === "/server.cjs.map" ||
    normalized.startsWith("/src/server") ||
    normalized.startsWith("/server/") ||
    normalized.endsWith(".map") ||
    normalized.includes("studentseeddata") ||
    normalized.includes("/.env") ||
    normalized.includes("/.git") ||
    normalized === "/firestore.rules" ||
    normalized === "/firebase-blueprint.json" ||
    normalized === "/firebase-applet-config.json" ||
    normalized === "/package.json" ||
    normalized === "/package-lock.json" ||
    normalized === "/tsconfig.json" ||
    fullUrlLower.includes("studentseeddata") ||
    fullUrlLower.includes("/server.ts") ||
    fullUrlLower.includes("/server.cjs") ||
    fullUrlLower.includes("/src/server");

  if (isSensitiveTarget) {
    return res.status(404).send("Not Found");
  }
  next();
});

// Initialize Gemini Client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// Candidate models for graceful fallback during high demand spikes (503 / 429)
const CANDIDATE_MODELS = [
  "gemini-4-hydrogen",
  "gemini-3.5-flash-lite"
];

async function generateAiContentWithFallback(options: {
  contents: any;
  config?: any;
}) {
  let lastError: any = null;
  for (const model of CANDIDATE_MODELS) {
    try {
      const response = await ai.models.generateContent({
        model,
        contents: options.contents,
        config: options.config
      });
      return response;
    } catch (err: any) {
      lastError = err;
      const isTemporaryOrUnavailable =
        err?.status === 503 ||
        err?.status === 429 ||
        err?.status === 404 ||
        err?.error?.code === 503 ||
        err?.error?.code === 429 ||
        err?.error?.code === 404 ||
        err?.message?.includes('503') ||
        err?.message?.includes('high demand') ||
        err?.message?.includes('UNAVAILABLE') ||
        err?.message?.includes('NOT_FOUND') ||
        err?.message?.includes('quota');

      if (isTemporaryOrUnavailable) {
        // Try next candidate model silently
        continue;
      }
      throw err;
    }
  }
  throw lastError;
}

// Health check route
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    app: "Educare Help Desk - Allama Iqbal Open University Portal",
    contact: "03451291610",
    time: new Date().toISOString()
  });
});

// Owner-Only Authenticated Seed Route for Students Detail AIOU Sheet
const AUTHORIZED_OWNER_EMAIL = "knusrat28@gmail.com";

function getFirebaseWebApiKey(): string {
  try {
    const cfgPath = path.join(process.cwd(), "firebase-applet-config.json");
    if (fs.existsSync(cfgPath)) {
      const parsed = JSON.parse(fs.readFileSync(cfgPath, "utf8"));
      return parsed.apiKey || "";
    }
  } catch (err) {
    console.warn("Could not read firebase-applet-config.json:", err);
  }
  return "";
}

app.get("/api/owner/student-sheet-seed", async (req, res) => {
  const authHeader = req.headers.authorization || "";
  if (!authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Owner authentication required." });
  }

  const idToken = authHeader.slice(7).trim();
  if (!idToken) {
    return res.status(401).json({ error: "Invalid authorization token." });
  }

  const apiKey = getFirebaseWebApiKey();
  if (!apiKey) {
    return res.status(500).json({ error: "Firebase project configuration unavailable." });
  }

  try {
    const lookupRes = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken }),
      }
    );

    if (!lookupRes.ok) {
      return res.status(401).json({ error: "Invalid or expired Firebase session token." });
    }

    const lookupData = (await lookupRes.json()) as {
      users?: Array<{ localId?: string; email?: string; emailVerified?: boolean }>;
    };
    const user = lookupData?.users?.[0];

    if (!user || !user.emailVerified || user.email?.toLowerCase() !== AUTHORIZED_OWNER_EMAIL.toLowerCase()) {
      return res.status(403).json({ error: "Forbidden: Only the verified portal owner may access student ledger records." });
    }

    res.setHeader("Cache-Control", "no-store, private");
    return res.json({
      success: true,
      ownerEmail: user.email,
      ownerUid: user.localId,
      records: STUDENT_RECORDS_SEED,
    });
  } catch (err) {
    console.error("Owner seed verification error:", err);
    return res.status(500).json({ error: "Failed to verify owner session." });
  }
});

// Inquiry Submission Endpoint
app.post("/api/inquiry", (req, res) => {
  const { studentName, phone, programLevel, courseCode, serviceNeeded, message } = req.body || {};
  
  if (!studentName || !phone) {
    return res.status(400).json({ error: "Student name and phone number are required." });
  }

  const text = `Hello Educare Help Desk (03451291610),\nMy name is ${studentName}.\nPhone: ${phone}\nProgram: ${programLevel || 'General'}\nCourse Code: ${courseCode || 'N/A'}\nService Needed: ${serviceNeeded || 'General Help'}\nMessage: ${message || 'I need help regarding AIOU.'}`;
  const whatsappUrl = `https://wa.me/923451291610?text=${encodeURIComponent(text)}`;

  return res.json({
    success: true,
    message: "Inquiry received successfully! Redirecting to Educare WhatsApp desk.",
    whatsappUrl,
    inquiryData: { studentName, phone, programLevel, courseCode, serviceNeeded, message }
  });
});

// Fallback curated news & education alerts when search quota is reached (Updated: Dec 31, 2026)
const FALLBACK_AIOU_NEWS = [
  {
    id: 'alert-ekgs-notak-2027',
    headline: 'Educare Kids Grammar School Notak: 2027 Admissions, Prospectus & Online Form Open',
    category: 'Admission',
    tagText: 'SCHOOL ADMISSIONS 2027',
    date: 'Open for 2027 Session',
    detail: 'Playgroup to Grade 5 at Ali Town, Notak. Updated Timings — Regular: 08:00 AM–2:00 PM | Pre-Classes & Friday: 08:00 AM–12:00 PM. Call / WhatsApp: 0345-1291610 / 0300-1291610.',
    isUrgent: true,
    actionTab: 'school-system',
    linkUrl: 'https://educarekids.notak.pk'
  },
  {
    id: 'alert-pbcc-matric-2027',
    headline: 'PBCC & BISEs Matric 2027: Triple Fee Dec 29 – Jan 11 • Exam Mar 16 • Result Jul 20',
    category: 'PBCC',
    tagText: 'PBCC TRIPLE FEE ACTIVE',
    date: 'Dec 29, 2026 – Jan 11, 2027',
    detail: 'Per PBCC Notification No. SO(Boards)Meetings/PBCC/2026: Single Fee (Dec 21) and Double Fee (Dec 28) closed. Triple Fee runs Dec 29, 2026 – Jan 11, 2027 across all 9 Punjab BISEs (Sargodha, Lahore, Rawalpindi, Faisalabad, Multan, Gujranwala, Bahawalpur, DG Khan, Sahiwal). SSC Exam starts March 16, 2027 & 10th Result declares July 20, 2027.',
    isUrgent: true,
    actionTab: 'bise-sargodha',
    linkUrl: 'https://www.bisesargodha.edu.pk'
  },
  {
    id: 'alert-postpone-sed-winter',
    headline: 'Education Dept (SED/HED): Winter Vacations, Timings & Exam Reschedule Alert',
    category: 'Postpone',
    tagText: 'POSTPONE & WEATHER ALERT',
    date: 'Dec 2026 – Jan 2027',
    detail: 'Punjab School Education Department (SED) & HED issued Dec 2026–Jan 2027 winter timing, smog/fog precaution, and winter vacation directives. Any district-level exam or practical postponement is notified officially by BISE Controllers / SED.',
    isUrgent: true,
    actionTab: 'academic-updates',
    linkUrl: 'https://schools.punjab.gov.pk'
  },
  {
    id: 'alert-hec-reg-attest',
    headline: 'HEC Online Registration (LAT / USAT / HAT) & Degree Attestation Schedule Open',
    category: 'HEC',
    tagText: 'HEC ONLINE REGISTRATION',
    date: 'Dec 2026 – Jan 2027',
    detail: 'Higher Education Commission (HEC) opens online registration for LAT, USAT & HAT on etc.hec.gov.pk alongside priority walk-in & courier Degree Attestation appointments on eservices.hec.gov.pk.',
    isUrgent: true,
    actionTab: 'academic-updates',
    linkUrl: 'https://etc.hec.gov.pk'
  },
  {
    id: 'alert-aiou-exams-dec',
    headline: 'AIOU Spring 2027 Open — Fresh: 08-02-2027 · PhD/MPhil & CMS: 15-02-2027',
    category: 'Admission',
    tagText: 'AIOU SPRING 2027',
    date: 'Closing 08 / 15 Feb 2027',
    detail: 'Allama Iqbal Open University Spring 2027 admissions (Matric to PhD) are open! Fresh apply online at fmbp.aiou.edu.pk (Closing 08-02-2027; PhD/MPhil/MS 15-02-2027, Entry Tests 22–25 Feb at 09:00 AM). Continuing students enroll on CMS by 15-02-2027.',
    isUrgent: true,
    actionTab: 'aiou-hub',
    linkUrl: 'https://fmbp.aiou.edu.pk'
  },
  {
    id: 'alert-results-gazette',
    headline: 'AIOU Spring 2026 Results Live: BS, Matric/FA/Cert, PGD/MA-MSc & BA/AD',
    category: 'Result',
    tagText: '4 NOTICES LIVE',
    date: 'Live on CMS Portal',
    detail: 'All 4 official Urdu result notices confirm Spring 2026 results for BS, Matric/Intermediate/Certificate, PGD & MA/MSc, and BA/Associate Degree programs (ODL & Overseas) are uploaded on CMS (enrollment.aiou.edu.pk).',
    isUrgent: true,
    actionTab: 'aiou-hub',
    linkUrl: 'https://enrollment.aiou.edu.pk'
  },
  {
    id: 'alert-online-reg-2027',
    headline: 'Online Registration: PBCC 9th/11th Late Returns, HSSC 2027 & AIOU Tutor E-Reg',
    category: 'Registration',
    tagText: 'ONLINE REGISTRATION',
    date: 'Dec 2026 – Jan 2027',
    detail: 'Online registration windows are active for PBCC/BISE Class 9 & 11 late registration returns, Inter Annual 2027 preparatory schedules, and AIOU Tutor E-Registration (tutor.aiou.edu.pk).',
    isUrgent: true,
    actionTab: 'academic-updates',
    linkUrl: 'https://tutor.aiou.edu.pk'
  },
  {
    id: 'alert-assign-lms',
    headline: 'AIOU Assignment #2 LMS Uploads Active (till Jan 25, 2027) & MS Teams Workshops Live',
    category: 'Deadline',
    tagText: 'ASSIGNMENTS & LMS',
    date: 'Active – Jan 25, 2027',
    detail: 'BS/B.Ed/Master typed PDF Assignment #2 uploads on AAGHI LMS run through Jan 25, 2027 (Matric/FA postal window concluded Dec 20, 2026). Maintain 70%+ online MS Teams workshop attendance.',
    isUrgent: true,
    actionTab: 'solved-assignments',
    linkUrl: 'https://aaghi.aiou.edu.pk'
  }
];

// Rich Fallback Academic Updates for AIOU, PBCC, HEC, Education Dept, Exams, Results & Postponement Alerts (Updated: Dec 31, 2026)
const FALLBACK_ACADEMIC_UPDATES = [
  {
    id: 'acad-ekgs-notak-2027',
    title: 'Educare Kids Grammar School Notak: 2027 Admissions, Prospectus & Updated Timings',
    category: 'Admissions',
    badge: 'SCHOOL ADMISSIONS 2027',
    badgeType: 'new',
    publishedDate: 'December 31, 2026',
    source: 'Educare Kids Grammar School Notak (Ali Town, Notak)',
    summary: 'Admissions open for Playgroup, Montessori, Advanced Montessori, Pre-School, Nursery & Grade 1–5. Download our colorful 8-page Official Prospectus (PDF & 300 DPI JPG), explore the Pre-Classes syllabus & campus gallery, or submit the Online Admission Form directly.',
    keyHighlights: [
      'Updated School Timings — Regular Classes: 08:00 AM–2:00 PM | Pre-Classes & Friday: 08:00 AM–12:00 PM.',
      'Fee Structure: Admission Fee Rs. 5,000 | Monthly Tuition Rs. 1,500 | Examination Fee Rs. 500.',
      'Official Uniform: White shirt, black pant, green striped tie, black belt & shoes.',
      'Helplines: 0345-1291610 / 0300-1291610 · Ali Town, Notak.'
    ],
    actionLabel: 'Open School & Prospectus',
    actionUrl: 'https://educarekids.notak.pk',
    actionTab: 'school-system',
    isUrgent: true,
    tags: ['Educare Kids School', 'Admissions 2027', 'Prospectus', 'Notak', 'Timings'],
    groundingSources: []
  },
  {
    id: 'acad-pbcc-matric-2027',
    title: 'PBCC Schedule Update: SSC (9th/10th) Annual 2027 — Triple Fee ACTIVE (Jan 11 Cutoff)',
    category: 'BISE & Punjab Boards',
    badge: 'TRIPLE FEE ACTIVE',
    badgeType: 'urgent',
    publishedDate: 'December 31, 2026',
    source: 'PBCC (No. SO(Boards)Meetings/PBCC/2026) & BISE Sargodha',
    summary: 'Single Fee (Dec 21) and Double Fee (Dec 28) have closed. Triple Fee admission window for SSC (9th & 10th) 1st Annual Examination 2027 is ACTIVE from Dec 29, 2026 to Jan 11, 2027 across all 9 Punjab Boards (+PKR 500/day fine from Jan 12). Exams commence 16-03-2027 and Result declares 20-07-2027.',
    keyHighlights: [
      'Fee Timeline: Single (Closed 21-12-2026), Double (Closed 28-12-2026), Triple ACTIVE (29-12-2026 to 11-01-2027, +PKR 500/day from 12-01-2027).',
      'Commencement of SSC Part-II (10th Class) 1st Annual Exam 2027: 16-03-2027 · Declaration of SSC (10th Class) Result: 20-07-2027.',
      'Pay ONLY the linked challan generated with your Proofread Form via UBL or QR Scan & Pay (JazzCash, EasyPaisa, UBL Digital).',
      'Educare Help Desk (0345-1291610 / 0300-1291610) assists with urgent triple-fee submissions.'
    ],
    actionLabel: 'Open BISE & PBCC Portal',
    actionUrl: 'https://www.bisesargodha.edu.pk',
    actionTab: 'bise-sargodha',
    isUrgent: true,
    tags: ['PBCC', 'BISE Sargodha', 'Matric 2027', 'Triple Fee Active', 'Result Date'],
    groundingSources: [
      { title: 'BISE Sargodha Official Portal', uri: 'https://www.bisesargodha.edu.pk' },
      { title: 'Punjab Boards Committee of Chairmen', uri: 'https://pbcc.punjab.gov.pk' }
    ]
  },
  {
    id: 'acad-postpone-winter-alert',
    title: 'Alert: Education Dept Winter Schedule, Smog Advisories & Exam Postponement SOPs',
    category: 'Postponed & Alerts',
    badge: 'POSTPONE & SCHEDULE ALERT',
    badgeType: 'urgent',
    publishedDate: 'December 31, 2026',
    source: 'Punjab School & Higher Education Departments (SED / HED)',
    summary: 'Official winter schedule and postponement verification advisory for Dec 2026 – Jan 2027: Punjab SED and HED enforce winter school timings, smog/fog protective restrictions, and winter break circulars. Students are advised to verify any district-level test postponement or revised practical dates strictly from official BISE/SED notifications rather than unverified social media rumors.',
    keyHighlights: [
      'Winter Vacations & Timings: Follow official SED/HED district circulars (Dec 20, 2026 – early Jan 2027 window).',
      'Exam Postponement Policy: If weather, dense fog, or public holidays affect any paper, BISE/AIOU Controllers issue a revised Date Sheet & Roll No Slip notice.',
      'Practical / Internal Assessment reschedules are announced at center/tehsil level via board portals.',
      'Confirm authentic postponement alerts on Educare Help Desk (03451291610) before skipping any exam.'
    ],
    actionLabel: 'Check Official Portal Alerts',
    actionUrl: 'https://schools.punjab.gov.pk',
    actionTab: 'academic-calendar',
    isUrgent: true,
    tags: ['Postpone', 'Alert', 'Winter Vacations', 'Education Dept', 'SED Punjab', 'Schedule'],
    groundingSources: [
      { title: 'School Education Department Punjab', uri: 'https://schools.punjab.gov.pk' },
      { title: 'Higher Education Department Punjab', uri: 'https://hed.punjab.gov.pk' }
    ]
  },
  {
    id: 'acad-hec-reg-attest-2027',
    title: 'HEC Online Registration (LAT / USAT / HAT) & E-Services Degree Attestation Alert',
    category: 'HEC & Policies',
    badge: 'HEC REGISTRATION & ATTEST',
    badgeType: 'urgent',
    publishedDate: 'December 2026',
    source: 'Higher Education Commission (HEC) Pakistan',
    summary: 'HEC Pakistan Education Testing Council (ETC) has opened online registration windows for upcoming LAT (Law Admission Test), USAT (Undergraduate Studies Admission Test), and HAT sessions, alongside expedited Online Degree Attestation & Equivalence processing at eservices.hec.gov.pk.',
    keyHighlights: [
      'Register online at etc.hec.gov.pk for LAT (5-year LLB mandatory test) and USAT/HAT schedules.',
      'Submit degree attestation & foreign/2-year BA-BSc equivalence requests via eservices.hec.gov.pk (walk-in urgent or TCS courier mode).',
      'All AIOU degrees (BA/AD, BS, B.Ed, M.Phil, Ph.D) remain 100% recognized and accredited by HEC & NACTE.',
      'Educare Help Desk (03451291610) helps prepare IBCC + HEC attestation document checklists.'
    ],
    actionLabel: 'HEC E-Services & ETC Portal',
    actionUrl: 'https://eservices.hec.gov.pk',
    actionTab: 'portals',
    isUrgent: true,
    tags: ['HEC Pakistan', 'Online Registration', 'LAT', 'USAT', 'Degree Attestation', 'Equivalence'],
    groundingSources: [
      { title: 'HEC E-Services Degree Attestation', uri: 'https://eservices.hec.gov.pk' },
      { title: 'HEC Education Testing Council (ETC)', uri: 'https://etc.hec.gov.pk' }
    ]
  },
  {
    id: 'acad-online-registration-hub',
    title: 'Online Registration Roundup: PBCC 9th/11th Returns, AIOU Tutor E-Reg & Spring 2027',
    category: 'Online Registration',
    badge: 'REGISTRATION OPEN',
    badgeType: 'new',
    publishedDate: 'Dec 2026 – Jan 2027',
    source: 'PBCC Boards, AIOU Regional Services & Punjab HED',
    summary: 'Multiple official online registration portals are active for students, private candidates, and teachers: Punjab BISEs 9th/11th late registration returns & Matric 2027 admission forms, AIOU Part-Time Tutor / Resource Person e-registration, and CM Honhaar / Free Laptop merit portals.',
    keyHighlights: [
      'PBCC / BISE Online Admission & Registration: Single & Double Fee closed; submit Matric 2027 forms under Triple Fee until January 11, 2027.',
      'AIOU Tutor Portal (tutor.aiou.edu.pk): Register as Course Tutor / Aaghi Workshop Resource Person using CNIC and PKR 1,000 1Link challan.',
      'AIOU Spring 2027 Online Admissions (Matric to PhD): Fresh apply at fmbp.aiou.edu.pk by 08-02-2027 (PhD/MPhil & Continuing CMS by 15-02-2027).',
      'HEC ETC & University BS 4-Year Spring admission registrations active across public sector campuses.'
    ],
    actionLabel: 'Open AIOU & Board Registration',
    actionUrl: 'https://fmbp.aiou.edu.pk',
    actionTab: 'academic-calendar',
    isUrgent: true,
    tags: ['Online Registration', 'PBCC', 'AIOU Tutor', 'Admissions', 'Spring 2027'],
    groundingSources: [
      { title: 'AIOU Fresh Admissions (FMBP)', uri: 'https://fmbp.aiou.edu.pk' },
      { title: 'AIOU Aaghi Tutor Registration', uri: 'https://tutor.aiou.edu.pk' }
    ]
  },
  {
    id: 'acad-edu-dept-sed-hed',
    title: 'Punjab Education Dept (SED & HED): e-Transfer SIS, Educators & College Circulars',
    category: 'Education Dept (SED/HED)',
    badge: 'EDUCATION DEPT',
    badgeType: 'verified',
    publishedDate: 'December 2026',
    source: 'School Education Dept & Higher Education Dept Punjab',
    summary: 'School Education Department (SED) and Higher Education Department (HED) Punjab have issued updated circulars covering School Information System (SIS) e-Transfer rounds, PPSC Educator (BS-14/16) & College Lecturer (BS-17) recruitment updates, and PEF QAT 2026-27 school quality testing schedules.',
    keyHighlights: [
      'All school teacher transfers (Wedlock, Hardship, Mutual, Open Merit) run strictly via SIS Punjab mobile portal.',
      'HED Punjab Zero-Fee Vouchers & Honhaar Scholarship compliance directives enforced across 68 public universities & 131 colleges.',
      'General age relaxation (5 Years Male, 8 Years Female) remains active for SED/HED & PPSC vacancies.',
      'View full Punjab Education Dept Gazette Notifications inside the Educare Jobs & Notifications tab.'
    ],
    actionLabel: 'View Education Dept Notices',
    actionUrl: 'https://schools.punjab.gov.pk',
    actionTab: 'jobs',
    isUrgent: false,
    tags: ['Education Dept', 'SED Punjab', 'HED Punjab', 'SIS e-Transfer', 'Educators'],
    groundingSources: [
      { title: 'School Education Department Punjab', uri: 'https://schools.punjab.gov.pk' },
      { title: 'Higher Education Department Punjab', uri: 'https://hed.punjab.gov.pk' }
    ]
  },
  {
    id: 'acad-up-1',
    title: 'AIOU Semester Examination Date Sheets & Roll No Slips Issued on CMS',
    category: 'Exams & Date Sheets',
    badge: 'EXAMS & DATE SHEET',
    badgeType: 'urgent',
    publishedDate: 'December 2026',
    source: 'AIOU Examination Department (aiou.edu.pk)',
    summary: 'Allama Iqbal Open University has issued semester examination schedules, date sheets, and Roll Number Slips for BA/Associate Degree, BS 4-Year, and B.Ed programs on student CMS portals across all regional campuses.',
    keyHighlights: [
      'Download Roll Number Slips from student CMS portal (enrollment.aiou.edu.pk) under "Examinations & Grades".',
      'Original CNIC / B-Form and printed Roll Number Slip are strictly mandatory at exam centers.',
      'Morning shift timings: 08:30 AM to 11:30 AM; Afternoon shift: 02:00 PM to 05:00 PM.',
      'Educare Help Desk (03451291610) provides instant roll number slip retrieval & past paper support.'
    ],
    actionLabel: 'Check Roll Number Slip on CMS',
    actionUrl: 'https://enrollment.aiou.edu.pk',
    actionTab: 'exam-countdown',
    isUrgent: true,
    tags: ['AIOU Exam', 'Date Sheet', 'Roll No Slip', 'CMS Portal', 'Schedule'],
    groundingSources: [
      { title: 'AIOU Official Examination Directorate', uri: 'https://aiou.edu.pk' },
      { title: 'AIOU Official Facebook Page', uri: 'https://web.facebook.com/AIOU.OfficialAccount' },
      { title: 'AIOU CMS Student Enrollment Portal', uri: 'https://enrollment.aiou.edu.pk' }
    ]
  },
  {
    id: 'acad-up-5',
    title: 'AIOU Spring 2026 Results Declared (BS, Matric/FA/Cert, PGD/MA-MSc & BA/AD)',
    category: 'Results & Gazettes',
    badge: '4 NOTICES LIVE',
    badgeType: 'verified',
    publishedDate: 'Live on CMS Portal',
    source: 'Controller of Examinations (AIOU Islamabad)',
    summary: 'Official Urdu result posters confirm Spring 2026 results for All BS Programs, All Matric/Intermediate/Certificate Programs, PGD & MA/MSc Programs, and BA & Associate Degree Programs (ODL & Overseas) have been uploaded to student CMS portals.',
    keyHighlights: [
      'Log in to CMS (enrollment.aiou.edu.pk) → Academic Management → View Results to download provisional transcripts.',
      'All 4 official Urdu result announcement posters are viewable & downloadable inside the AIOU Hub.',
      'M.Phil/MS & Ph.D. Autumn 2026 final exams run Feb 10–22, 2027 (results expected Mar 5, 2027).',
      'AIOU Helpline: (051) 111 112 468 | Educare Help Desk: 03451291610.'
    ],
    actionLabel: 'Open All 4 Result Posters',
    actionUrl: 'https://enrollment.aiou.edu.pk',
    actionTab: 'aiou-hub',
    isUrgent: true,
    tags: ['Result', 'Spring 2026', 'CMS Portal', 'All Programs', 'Urdu Posters'],
    groundingSources: [
      { title: 'AIOU CMS Portal', uri: 'https://enrollment.aiou.edu.pk' },
      { title: 'AIOU General Result Portal', uri: 'https://result.aiou.edu.pk' },
      { title: 'AIOU Official Facebook Page', uri: 'https://web.facebook.com/AIOU.OfficialAccount' }
    ]
  },
  {
    id: 'acad-up-2',
    title: 'AIOU Spring 2027 Official Admission Advertisement (Fresh: 08-02-2027 · PhD/MPhil & CMS: 15-02-2027)',
    category: 'Admissions',
    badge: 'SPRING 2027 OPEN',
    badgeType: 'verified',
    publishedDate: 'Semester Spring 2027',
    source: 'AIOU Director Admissions · adms@aiou.edu.pk · (051) 111 112 468',
    summary: 'Allama Iqbal Open University invites applications from Matric to PhD level for Semester Spring 2027 (ODL, Face-to-Face & Overseas). Fresh students close 08-02-2027; PhD/MPhil/MS & Continuing Students close 15-02-2027. Entry tests: 22–25 Feb 2027 at 09:00 AM.',
    keyHighlights: [
      'Apply Online (Fresh Students): fmbp.aiou.edu.pk | Continuing Students (CMS): enrollment.aiou.edu.pk.',
      'Fee deposit: ABL, MCB, Bank Alfalah, FWBL & NBP OR U-Paisa, EasyPaisa, JazzCash.',
      'PhD & MPhil/MS Entry Tests (09:00 AM): 22 Feb Arabic & Islamic, 23 Feb Social Sciences, 24 Feb Sciences, 25 Feb Education.',
      'Overseas Students: overseas@aiou.edu.pk | Ph: +92519572495.'
    ],
    actionLabel: 'Apply Online (Fresh)',
    actionUrl: 'https://fmbp.aiou.edu.pk',
    actionTab: 'aiou-hub',
    isUrgent: true,
    tags: ['Admissions 2027', 'Spring 2027', 'fmbp.aiou.edu.pk', 'Matric to PhD', 'Entry Test'],
    groundingSources: [
      { title: 'AIOU Fresh Admissions (FMBP)', uri: 'https://fmbp.aiou.edu.pk' },
      { title: 'AIOU Continuing Students (CMS)', uri: 'https://enrollment.aiou.edu.pk' },
      { title: 'AIOU Official Website', uri: 'https://aiou.edu.pk' }
    ]
  },
  {
    id: 'acad-up-3',
    title: 'Aaghi LMS Online Workshop Schedule & Mandatory 70% Attendance Alert',
    category: 'LMS & Workshops',
    badge: 'LMS WORKSHOP',
    badgeType: 'new',
    publishedDate: 'Dec 2026 – Feb 2027',
    source: 'AIOU Computer & ICT Directorate',
    summary: 'Online workshop batches for B.Ed, BS, MA Education, and M.Sc programs are actively running on Aaghi LMS integrated with Microsoft Teams. Students must attend their 6-day scheduled sessions and complete workshop quizzes.',
    keyHighlights: [
      'A minimum of 70% attendance in MS Teams sessions is compulsory to clear the workshop component.',
      'Workshop passwords are SMS-dispatched and linked with @aiou.edu.pk Microsoft 365 credentials.',
      'Check daily batch timings and quiz deadlines inside Aaghi LMS under "Workshop Schedule".',
      'Need login troubleshooting? Contact Educare Help Desk at 03451291610.'
    ],
    actionLabel: 'Open Aaghi LMS Portal',
    actionUrl: 'https://aaghi.aiou.edu.pk',
    actionTab: 'portals',
    isUrgent: false,
    tags: ['Aaghi LMS', 'Microsoft Teams', 'B.Ed Workshop', 'Schedule'],
    groundingSources: [
      { title: 'Aaghi LMS Workshop Portal', uri: 'https://aaghi.aiou.edu.pk' },
      { title: 'AIOU Workshop Schedule Verification', uri: 'https://aiou.edu.pk' }
    ]
  },
  {
    id: 'acad-up-4',
    title: 'Autumn Assignment #2 LMS Uploads Active (through Jan 25, 2027) & Tutor Directory',
    category: 'Tutors & Assignments',
    badge: 'LMS DEADLINE ACTIVE',
    badgeType: 'urgent',
    publishedDate: 'Dec 2026 – Jan 2027',
    source: 'AIOU Assignment Section',
    summary: 'Tutor allocations are live on CMS. BS, B.Ed, and Master students must upload typed PDF Assignment #2 files on AAGHI LMS through January 25, 2027 (Matric/FA postal dispatch window concluded December 20, 2026).',
    keyHighlights: [
      'Upload typed PDF files strictly under 5MB on Aaghi LMS and confirm status shows "Submitted for Grading".',
      'Check tutor postal addresses and contact numbers under "Tutor Information" on CMS.',
      'Always keep courier dispatch slips for manual Matric/FA submissions.',
      'Educare Help Desk (03451291610) provides verified solved assignments and keybooks.'
    ],
    actionLabel: 'Get Solved Assignments',
    actionUrl: 'https://aaghi.aiou.edu.pk',
    actionTab: 'solved-assignments',
    isUrgent: true,
    tags: ['Solved Assignments', 'Tutor Allocation', 'LMS Upload', 'Deadline'],
    groundingSources: [
      { title: 'AIOU Assignment Schedule & Tutor Portal', uri: 'https://aiou.edu.pk' },
      { title: 'CMS Tutor Allocation Directory', uri: 'https://enrollment.aiou.edu.pk' }
    ]
  }
];

// In-memory academic updates cache (10 minutes)
let academicUpdatesCache: {
  [key: string]: {
    data: any;
    timestamp: number;
  };
} = {};

// In-memory news cache (15 minutes)
let newsCache: {
  alerts: any[];
  searchSources: any[];
  timestamp: number;
} | null = null;

const CACHE_DURATION_MS = 15 * 60 * 1000;

// Gemini AI Assignment Solver & Study Assistant Route
app.post("/api/ai/solve", async (req, res) => {
  try {
    const { prompt, courseCode, programLevel, mode } = req.body || {};

    if (!prompt) {
      return res.status(400).json({ error: "Prompt / question is required." });
    }

    const systemInstruction = `You are the Expert Educational Tutor and Academic Counselor for Educare Help Desk (03451291610), specializing in Allama Iqbal Open University (AIOU) curriculum from Matric to PhD level.
Your goal is to provide accurate, well-structured, student-friendly, and comprehensive answers for AIOU assignments, past paper questions, course material explanations, and admission guidance.

Guidelines:
1. Provide structured, step-by-step answers suitable for AIOU assignment standards. Use bold headings, bullet points, numbered lists, and clear examples.
2. If asked about course codes (e.g. 8601, 8611, 247, 1423, 411, 5401), reference the specific subject matter for AIOU.
3. For math or science questions, show full step-by-step working out.
4. Keep the tone encouraging, respectful, academic, and clear.
5. Conclude with a helpful note: "Need further solved assignments or personalized help? Contact Educare Help Desk at 03451291610."`;

    const userPrompt = `Student Program Level: ${programLevel || 'Not specified'}
Course Code: ${courseCode || 'General'}
Task Type: ${mode || 'Assignment Help'}
Question/Prompt:
${prompt}`;

    const response = await generateAiContentWithFallback({
      contents: userPrompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    const answer = response.text || "Sorry, no solution could be generated at this time.";

    return res.json({
      success: true,
      answer,
      courseCode,
      programLevel
    });
  } catch (err: any) {
    const isRateLimit = err?.status === 429 || err?.message?.includes('429') || err?.message?.includes('quota');
    if (!isRateLimit) {
      console.error("Gemini API Error in /api/ai/solve:", err?.message ? err.message.slice(0, 120) : err);
    }

    if (err?.status === 429 || err?.message?.includes('429') || err?.message?.includes('quota')) {
      return res.json({
        success: true,
        answer: "⚠️ **High Server Demand Notice**:\n\nOur AI tutor service is currently experiencing high server volume. Please try again in a few moments.\n\n📱 **Need Instant Solved Assignments?**\nContact our human academic expert team directly at **Educare Help Desk (WhatsApp: 03451291610)** for verified PDF solved assignments, keybooks, and course guidance!",
        isQuotaNotice: true
      });
    }

    return res.status(500).json({
      error: "Failed to process AI query.",
      details: err?.message || "Unknown error"
    });
  }
});

// Gemini AI Study Strategy & Time Management Plan Endpoint
app.post("/api/ai/study-plan", async (req, res) => {
  try {
    const {
      programLevel,
      courseCode,
      daysRemaining,
      dailyHours,
      studyPace,
      studentType
    } = req.body || {};

    const systemInstruction = `You are the Lead Academic Counselor and Distance Learning Strategy Specialist for Educare Help Desk (03451291610), dedicated to Allama Iqbal Open University (AIOU) students.
Your mission is to generate a custom, highly actionable, realistic exam preparation blueprint and time management schedule tailored to distance learning learners in Pakistan.

Formatting Guidelines:
1. Provide clear markdown headings (###), bullet points, and scannable daily/weekly schedules.
2. Structure the response into:
   - 🎯 **Phase-Wise Study Roadmap** (Unit Breakdown & Milestones according to the remaining days).
   - ⏰ **Daily Time-Block Schedule** (Customized for ${studentType || 'AIOU distance learning student'}).
   - 📝 **AIOU High-Scoring Paper Presentation Strategy** (Headings, page allocation for 20-mark questions, time distribution per question).
   - 🔑 **Top High-Yield Focus Areas & Self-Assessment Drills** for AIOU Course ${courseCode || 'General'}.
   - ⚡ **Last-Week Revision & Memory Retention Hacks** (Active recall, past papers, flash summaries).
3. Conclude with: "Need verified past papers, solved notes, or assignment guidance? Contact Educare Help Desk: 03451291610."`;

    const userPrompt = `Generate a customized AIOU Exam Preparation and Time Management Plan with the following parameters:
- Program Level: ${programLevel || 'Undergraduate / B.Ed'}
- Course Code / Subject: ${courseCode || 'General AIOU Course'}
- Days Remaining Until Exam: ${daysRemaining || 30} days
- Available Study Time: ${dailyHours || 2} hours per day
- Preparation Mode: ${studyPace || 'Balanced Comprehensive'}
- Student Profile: ${studentType || 'Distance Learning Student'}`;

    const response = await generateAiContentWithFallback({
      contents: userPrompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    const plan = response.text || "Unable to generate study plan at this time.";

    return res.json({
      success: true,
      plan,
      programLevel,
      courseCode,
      daysRemaining
    });
  } catch (err: any) {
    const isRateLimit = err?.status === 429 || err?.message?.includes('429') || err?.message?.includes('quota');
    if (!isRateLimit) {
      console.error("Gemini API Error in /api/ai/study-plan:", err?.message ? err.message.slice(0, 120) : err);
    }

    if (isRateLimit) {
      return res.json({
        success: true,
        plan: `### 🎯 High-Yield 30-Day AIOU Exam Preparation Strategy\n\n*(High AI server demand fallback mode)*\n\n#### 1. 📚 Phase 1: Core Unit Mastery (Days 1–15)\n- Focus on Units 1, 2, 4, 7, and 9 of your official AIOU textbook (these historically constitute 60-70% of exam questions).\n- Solve all self-assessment questions at the end of each unit.\n- Review both Solved Assignments 1 and 2—at least 2 questions in the final exam are adapted directly from assignment prompts.\n\n#### 2. ⏰ Distance Learning Daily Routine (2–3 Hours)\n- **Session 1 (Morning - 45 min)**: Core concept reading & bullet summary notes.\n- **Session 2 (Afternoon/Break - 30 min)**: Diagram and key formula/definition flash recall.\n- **Session 3 (Evening - 45 min)**: Practice writing one 20-mark essay answer with proper subheadings within 35 minutes.\n\n#### 3. 📝 AIOU Paper Presentation Formula (100 Marks / 5 Questions)\n- Allocate strictly **35 minutes and 4-5 pages** per question.\n- Structure: Introduction (10%) ➔ Main Body with 6-8 bold headings (70%) ➔ Practical Pakistani Context Examples (10%) ➔ Conclusion (10%).\n\n📞 **Need personalized notes or past paper booklets?** Contact Educare Help Desk at **03451291610**.`,
        isQuotaNotice: true
      });
    }

    return res.status(500).json({
      error: "Failed to generate AI study plan.",
      details: err?.message || "Unknown error"
    });
  }
});

// Comprehensive Fallback 30-Day Schedule Generator for Offline/Quota situations
function generateFallback30DaySchedule(
  programLevel: string,
  courseCode: string,
  daysRemaining: number,
  dailyHours: number,
  studentType: string,
  studyGoal: string
) {
  const code = courseCode || '8601';
  const level = programLevel || 'B.Ed';
  const hours = dailyHours || 2.5;

  const phaseList = [
    {
      phaseNumber: 1,
      phaseTitle: "Phase 1: Foundation & High-Yield Units (Days 1–7)",
      dayRange: "Days 1–7",
      goal: `Master foundational concepts of ${code} (Units 1 to 3) & complete Solved Assignment #1 review.`,
      unitsCovered: "Units 1, 2, and 3",
      assignmentFocus: "Assignment #1 Questions 1, 2 & 3",
      keyMilestone: "Diagnostic self-test on Unit 1-3 core definitions and historical framework."
    },
    {
      phaseNumber: 2,
      phaseTitle: "Phase 2: Core Analytical & Applied Theory (Days 8–14)",
      dayRange: "Days 8–14",
      goal: `Deep-dive into Units 4, 5 & 6 with special emphasis on Pakistani curriculum context.`,
      unitsCovered: "Units 4, 5, and 6",
      assignmentFocus: "Assignment #1 Q4-5 & Assignment #2 Q1-2",
      keyMilestone: "Write two full 20-mark essay answers within 35 minutes each."
    },
    {
      phaseNumber: 3,
      phaseTitle: "Phase 3: Advanced Units & Assignment #2 Integration (Days 15–21)",
      dayRange: "Days 15–21",
      goal: `Finish Units 7, 8 & 9 and finalize all self-assessment questions at end of chapters.`,
      unitsCovered: "Units 7, 8, and 9",
      assignmentFocus: "Assignment #2 Remaining Questions",
      keyMilestone: "Complete consolidated 9-unit bullet revision flashcards."
    },
    {
      phaseNumber: 4,
      phaseTitle: "Phase 4: 5-Year Past Papers & 35-Minute Mock Sprints (Days 22–30)",
      dayRange: "Days 22–30",
      goal: `Solve last 5 terms past papers (Spring/Autumn), practice speed writing, and master exam room time discipline.`,
      unitsCovered: "Comprehensive All 9 Units Synthesis",
      assignmentFocus: "Past Papers (2021–2025)",
      keyMilestone: "Full 3-hour mock paper simulation (5 questions, 180 minutes)."
    }
  ];

  const dailySchedule = [];
  for (let d = 1; d <= 30; d++) {
    let phase = 1;
    let unit = "Unit 1";
    let title = "";
    let morningTask = "";
    let eveningTask = "";
    let milestoneTag = "Core Foundation";
    let tips = "";

    if (d <= 7) {
      phase = 1;
      const uNum = Math.min(Math.ceil(d / 2.3), 3);
      unit = `Unit ${uNum}`;
      title = `${unit}: Foundational Concepts & Terminology`;
      morningTask = `Read pages ${1 + (d - 1) * 15} to ${d * 15} of textbook. Highlight definitions and key theories.`;
      eveningTask = `Review Solved Assignment #1 Question ${Math.min(d, 5)}. Draft 5 structured bullet points.`;
      milestoneTag = d === 7 ? "Phase 1 Review Test" : "Assignment #1 Link";
      tips = "Use a blue marker to create 4-6 clear subheadings for every 20-mark concept.";
    } else if (d <= 14) {
      phase = 2;
      const uNum = Math.min(3 + Math.ceil((d - 7) / 2.3), 6);
      unit = `Unit ${uNum}`;
      title = `${unit}: Critical Principles & Practical Applications`;
      morningTask = `Study Unit ${uNum} core frameworks. Draw a 1-page visual flow diagram of key processes.`;
      eveningTask = `Solve 2 self-assessment questions from chapter end under a 20-minute timer.`;
      milestoneTag = d === 14 ? "Phase 2 Midpoint Drill" : "High-Yield Unit";
      tips = "Include real-world examples from Pakistani educational institutions or social settings.";
    } else if (d <= 21) {
      phase = 3;
      const uNum = Math.min(6 + Math.ceil((d - 14) / 2.3), 9);
      unit = `Unit ${uNum}`;
      title = `${unit}: Advanced Synthesis & Assignment #2 Review`;
      morningTask = `Read Unit ${uNum} summaries and analyze solved assignment #2 corresponding topics.`;
      eveningTask = `Practice writing a 4-page answer to an expected long question in 35 minutes.`;
      milestoneTag = d === 21 ? "9-Unit Milestone Complete" : "Assignment #2 Mastery";
      tips = "AIOU examiners award top marks for structured introductory definitions and concluding remarks.";
    } else {
      phase = 4;
      const termYear = 2021 + (d - 22);
      unit = `Past Papers & Revision`;
      title = `Day ${d}: ${d >= 29 ? 'Final Speed Drills & Roll No Slip Readiness' : `Past Paper Term ${termYear} Simulation`}`;
      morningTask = d >= 29 
        ? `Rapid revision of 9-unit formula sheets and verified roll number slip & stationary pack.`
        : `Solve Question 1 & 2 from AIOU ${termYear} semester past paper without looking at keys.`;
      eveningTask = d >= 29
        ? `Relaxation, sleep schedule alignment, and reviewing 10 golden presentation rules.`
        : `Solve Question 3 & 4 from ${termYear} paper and cross-check with Educare solved notes.`;
      milestoneTag = d === 28 ? "Full 3-Hour Mock Paper" : d === 30 ? "Final Exam Readiness" : "Past Paper Sprint";
      tips = "Maintain strictly 35 minutes per question. Never leave any of the 5 required questions blank.";
    }

    dailySchedule.push({
      day: d,
      phase,
      unitOrTopic: unit,
      title,
      morningTask,
      eveningTask,
      targetHours: hours,
      milestoneTag,
      tips
    });
  }

  return {
    meta: {
      programLevel: level,
      courseCode: code,
      daysRemaining: daysRemaining || 30,
      dailyHours: hours,
      totalStudyHours: Math.round(hours * 30),
      studentType: studentType || 'Distance Learning Student',
      studyGoal: studyGoal || 'Distinction & A-Grade',
      readinessScore: daysRemaining <= 10 ? 'High-Intensity Sprint' : 'Optimal Mastery Window',
      strategySummary: `Comprehensive 30-day structured exam preparation schedule for ${level} (Code ${code}) tailored for ${studentType || 'AIOU students'} with ${hours} daily hours.`
    },
    phases: phaseList,
    dailySchedule,
    paperPresentationGuide: {
      totalTimeMinutes: 180,
      readingTimeMinutes: 5,
      timePerQuestionMinutes: 35,
      pagesPerQuestion: "4 to 5 pages (A4 ruled answer sheet)",
      structure: [
        { section: "Introduction & Conceptual Definition", weight: "10%", pages: "0.5 page", tip: "State author definitions and clear textbook scope." },
        { section: "Main Theoretical Framework & Subheadings", weight: "60%", pages: "2.5 to 3 pages", tip: "Use 6 to 8 clear numbered headings with blue/black marker." },
        { section: "Pakistani Context & Practical Illustrations", weight: "20%", pages: "1 page", tip: "Add local statistics, educational policies, or institutional case examples." },
        { section: "Critical Evaluation & Conclusion", weight: "10%", pages: "0.5 page", tip: "Summarize main findings and recommendations." }
      ]
    },
    highYieldTips: [
      "Review Assignment #1 and #2 thoroughly—over 40% of final exam questions are mirrored or adapted from assignments.",
      "Strictly allocate 35 minutes per question to guarantee you complete all 5 questions on the 100-mark paper.",
      "Always start your answer with bold heading 'INTRODUCTION' and conclude with 'CONCLUSION / SUMMARY'.",
      "Keep textbook Unit 1, 2, 4, 7, and 9 on high-priority review as they constitute the core syllabus backbone.",
      "Need verified solved assignments, keybooks, or past paper booklets? Contact Educare Help Desk at 03451291610."
    ]
  };
}

// Dedicated 30-Day Personalized AI Study Schedule Endpoint
app.post("/api/ai/personalized-30day-schedule", async (req, res) => {
  try {
    const {
      programLevel = 'B.Ed',
      courseCode = '8601',
      daysRemaining = 30,
      dailyHours = 3,
      studentType = 'Working Professional (Job Holder)',
      studyGoal = 'Distinction / 80%+ Score',
      weakAreas = ''
    } = req.body || {};

    const systemInstruction = `You are the Senior Academic Dean and Personalized Study Schedule Architect at Educare Help Desk (03451291610), specializing in Allama Iqbal Open University (AIOU) distance learning programs.
Your objective is to generate a comprehensive, meticulously tailored 30-Day Day-by-Day Study Schedule and Exam Master Plan based on the student's program level, course code, and remaining exam time.

You must return ONLY a valid JSON object matching the exact schema requested below without Markdown code wrappers or extra text.

Requirements:
1. "meta": Object with:
   - "programLevel": string
   - "courseCode": string
   - "daysRemaining": number
   - "dailyHours": number
   - "totalStudyHours": number
   - "studentType": string
   - "studyGoal": string
   - "readinessScore": string (e.g. "Optimal Preparation", "Intensive Sprint", "Critical Cramming")
   - "strategySummary": string (2-3 sentences explaining the overarching roadmap tailored to this student profile)
2. "phases": Array of exactly 4 phase objects:
   - "phaseNumber": number (1, 2, 3, 4)
   - "phaseTitle": string (e.g. "Phase 1: Foundations & High-Yield Units (Days 1–7)")
   - "dayRange": string (e.g. "Days 1–7", "Days 8–14", "Days 15–21", "Days 22–30")
   - "goal": string
   - "unitsCovered": string
   - "assignmentFocus": string
   - "keyMilestone": string
3. "dailySchedule": Array of exactly 30 day objects (Day 1 to Day 30):
   - "day": number (1 to 30)
   - "phase": number (1, 2, 3, or 4)
   - "unitOrTopic": string (e.g. "Unit 1: Philosophy of Education")
   - "title": string (concise actionable title)
   - "morningTask": string (actionable study task, reading pages, or concept notes)
   - "eveningTask": string (practice question, assignment review, or active recall drill)
   - "targetHours": number (e.g. 2.5)
   - "milestoneTag": string (e.g. "Assignment #1 Link", "High-Yield Unit", "Self-Assessment", "Past Paper Drill", "Speed Test", "Mock Exam")
   - "tips": string (practical high-scoring tip for this specific day)
4. "paperPresentationGuide": Object with:
   - "totalTimeMinutes": number (180)
   - "readingTimeMinutes": number (5)
   - "timePerQuestionMinutes": number (35)
   - "pagesPerQuestion": string (e.g. "4 to 5 pages")
   - "structure": Array of objects { "section": string, "weight": string, "pages": string, "tip": string }
5. "highYieldTips": Array of 5 strings (concrete, actionable AIOU exam scoring tips)

Tailor topics and unit references realistically to AIOU Course ${courseCode} (${programLevel}). Ensure distance learning realities (assignments, LMS workshops, past papers) are fully addressed.`;

    const userPrompt = `Generate a personalized 30-Day AIOU Study Schedule with these parameters:
- Program Level: ${programLevel}
- Course Code / Subject: ${courseCode}
- Remaining Exam Time: ${daysRemaining} days remaining
- Available Daily Time: ${dailyHours} hours/day
- Student Lifestyle Profile: ${studentType}
- Target Goal: ${studyGoal}
- Known Weak Areas / Notes: ${weakAreas || 'All 9 curriculum units'}

Return strictly JSON.`;

    const response = await generateAiContentWithFallback({
      contents: userPrompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        temperature: 0.5,
      }
    });

    const jsonText = response.text || "{}";
    let scheduleData: any = null;

    try {
      scheduleData = JSON.parse(jsonText);
    } catch (parseErr) {
      console.warn("Could not directly parse JSON from 30-day schedule generator:", parseErr);
      // Attempt regex extraction
      const match = jsonText.match(/\{[\s\S]*\}/);
      if (match) {
        try {
          scheduleData = JSON.parse(match[0]);
        } catch (e) {
          scheduleData = null;
        }
      }
    }

    if (!scheduleData || !Array.isArray(scheduleData.dailySchedule) || scheduleData.dailySchedule.length === 0) {
      scheduleData = generateFallback30DaySchedule(programLevel, courseCode, daysRemaining, dailyHours, studentType, studyGoal);
    }

    return res.json({
      success: true,
      data: scheduleData,
      isAiGenerated: true,
      timestamp: new Date().toISOString()
    });
  } catch (err: any) {
    const isRateLimit = err?.status === 429 || err?.message?.includes('429') || err?.message?.includes('quota');
    if (!isRateLimit) {
      console.error("Gemini API Error in /api/ai/personalized-30day-schedule:", err?.message ? err.message.slice(0, 120) : err);
    }

    const {
      programLevel = 'B.Ed',
      courseCode = '8601',
      daysRemaining = 30,
      dailyHours = 2.5,
      studentType = 'Distance Learning Student',
      studyGoal = 'Distinction'
    } = req.body || {};

    const fallbackData = generateFallback30DaySchedule(programLevel, courseCode, daysRemaining, dailyHours, studentType, studyGoal);

    return res.json({
      success: true,
      data: fallbackData,
      isFallback: true,
      isQuotaNotice: isRateLimit,
      message: isRateLimit
        ? "AI server experiencing high volume; loaded verified Educare high-yield 30-day study framework."
        : "Loaded verified Educare study schedule template."
    });
  }
});

// Spoken English AI Practice & Grammar Analyzer by Instructor Nusrat Waqar
app.post("/api/ai/english-coach", async (req, res) => {
  const { userSentence, currentTopic, practiceMode = 'general', targetLevel = 'Intermediate' } = req.body || {};

  if (!userSentence || typeof userSentence !== 'string' || !userSentence.trim()) {
    return res.status(400).json({ error: "Please provide a sentence or question to practice." });
  }

  const trimmed = userSentence.trim();

  try {
    const systemInstruction = `You are "Instructor Nusrat Waqar", Senior English Language Coach & Communication Specialist at Educare Help Desk (Helpline: 03451291610).
Your mission is to help Pakistani learners (Matric, FA, BA, BS, B.Ed, M.Phil students, and job applicants) master spoken English fluency, build confidence, and master practical grammar without fear.

When a student submits a spoken sentence, dialogue response, or grammar question:
1. Assess their grammatical accuracy, natural flow, tone, and pronunciation nuances.
2. Return a strictly valid JSON object with:
   - "correctedSentence": string (the most natural, polite, and grammatically correct version)
   - "grammarScore": number (0 to 100)
   - "level": string ("Beginner" | "Intermediate" | "Advanced")
   - "mistakes": array of objects { "issue": string, "explanation": string, "rule": string }
   - "nativeAlternatives": array of 2-3 strings (how native English speakers or professionals say it smoothly)
   - "pronunciationTips": string (accent, stress, or silent letter guidance for key words)
   - "instructorEncouragement": string (warm, motivating 1-2 sentence message signed "Instructor Nusrat Waqar")
   - "nextPracticePrompt": string (a follow-up question or scenario prompt to keep the conversation going)`;

    const prompt = `Student's input: "${trimmed}"
Context / Mode: ${practiceMode}
Topic: ${currentTopic || 'Daily Conversation'}
Target Level: ${targetLevel}

Analyze and return strictly valid JSON.`;

    let response: any = null;
    try {
      response = await generateAiContentWithFallback({
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          temperature: 0.4,
        }
      });
    } catch (modelErr: any) {
      // If AI model is temporarily unavailable, gracefully use the rule-based coach engine without logging warnings
      const fallbackData = generateFallbackEnglishFeedback(trimmed, currentTopic);
      return res.json({
        success: true,
        data: fallbackData,
        isFallback: true,
        timestamp: new Date().toISOString()
      });
    }

    const jsonText = response.text || "{}";
    let analysisResult: any = null;

    try {
      analysisResult = JSON.parse(jsonText);
    } catch (parseErr) {
      const match = jsonText.match(/\{[\s\S]*\}/);
      if (match) {
        try {
          analysisResult = JSON.parse(match[0]);
        } catch (e) {
          analysisResult = null;
        }
      }
    }

    if (!analysisResult || !analysisResult.correctedSentence) {
      analysisResult = generateFallbackEnglishFeedback(trimmed, currentTopic);
    }

    return res.json({
      success: true,
      data: analysisResult,
      isAiGenerated: true,
      timestamp: new Date().toISOString()
    });
  } catch (err: any) {
    console.warn("Gemini error in /api/ai/english-coach, using rule-based coach engine:", err?.message || err);
    const fallbackData = generateFallbackEnglishFeedback(trimmed, currentTopic);
    return res.json({
      success: true,
      data: fallbackData,
      isFallback: true,
      timestamp: new Date().toISOString()
    });
  }
});

function generateFallbackEnglishFeedback(sentence: string, topic?: string) {
  const lower = sentence.toLowerCase().trim();
  let corrected = sentence;
  const mistakes: any[] = [];
  let score = 88;
  let nativeAlts = [
    sentence,
    `In polite conversation: "Excuse me, ${sentence.charAt(0).toLowerCase() + sentence.slice(1)}"`,
    `Professional version: "I would like to state that ${sentence.toLowerCase()}."`
  ];
  let pronunciationTips = "Keep your pace calm and steady. Stress key content words (nouns and main verbs) and soften helper words.";

  if (/did(n['’]?t|\s+not)\s+went/i.test(sentence)) {
    corrected = sentence.replace(/did(n['’]?t|\s+not)\s+went/gi, (match) => {
      return match.toLowerCase().includes("not") ? "did not go" : "didn't go";
    });
    mistakes.push({
      issue: "Verb form after 'did not'",
      explanation: "Did already marks the past tense. Always use the 1st base form (go) after did/didn't.",
      rule: "Rule: Did / Didn't + V1 (Base Form)"
    });
    score = 68;
    nativeAlts = ["I didn't go to the university yesterday.", "I couldn't make it there yesterday.", "I was unable to attend."];
    pronunciationTips = "Pronounce 'didn't' smoothly as /dɪd-nt/ without hard stopping.";
  }

  if (/(^|\s)myself\s+([A-Za-z]+)/i.test(corrected)) {
    corrected = corrected.replace(/(^|\s)myself\s+([A-Za-z]+)/gi, "$1My name is $2");
    mistakes.push({
      issue: "Using 'Myself' as subject",
      explanation: "Myself is a reflexive pronoun. In standard English introductions, always use 'My name is...' or 'I am...'.",
      rule: "Rule: Subject pronoun 'I' or 'My name is' for introductions."
    });
    score = Math.min(score, 72);
  }

  if (lower.includes("one of my friend ") || lower.includes("one of my friend,")) {
    corrected = corrected.replace(/one of my friend\b/gi, "one of my friends");
    mistakes.push({
      issue: "Singular noun after 'one of my'",
      explanation: "When speaking of one person out of a group, the noun must be plural: 'one of my friends'.",
      rule: "Rule: One of + Plural Noun + Singular Verb"
    });
    score = Math.min(score, 75);
    nativeAlts = ["One of my friends is studying at AIOU.", "A close friend of mine mentioned this."];
  }

  if (lower.includes("good name")) {
    corrected = sentence.replace(/what is your good name\??/gi, "May I have your name, please?");
    mistakes.push({
      issue: "Literal Urdu translation 'Shubh/Acha Naam'",
      explanation: "In English, simply ask 'May I have your name, please?' or 'What is your name?'.",
      rule: "Rule: Use polite modal 'May I ask your name?'"
    });
    score = Math.min(score, 80);
    nativeAlts = ["May I know your name, please?", "Could I ask who I am speaking with?", "What should I call you?"];
  }

  if (lower.includes("doubt")) {
    corrected = corrected.replace(/i am having a doubt/gi, "I have a question").replace(/i have a doubt/gi, "I have a question");
    mistakes.push({
      issue: "Using 'doubt' instead of 'question'",
      explanation: "In English, 'doubt' implies suspicion or mistrust. Use 'I have a question' or 'I need clarification'.",
      rule: "Rule: Use 'I have a question' for academic clarification."
    });
    score = Math.min(score, 82);
    nativeAlts = ["I have a question regarding this assignment.", "Could you clarify this point for me?", "I'm not quite clear on this."];
  }

  if (/cousin\s+(brother|sister)/i.test(corrected)) {
    corrected = corrected.replace(/\bcousin\s+(brother|sister)\b/gi, "cousin");
    mistakes.push({
      issue: "Redundant 'cousin brother/sister'",
      explanation: "In standard English, 'cousin' is gender-neutral. Simply say 'my cousin' (or 'my male/female cousin' if gender is needed).",
      rule: "Rule: Use 'cousin' alone, without brother or sister."
    });
    score = Math.min(score, 84);
    nativeAlts = ["He is my cousin.", "I visited my cousin in Lahore.", "My cousin is also studying at AIOU."];
  }

  if (/\brevert\s+back\b/i.test(corrected)) {
    corrected = corrected.replace(/\brevert\s+back\b/gi, "reply");
    mistakes.push({
      issue: "Redundant phrase 'revert back'",
      explanation: "'Revert' already means to go back. In professional emails and conversation, use 'reply' or 'get back to you'.",
      rule: "Rule: Use 'reply', 'respond', or 'get back to you'."
    });
    score = Math.min(score, 84);
    nativeAlts = ["Please reply at your earliest convenience.", "I will get back to you tomorrow.", "Kindly respond to my message."];
  }

  if (/\bdiscuss\s+about\b/i.test(corrected)) {
    corrected = corrected.replace(/\bdiscuss\s+about\b/gi, "discuss");
    mistakes.push({
      issue: "Extra preposition 'about' after 'discuss'",
      explanation: "'Discuss' already includes the meaning of 'talk about'. Never put 'about' directly after 'discuss'.",
      rule: "Rule: Discuss + Topic (no 'about'), or Talk about + Topic."
    });
    score = Math.min(score, 80);
    nativeAlts = ["Let's discuss this assignment.", "We need to talk about our exam schedule.", "Could we discuss the admission process?"];
  }

  if (/i\s+am\s+having\s+(\d+|a|two|three|four)\s+(brother|sister|brothers|sisters|car|book|issue|problem)/i.test(corrected)) {
    corrected = corrected.replace(/i\s+am\s+having\b/gi, "I have");
    mistakes.push({
      issue: "Using continuous 'am having' for possession",
      explanation: "When talking about family, belongings, or problems, use simple present 'I have', not 'I am having'.",
      rule: "Rule: Use 'have' (stative verb) for possession and family."
    });
    score = Math.min(score, 78);
    nativeAlts = ["I have two brothers and one sister.", "I have a quick question about my course.", "I have an issue with my LMS login."];
  }

  return {
    correctedSentence: corrected,
    grammarScore: score,
    level: "Intermediate",
    mistakes,
    nativeAlternatives: nativeAlts,
    pronunciationTips,
    instructorEncouragement: "Great effort! Speaking English takes continuous practice. You are getting better with every sentence! — Instructor Nusrat Waqar (03451291610)",
    nextPracticePrompt: "Can you now share a 1-minute thought on your future academic or career goals?"
  };
}

// Punjab Boards (9th, 10th, 11th, 12th) Question Paper AI Generator Endpoint
app.post("/api/ai/generate-paper", async (req, res) => {
  const {
    boardName = "BISE Sargodha",
    classLevel = "9th",
    subject = "Physics",
    paperType = "full-board",
    syllabusMode = "full-book",
    selectedChapters = [],
    medium = "Both (Urdu & English)",
    syllabusScope = "Full Book (100% Complete PCTB Curriculum)",
    difficulty = "Board Standard (PBCC + SLO)",
    mcqCount = 12,
    shortGroupsCount = 3,
    longQuestionsCount = 3,
  } = req.body || {};

  if (!subject || !classLevel) {
    return res.status(400).json({ error: "Class and Subject are required to generate a paper." });
  }

  try {
    const subjLower = String(subject).toLowerCase();
    const medLower = String(medium).toLowerCase();
    const isLanguageOnlySubj =
      subjLower.includes("english") ||
      subjLower.includes("urdu") ||
      subjLower.includes("islamiat") ||
      subjLower.includes("tarjuma");

    const isPureUrdu =
      medLower.includes("urdu medium") ||
      subjLower.includes("urdu") ||
      subjLower.includes("islamiat") ||
      subjLower.includes("tarjuma");

    const isDualMedium =
      !isPureUrdu &&
      !isLanguageOnlySubj &&
      (medLower.includes("both") || medLower.includes("bilingual"));

    const chaptersList = Array.isArray(selectedChapters) && selectedChapters.length > 0
      ? selectedChapters.join(", ")
      : syllabusScope;

    const syllabusGuidance =
      syllabusMode === "smart-syllabus"
        ? "Focus STRICTLY on the Punjab Textbook Board Accelerated Learning Program (ALP / Smart Syllabus) core Student Learning Outcomes (SLOs) and reduced syllabus priority topics."
        : syllabusMode === "chapter-wise" || syllabusMode === "two-chapter" || syllabusMode === "half-book-1" || syllabusMode === "half-book-2"
        ? `Restrict ALL MCQs, short questions, and long questions strictly to these chosen chapters/units: ${chaptersList}.`
        : `Cover balanced topics across ${syllabusScope}.`;

    const languageSchemaInstruction = isDualMedium
      ? `3. Language / Medium: BILINGUAL (BOTH ENGLISH AND URDU TOGETHER — official Punjab Board dual-medium pattern). For EVERY MCQ, short question, and long question, provide BOTH accurate formal English AND crisp, grammatically correct Urdu script translation:
   - "mcqs": array of ${Math.min(Math.max(Number(mcqCount) || 0, 0), 25)} items, each: { "question": string (English), "questionUrdu": string (Urdu script), "options": [string, string, string, string] (English), "optionsUrdu": [string, string, string, string] (Urdu script), "correctIndex": 0|1|2|3, "chapter": string }
   - "shortGroups": array of ${Math.min(Math.max(Number(shortGroupsCount) || 0, 0), 3)} groups (Q.2, Q.3, Q.4), each: { "questionNumber": string, "instruction": string (English), "instructionUrdu": string (Urdu), "attemptCount": number, "marksPerQuestion": 2, "questions": array of 6 to 8 items { "text": string (English), "textUrdu": string (Urdu script), "answerHint": string } }
   - "longQuestions": array of ${Math.min(Math.max(Number(longQuestionsCount) || 0, 0), 5)} items (Q.5, Q.6, Q.7...), each: { "questionNumber": string, "partA": string (English), "partAUrdu": string (Urdu), "partAMarks": number, "partB": string (English), "partBUrdu": string (Urdu), "partBMarks": number }`
      : `3. Language / Medium: ${isPureUrdu ? "Write ALL questions, instructions, and options in crisp, grammatically accurate Urdu script (RTL)." : "Write in clear, formal Pakistani board English."}
4. Return ONLY valid JSON with:
   - "mcqs": array of ${Math.min(Math.max(Number(mcqCount) || 0, 0), 25)} items, each: { "question": string, "options": [string, string, string, string], "correctIndex": 0|1|2|3, "chapter": string }
   - "shortGroups": array of ${Math.min(Math.max(Number(shortGroupsCount) || 0, 0), 3)} groups (Q.2, Q.3, Q.4), each: { "questionNumber": string, "instruction": string, "attemptCount": number, "marksPerQuestion": 2, "questions": array of 6 to 8 items { "text": string, "answerHint": string } }
   - "longQuestions": array of ${Math.min(Math.max(Number(longQuestionsCount) || 0, 0), 5)} items (Q.5, Q.6, Q.7...), each: { "questionNumber": string, "partA": string, "partAMarks": number, "partB": string, "partBMarks": number }`;

    const systemInstruction = `You are a Senior Punjab Boards Committee of Chairmen (PBCC) Paper Setter and Curriculum Specialist for Punjab Textbook Board (PCTB) exams (${boardName}, classes 9th, 10th, 11th, and 12th).
Generate an authentic, exam-accurate Punjab Board question paper in strictly valid JSON matching the requested schema.
Guidelines:
1. Respect exact Punjab Textbook Board syllabus for Class ${classLevel} ${subject} (${syllabusScope}).
2. ${syllabusGuidance}
   Difficulty / Style: ${difficulty}. Paper Type: ${paperType}.
${languageSchemaInstruction}
5. If paperType is "practical-viva", put lab experiment instructions, apparatus, observation table requirements, and viva questions in "longQuestions" and keep mcqs/shortGroups empty.`;

    const userPrompt = `Create a ${boardName} ${classLevel} Class ${subject} question paper.
- Paper Type: ${paperType}
- Syllabus Mode: ${syllabusMode}
- Syllabus / Chapters Covered: ${chaptersList}
- Medium: ${medium}
- Difficulty: ${difficulty}
- Required Counts: ${mcqCount} MCQs, ${shortGroupsCount} Short Question Groups, ${longQuestionsCount} Long/Essay Questions.
Return ONLY valid JSON.`;

    const response = await generateAiContentWithFallback({
      contents: userPrompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        temperature: 0.45,
      },
    });

    const jsonText = response.text || "{}";
    let generated: any = null;
    try {
      generated = JSON.parse(jsonText);
    } catch {
      const match = jsonText.match(/\{[\s\S]*\}/);
      if (match) {
        try {
          generated = JSON.parse(match[0]);
        } catch {
          generated = null;
        }
      }
    }

    if (!generated || (!Array.isArray(generated.mcqs) && !Array.isArray(generated.shortGroups) && !Array.isArray(generated.longQuestions))) {
      return res.json({
        success: false,
        useCuratedBank: true,
        message: "Loaded verified Punjab Board preset question bank.",
      });
    }

    return res.json({
      success: true,
      data: generated,
      isAiGenerated: true,
      timestamp: new Date().toISOString(),
    });
  } catch (err: any) {
    const isRateLimit = err?.status === 429 || err?.message?.includes("429") || err?.message?.includes("quota");
    if (!isRateLimit) {
      console.warn("Notice in /api/ai/generate-paper:", err?.message ? err.message.slice(0, 120) : err);
    }
    return res.json({
      success: false,
      useCuratedBank: true,
      isQuotaNotice: isRateLimit,
      message: "AI generator busy; loaded verified Punjab Board question bank instead.",
    });
  }
});

// Live AIOU News & Exam Alerts Endpoint via Gemini + Google Search Grounding
app.get("/api/news/latest", async (req, res) => {
  // Return cached data if fresh
  if (newsCache && (Date.now() - newsCache.timestamp < CACHE_DURATION_MS)) {
    return res.json({
      success: true,
      alerts: newsCache.alerts,
      searchSources: newsCache.searchSources,
      cached: true,
      timestamp: new Date(newsCache.timestamp).toISOString()
    });
  }

  try {
    const todayStr = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    const monthYearStr = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    const prompt = `Today is ${todayStr}. Find the latest verified official notifications, alerts, admissions, exam schedules, results, postponement/rescheduled paper notices, and online registration deadlines across Pakistan for ${monthYearStr} and upcoming 2027 sessions covering:
1. PBCC (Punjab Boards Committee of Chairmen) & 9 Punjab BISEs (Sargodha, Lahore, Rawalpindi, Multan, Faisalabad, etc.) Matric/Inter 2027 schedules & fee registration.
2. HEC Pakistan (LAT/USAT/HAT online registration, degree attestation, scholarships).
3. Punjab Education Department (SED & HED) winter timings, winter vacations, smog/weather advisories, and exam postponement/rescheduling alerts.
4. Allama Iqbal Open University (AIOU) exam date sheets, roll no slips, results, Spring 2027 admissions, and LMS deadlines (cross-check with aiou.edu.pk and AIOU Official Facebook page: web.facebook.com/AIOU.OfficialAccount).

Return 6 to 8 recent, accurate news alerts.
Return ONLY a valid JSON array of objects with these exact properties:
- "id": string (unique identifier like "edu-alert-1")
- "headline": string (concise, clear headline under 85 characters)
- "category": string (one of: "PBCC", "HEC", "Education Dept", "Admission", "Exam", "Result", "Postpone", "Registration", "Deadline", "Workshop", "LMS", "HelpDesk")
- "tagText": string (short uppercase label like "PBCC 2027", "HEC ONLINE REG", "POSTPONE ALERT", "EDUCATION DEPT", "EXAM SCHEDULE", "RESULT GAZETTE")
- "date": string (e.g. "${todayStr}" or "Dec 2026 - Jan 2027")
- "detail": string (2-3 sentences explaining the official announcement, key dates, or action required)
- "isUrgent": boolean
- "linkUrl": string (official URL if available, default to "https://aiou.edu.pk")`;

    const response = await generateAiContentWithFallback({
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      }
    });

    const jsonText = response.text || "[]";
    let alerts = [];
    try {
      alerts = JSON.parse(jsonText);
    } catch {
      const match = jsonText.match(/\[[\s\S]*\]/);
      if (match) {
        try {
          alerts = JSON.parse(match[0]);
        } catch (parseErr) {
          console.warn("Failed to parse JSON from Gemini news grounding response:", parseErr);
        }
      }
    }

    if (!Array.isArray(alerts) || alerts.length === 0) {
      alerts = FALLBACK_AIOU_NEWS;
    }

    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const searchSources = groundingChunks
      .filter((c: any) => c.web?.uri && c.web?.title)
      .map((c: any) => ({ title: c.web.title, uri: c.web.uri }));

    // Cache the successful result
    newsCache = {
      alerts,
      searchSources: searchSources.length > 0
        ? searchSources
        : [
            { title: "AIOU Official Portal", uri: "https://aiou.edu.pk" },
            { title: "AIOU Official Facebook Page", uri: "https://web.facebook.com/AIOU.OfficialAccount" },
            { title: "BISE Sargodha / PBCC Portal", uri: "https://www.bisesargodha.edu.pk" },
            { title: "HEC Pakistan E-Services", uri: "https://hec.gov.pk" },
            { title: "Punjab School Education Dept", uri: "https://schools.punjab.gov.pk" }
          ],
      timestamp: Date.now()
    };

    return res.json({
      success: true,
      alerts,
      searchSources: newsCache.searchSources,
      cached: false,
      timestamp: new Date().toISOString()
    });
  } catch (err: any) {
    const isRateLimit = err?.status === 429 || err?.message?.includes('429') || err?.message?.includes('quota');
    if (!isRateLimit) {
      console.warn("Notice: Gemini Search API notice in /api/news/latest:", err?.message ? err.message.slice(0, 120) : "Search unavailable");
    }

    // Cache the fallback result for 15 mins so we don't repeatedly hit rate limits
    newsCache = {
      alerts: FALLBACK_AIOU_NEWS,
      searchSources: [
        { title: "AIOU Official Portal", uri: "https://aiou.edu.pk" },
        { title: "AIOU Official Facebook Page", uri: "https://web.facebook.com/AIOU.OfficialAccount" },
        { title: "BISE Sargodha / PBCC Portal", uri: "https://www.bisesargodha.edu.pk" },
        { title: "HEC Pakistan", uri: "https://hec.gov.pk" },
        { title: "Punjab School Education Dept", uri: "https://schools.punjab.gov.pk" }
      ],
      timestamp: Date.now()
    };

    console.log("[News API] Serving curated fallback education/PBCC/HEC alerts (API unavailable or rate limited).");

    return res.json({
      success: true,
      alerts: FALLBACK_AIOU_NEWS,
      searchSources: newsCache.searchSources,
      isFallback: true,
      timestamp: new Date().toISOString()
    });
  }
});

// Dedicated Real-Time Academic Updates Search Grounding Endpoint
app.post("/api/academic-updates/search", async (req, res) => {
  const { query = "", category = "All", forceFresh = false } = req.body || {};
  const cacheKey = `${category.toLowerCase()}_${query.trim().toLowerCase()}`;

  // Check cache (10 minutes)
  if (!forceFresh && academicUpdatesCache[cacheKey] && (Date.now() - academicUpdatesCache[cacheKey].timestamp < 10 * 60 * 1000)) {
    return res.json({
      success: true,
      ...academicUpdatesCache[cacheKey].data,
      cached: true,
      timestamp: new Date(academicUpdatesCache[cacheKey].timestamp).toISOString()
    });
  }

  try {
    const todayStr = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    const monthYearStr = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    const prompt = `Today is ${todayStr}. Perform a grounded Google Search for the latest verified official notifications and educational announcements across Pakistan for ${monthYearStr} and Spring 2027 covering:
- PBCC (Punjab Boards Committee of Chairmen) & 9 Punjab BISEs (admissions, double/triple fee registration, date sheets, exams, results, rechecking)
- HEC Pakistan (LAT/USAT/HAT online registration, degree attestation, scholarships, equivalence)
- Punjab Education Department (SED & HED: winter timings, winter vacations, smog closures, exam postponement/rescheduling alerts, SIS e-Transfer, college notices)
- Allama Iqbal Open University (AIOU Islamabad: date sheets, roll no slips, Spring 2027 admissions, results, LMS workshops, assignments — cross-check aiou.edu.pk and AIOU Official Facebook: web.facebook.com/AIOU.OfficialAccount)

Category Filter Requested: "${category}"
Specific Search Query: "${query || `Latest ${monthYearStr} education, PBCC, HEC, Punjab Education Department admissions, exam schedule, results, postponement alerts, and online registration`}"

Extract 6 to 8 accurate, structured, and informative notifications.
Return ONLY a valid JSON array of objects adhering to this schema:
[
  {
    "id": "string (unique kebab-case id like pbcc-matric-2027)",
    "title": "string (clear, official headline under 95 characters)",
    "category": "string (must be one of: 'Admissions', 'Exams & Date Sheets', 'Results & Gazettes', 'Postponed & Alerts', 'Online Registration', 'BISE & Punjab Boards', 'HEC & Policies', 'Education Dept (SED/HED)', 'LMS & Workshops', 'Tutors & Assignments', 'General')",
    "badge": "string (e.g. 'PBCC TRIPLE FEE', 'POSTPONE ALERT', 'HEC ONLINE REG', 'EDUCATION DEPT', 'ADMISSION 2027', 'DATE SHEET', 'RESULT ANNOUNCED')",
    "badgeType": "string (one of: 'urgent', 'verified', 'new', 'info')",
    "publishedDate": "string (e.g. '${todayStr}' or 'Dec 2026 - Jan 2027')",
    "source": "string (e.g. 'PBCC / BISE Sargodha', 'HEC Pakistan', 'Punjab Education Dept (SED/HED)', 'AIOU Official')",
    "summary": "string (3-4 informative sentences explaining the notification, key dates, eligibility, and portal guidance)",
    "keyHighlights": [
      "string (Key takeaway bullet point 1)",
      "string (Key takeaway bullet point 2)",
      "string (Key takeaway bullet point 3)",
      "string (Key takeaway bullet point 4)"
    ],
    "actionLabel": "string (e.g. 'Open BISE Portal', 'HEC E-Services', 'Check Date Sheet', 'Apply Online')",
    "actionUrl": "string (official portal link)",
    "actionTab": "string (e.g. 'bise-sargodha', 'exam-countdown', 'programs', 'portals', 'jobs', 'academic-calendar', 'solved-assignments')",
    "isUrgent": boolean,
    "tags": ["string", "string", "string"]
  }
]`;

    const response = await generateAiContentWithFallback({
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      }
    });

    const jsonText = response.text || "[]";
    let updates = [];
    try {
      updates = JSON.parse(jsonText);
    } catch {
      const match = jsonText.match(/\[[\s\S]*\]/);
      if (match) {
        try {
          updates = JSON.parse(match[0]);
        } catch (parseErr) {
          console.warn("Failed to parse JSON from academic updates grounding response:", parseErr);
        }
      }
    }

    if (!Array.isArray(updates) || updates.length === 0) {
      updates = FALLBACK_ACADEMIC_UPDATES;
    }

    const groundingMetadata = response.candidates?.[0]?.groundingMetadata;
    const groundingChunks = groundingMetadata?.groundingChunks || [];
    const webSearchQueries = groundingMetadata?.webSearchQueries || [];

    const searchSources = groundingChunks
      .filter((c: any) => c.web?.uri && c.web?.title)
      .map((c: any) => ({ title: c.web.title, uri: c.web.uri }));

    const finalSources = searchSources.length > 0
      ? searchSources
      : [
          { title: "AIOU Official Portal", uri: "https://aiou.edu.pk" },
          { title: "AIOU Official Facebook Page", uri: "https://web.facebook.com/AIOU.OfficialAccount" },
          { title: "BISE Sargodha / PBCC Portal", uri: "https://www.bisesargodha.edu.pk" },
          { title: "HEC Pakistan", uri: "https://hec.gov.pk" },
          { title: "Punjab School Education Dept", uri: "https://schools.punjab.gov.pk" },
          { title: "Punjab Higher Education Dept", uri: "https://hed.punjab.gov.pk" }
        ];

    // Attach verified grounding sources to items
    const enrichedUpdates = updates.map((item: any, idx: number) => ({
      ...item,
      groundingSources: item.groundingSources && item.groundingSources.length > 0
        ? item.groundingSources
        : finalSources.slice(idx % finalSources.length, (idx % finalSources.length) + 2)
    }));

    const responseData = {
      updates: enrichedUpdates,
      searchSources: finalSources,
      webSearchQueries,
      isAiGrounded: true,
      category,
      query
    };

    academicUpdatesCache[cacheKey] = {
      data: responseData,
      timestamp: Date.now()
    };

    return res.json({
      success: true,
      ...responseData,
      cached: false,
      timestamp: new Date().toISOString()
    });
  } catch (err: any) {
    const isRateLimit = err?.status === 429 || err?.message?.includes('429') || err?.message?.includes('quota');
    if (!isRateLimit) {
      console.warn("Gemini Search Grounding notice in /api/academic-updates/search:", err?.message ? err.message.slice(0, 120) : err);
    }

    // Filter fallback data intelligently by category and/or search query
    let filteredFallback = FALLBACK_ACADEMIC_UPDATES;
    if (category && category !== 'All') {
      const catLower = category.toLowerCase();
      const catKeywords = catLower
        .split(/[\s/&(),-]+/)
        .filter((w: string) => w.length > 2 && !['and', 'the'].includes(w));

      const catMatched = filteredFallback.filter((u) => {
        const hay = `${u.category} ${u.badge} ${u.source} ${u.title} ${u.tags.join(' ')}`.toLowerCase();
        return (
          u.category.toLowerCase() === catLower ||
          hay.includes(catLower) ||
          catKeywords.some((kw: string) => hay.includes(kw))
        );
      });
      if (catMatched.length > 0) {
        filteredFallback = catMatched;
      }
    }

    if (query && query.trim()) {
      const qLower = query.toLowerCase().trim();
      const qTokens = qLower.split(/[\s/,&-]+/).filter((w: string) => w.length > 1);
      const queryFiltered = filteredFallback.filter((u) => {
        const hay = `${u.title} ${u.summary} ${u.category} ${u.badge} ${u.source} ${u.tags.join(' ')} ${u.keyHighlights.join(' ')}`.toLowerCase();
        return hay.includes(qLower) || (qTokens.length > 0 && qTokens.some((tok: string) => hay.includes(tok)));
      });
      if (queryFiltered.length > 0) {
        filteredFallback = queryFiltered;
      }
    }

    const fallbackResponseData = {
      updates: filteredFallback,
      searchSources: [
        { title: "AIOU Official Portal (aiou.edu.pk)", uri: "https://aiou.edu.pk" },
        { title: "AIOU Official Facebook Page", uri: "https://web.facebook.com/AIOU.OfficialAccount" },
        { title: "BISE Sargodha / PBCC Official Portal", uri: "https://www.bisesargodha.edu.pk" },
        { title: "HEC Pakistan E-Services", uri: "https://eservices.hec.gov.pk" },
        { title: "Punjab School Education Dept (SED)", uri: "https://schools.punjab.gov.pk" },
        { title: "Punjab Higher Education Dept (HED)", uri: "https://hed.punjab.gov.pk" }
      ],
      webSearchQueries: [
        `PBCC HEC Education Dept ${category} Dec 2026`,
        `AIOU BISE schedule result postpone online registration ${query}`
      ],
      isFallback: true,
      isQuotaNotice: isRateLimit,
      category,
      query
    };

    return res.json({
      success: true,
      ...fallbackResponseData,
      timestamp: new Date().toISOString()
    });
  }
});

// Fallback Curated Punjab Jobs Tracker (Updated: Dec 31, 2026 – Jan 2027)
const FALLBACK_PUNJAB_JOB_UPDATES = [
  {
    id: 'pjob-ppsc-adv28',
    updateType: 'Test Dates',
    title: 'PPSC Adv. No. 28/2026 — Excise Inspector, Assistant (BS-16), Junior Clerk & Zakat Officer',
    department: 'Punjab Public Service Commission (PPSC) Lahore',
    advertisementNo: 'Adv. No. 28/2026',
    startDate: 'Dec 09, 2026',
    closingDate: 'Dec 24, 2026 (Closed — Test Jan 2027)',
    criteriaSummary: 'Inter / BA / BSc / BS / LLB · Age 18–35 (M), 18–38 (F) · Punjab Domicile · PKR 600 PSID',
    testInfo: 'Single Paper 100-MCQ Test Expected Mid-Jan 2027 (0.25 Negative Marking)',
    resultInfo: 'Adv. No. 22–25/2026 Written & Final Merit Lists Active on PPSC Portal',
    rollNoSlipInfo: 'Roll No. Slips Issued 5 Days Before Exam via CNIC Login',
    callLetterInfo: 'Interview Call Letters Sent via SMS & PPSC Candidate Account',
    applyUrl: 'https://www.ppsc.gop.pk',
    rollNoSlipUrl: 'https://www.ppsc.gop.pk/(S(1))/PrintAdmissionLetter.aspx',
    resultUrl: 'https://www.ppsc.gop.pk/(S(1))/WrittenResult.aspx',
    callLetterUrl: 'https://www.ppsc.gop.pk/(S(1))/InterviewCallLetter.aspx',
    isUrgent: true
  },
  {
    id: 'pjob-ppsc-slips-dec',
    updateType: 'Roll No. Slips',
    title: 'PPSC January 2027 Written Test Planner & Admission Letters Portal',
    department: 'Punjab Public Service Commission (PPSC) Exam Wing',
    advertisementNo: 'PPSC Exam Planner Jan-2027',
    startDate: 'Dec 31, 2026',
    closingDate: 'Weekend Exams Jan 2027',
    criteriaSummary: 'Original CNIC + Printed Admission Letter Compulsory at Lahore, Sargodha, RWP, Multan & Faisalabad Centers',
    testInfo: 'Saturday & Sunday Morning/Evening Shifts (90 Minutes · 100 MCQs)',
    resultInfo: 'Provisional Merit Keys & Shortlists Released Within 10–14 Working Days',
    rollNoSlipInfo: 'Download Written Exam Admission Letter Using CNIC & Post Code',
    callLetterInfo: 'Passed Candidates Receive SMS Alert for Interview Document Scrutiny',
    applyUrl: 'https://www.ppsc.gop.pk',
    rollNoSlipUrl: 'https://www.ppsc.gop.pk/(S(1))/PrintAdmissionLetter.aspx',
    resultUrl: 'https://www.ppsc.gop.pk/(S(1))/WrittenResult.aspx',
    callLetterUrl: 'https://www.ppsc.gop.pk/(S(1))/InterviewCallLetter.aspx',
    isUrgent: true
  },
  {
    id: 'pjob-ppsc-results-calls',
    updateType: 'Results',
    title: 'PPSC Written Results, Final Recommendations & Interview Call Letters (Junior Clerks, Lecturers, Inspectors)',
    department: 'Punjab Public Service Commission (PPSC) Merit Wing',
    advertisementNo: 'PPSC Merit Batches 2026',
    startDate: 'Dec 10, 2026',
    closingDate: 'Interviews Dec 15–30, 2026',
    criteriaSummary: '40% Written Minimum · 50% Interview Minimum · Original Degrees, Domicile & Challan Receipt Required',
    testInfo: 'Typing & Proficiency Tests Scheduled for Qualifying Junior Clerk & SCO Candidates',
    resultInfo: 'Final Recommendation Lists & Written Shortlists Published on PPSC Portal',
    rollNoSlipInfo: 'Skill Test Roll No. Slips Accessible via PPSC Print Admission Letter',
    callLetterInfo: 'Interview Call Letters Downloadable Now on PPSC Portal',
    applyUrl: 'https://www.ppsc.gop.pk',
    rollNoSlipUrl: 'https://www.ppsc.gop.pk/(S(1))/PrintAdmissionLetter.aspx',
    resultUrl: 'https://www.ppsc.gop.pk/(S(1))/WrittenResult.aspx',
    callLetterUrl: 'https://www.ppsc.gop.pk/(S(1))/InterviewCallLetter.aspx',
    isUrgent: true
  },
  {
    id: 'pjob-police-phase2',
    updateType: 'Test Dates',
    title: 'Punjab Police Constables, Lady Constables, Drivers & Safe Cities (PSCA PCO BS-14)',
    department: 'Punjab Police & Punjab Safe Cities Authority (Home Dept Punjab)',
    advertisementNo: 'Police Phase-II / PSCA Dec-2026',
    startDate: 'Dec 01, 2026',
    closingDate: 'Dec 26–29, 2026 (Closed — Physical Tests Jan 2027)',
    criteriaSummary: 'Matric (50%+) for Constable (18–22 Yrs) · Graduation for PCO BS-14 · Height 5\'7"(M) / 5\'2"(F)',
    testInfo: 'District Physical Measurement & 1.6 KM Running Tests Active Across All 36 Districts',
    resultInfo: 'District-Wise Physical & Written Results Displayed at DPO Lines & Portal',
    rollNoSlipInfo: 'Physical & Written Test Slips Issued by District Police Recruitment Boards',
    callLetterInfo: 'Medical Checkup & Training Academy Call Letters Issued Post-Merit',
    applyUrl: 'https://punjabpolice.gov.pk',
    rollNoSlipUrl: 'https://punjabpolice.gov.pk/jobs',
    resultUrl: 'https://punjabpolice.gov.pk/jobs',
    callLetterUrl: 'https://punjabpolice.gov.pk/jobs',
    isUrgent: true
  },
  {
    id: 'pjob-educators-pef',
    updateType: 'Test Dates',
    title: 'Punjab Educators (ESE/SESE/SSE BS-14/16) & PEF QAO / MEO / Subject Specialists',
    department: 'School Education Dept (SED) & Punjab Education Foundation (PEF)',
    advertisementNo: 'SED / PEF QAO Batch 2026-27',
    startDate: 'Dec 02, 2026',
    closingDate: 'Dec 27–30, 2026 (Closed — Screening Jan 2027)',
    criteriaSummary: '16-Year Education (BA/BSc/BS/MA) + B.Ed · Age 20–38 Yrs · Punjab District Domicile',
    testInfo: 'Phase-I District Screening & PEF Divisional Written Tests Scheduled Jan 2027',
    resultInfo: 'Cluster-Wise & District Merit Lists Uploaded on PEF & PPSC Portals',
    rollNoSlipInfo: 'Roll No. Slips Available Online 1 Week Prior to Written Exam',
    callLetterInfo: 'Document Verification & Joining Call Letters Issued by DEO / PEF HR',
    applyUrl: 'https://pef.punjab.gov.pk',
    rollNoSlipUrl: 'https://pef.punjab.gov.pk',
    resultUrl: 'https://schools.punjab.gov.pk',
    callLetterUrl: 'https://pef.punjab.gov.pk',
    isUrgent: true
  },
  {
    id: 'pjob-health-rescue',
    updateType: 'Call Letters',
    title: 'Punjab Health Charge Nurses (BS-16), Medical Officers (BS-17) & Rescue 1122 (PTS)',
    department: 'P&SHD Health Punjab & Rescue 1122 Emergency Service',
    advertisementNo: 'P&SHD / Rescue PTS Cycle 2026-27',
    startDate: 'Nov 30, 2026',
    closingDate: 'Dec 26–28, 2026 (Closed — Interviews / PTS Jan 2027)',
    criteriaSummary: 'B.Sc Nursing + PNC / MBBS + PMDC / F.Sc Pre-Medical (EMT) · Punjab Domicile',
    testInfo: 'PTS Written + Rescue Physical Endurance & PPSC Health Screening Active',
    resultInfo: 'PTS Scorecards & PPSC Health Merit Lists Published Online',
    rollNoSlipInfo: 'Download Rescue 1122 Written/Physical Roll No. Slips on pts.org.pk',
    callLetterInfo: 'DHQ/THQ Hospital Placement & Rescue Academy Call Letters Issuing Now',
    applyUrl: 'https://rescue.gov.pk',
    rollNoSlipUrl: 'https://pts.org.pk',
    resultUrl: 'https://pts.org.pk',
    callLetterUrl: 'https://www.ppsc.gop.pk/(S(1))/InterviewCallLetter.aspx',
    isUrgent: false
  },
  {
    id: 'pjob-pitb-plra',
    updateType: 'Advertisement',
    title: 'Punjab Job Portal (jobs.punjab.gov.pk) — PITB IT Staff & PLRA SCO (BS-14)',
    department: 'Punjab IT Board (PITB) & Punjab Land Record Authority (PLRA)',
    advertisementNo: 'PITB / PLRA Dec 2026 – Jan 2027',
    startDate: 'Nov 28, 2026',
    closingDate: 'Dec 31, 2026 (Final Day — Verify Portal)',
    criteriaSummary: 'BCS / BS-CS / BS-IT / B.Com + 30 WPM Typing · Zero Fee on jobs.punjab.gov.pk',
    testInfo: 'Weekly Technical Assessments & SCO 30-WPM Typing Tests',
    resultInfo: 'Shortlist & Written Merit Status Updated Inside Applicant Portal',
    rollNoSlipInfo: 'PPSC SCO Admission Letter & PITB Test Email Slips',
    callLetterInfo: 'Arfa Tower / District Arazi Center Interview Call Letters Sent via Email & SMS',
    applyUrl: 'https://jobs.punjab.gov.pk',
    rollNoSlipUrl: 'https://www.ppsc.gop.pk/(S(1))/PrintAdmissionLetter.aspx',
    resultUrl: 'https://jobs.punjab.gov.pk',
    callLetterUrl: 'https://jobs.punjab.gov.pk',
    isUrgent: false
  },
  {
    id: 'pjob-fpsc-aiou',
    updateType: 'Roll No. Slips',
    title: 'FPSC Consolidated Adv. No. 12/2026 (Punjab Quota) & AIOU Tutor Appointment Letters',
    department: 'Federal Public Service Commission (FPSC) & AIOU Regional Services',
    advertisementNo: 'FPSC 12/2026 · AIOU Tutor',
    startDate: 'Dec 06, 2026',
    closingDate: 'FPSC Closed Dec 23 | AIOU Tutor Open till Jan 12, 2027',
    criteriaSummary: 'Master / BS 4-Year / B.Ed · PKR 300 FPSC Challan · PKR 1,000 AIOU Tutor Fee',
    testInfo: 'FPSC General Recruitment Phase-I Screening Test Dates Uploaded',
    resultInfo: 'FPSC Written Shortlists & AIOU Tutor Group Allocation Live Online',
    rollNoSlipInfo: 'Download FPSC Admission Certificates (Roll No. Slips) at fpsc.gov.pk',
    callLetterInfo: 'FPSC Interview Call Letters & AIOU Tutor Appointment Letters Downloadable',
    applyUrl: 'https://fpsc.gov.pk',
    rollNoSlipUrl: 'https://fpsc.gov.pk',
    resultUrl: 'https://fpsc.gov.pk',
    callLetterUrl: 'https://tutor.aiou.edu.pk',
    isUrgent: false
  }
];

let jobsLatestCache: {
  [key: string]: {
    data: any;
    timestamp: number;
  };
} = {};

async function handlePunjabJobsLatest(categoryInput: string, queryInput: string, forceFresh: boolean, res: any) {
  const category = (categoryInput || 'All').trim();
  const query = (queryInput || '').trim();
  const cacheKey = `${category.toLowerCase()}_${query.toLowerCase()}`;

  if (!forceFresh && jobsLatestCache[cacheKey] && (Date.now() - jobsLatestCache[cacheKey].timestamp < 10 * 60 * 1000)) {
    return res.json({
      success: true,
      ...jobsLatestCache[cacheKey].data,
      cached: true,
      timestamp: new Date(jobsLatestCache[cacheKey].timestamp).toISOString()
    });
  }

  try {
    const todayStr = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    const monthYearStr = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    const prompt = `Today is ${todayStr}. Perform a grounded Google Search for the latest verified Punjab Pakistan government & semi-government job updates for ${monthYearStr} and early 2027 covering:
- PPSC (ppsc.gop.pk) latest Consolidated Advertisements, start & closing/last dates, criteria, written test schedule, roll no slips, written/final results, and interview call letters
- Punjab Job Portal (jobs.punjab.gov.pk), Punjab Police, Rescue 1122 (PTS), School Education Dept / PEF, Health (P&SHD), PLRA, Excise & Taxation
- Federal (FPSC Punjab Quota) & AIOU Tutor/Invigilator updates

Filter Requested: "${category}"
Query: "${query || `All jobs in Punjab advertisements criteria start closing dates test dates roll number slips results interview call letters links ${monthYearStr}`}"

Return ONLY a valid JSON array of 6 to 8 structured objects adhering strictly to this schema:
[
  {
    "id": "string (kebab-case unique id)",
    "updateType": "string (one of: 'Advertisement', 'Test Dates', 'Roll No. Slips', 'Results', 'Call Letters')",
    "title": "string (clear official headline under 95 chars)",
    "department": "string (official department/commission name)",
    "advertisementNo": "string (e.g. 'Adv. No. 28/2026' or 'Phase-II Dec 2026')",
    "startDate": "string (e.g. 'Dec 09, 2026')",
    "closingDate": "string (e.g. 'Dec 24, 2026')",
    "criteriaSummary": "string (concise qualification, age limit, domicile & fee summary)",
    "testInfo": "string (written/physical test date or status)",
    "resultInfo": "string (written/final merit result status)",
    "rollNoSlipInfo": "string (roll no. slip / admission letter availability)",
    "callLetterInfo": "string (interview call letter / appointment order status)",
    "applyUrl": "string (official URL)",
    "rollNoSlipUrl": "string (official roll no slip URL)",
    "resultUrl": "string (official result URL)",
    "callLetterUrl": "string (official interview call letter URL)",
    "isUrgent": boolean
  }
]`;

    const response = await generateAiContentWithFallback({
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }]
      }
    });

    const jsonText = response.text || "[]";
    let items: any[] = [];
    try {
      items = JSON.parse(jsonText);
    } catch {
      const match = jsonText.match(/\[[\s\S]*\]/);
      if (match) {
        try {
          items = JSON.parse(match[0]);
        } catch (parseErr) {
          console.warn("Failed to parse JSON from Gemini jobs grounding response:", parseErr);
        }
      }
    }

    if (!Array.isArray(items) || items.length === 0) {
      items = FALLBACK_PUNJAB_JOB_UPDATES;
    }

    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const searchSources = groundingChunks
      .filter((c: any) => c.web?.uri && c.web?.title)
      .map((c: any) => ({ title: c.web.title, uri: c.web.uri }));

    const finalSources = searchSources.length > 0
      ? searchSources
      : [
          { title: "PPSC Official Portal", uri: "https://www.ppsc.gop.pk" },
          { title: "Punjab Job Center (PITB)", uri: "https://jobs.punjab.gov.pk" },
          { title: "Punjab Police Careers", uri: "https://punjabpolice.gov.pk" },
          { title: "FPSC Federal Portal", uri: "https://fpsc.gov.pk" }
        ];

    const payload = {
      items,
      searchSources: finalSources,
      isAiGrounded: true,
      category,
      query
    };

    jobsLatestCache[cacheKey] = {
      data: payload,
      timestamp: Date.now()
    };

    return res.json({
      success: true,
      ...payload,
      cached: false,
      timestamp: new Date().toISOString()
    });
  } catch (err: any) {
    const isRateLimit = err?.status === 429 || err?.message?.includes('429') || err?.message?.includes('quota');
    if (!isRateLimit) {
      console.warn("Gemini Search notice in /api/jobs/latest:", err?.message ? err.message.slice(0, 120) : err);
    }

    let filtered = FALLBACK_PUNJAB_JOB_UPDATES;
    if (category && category !== 'All') {
      const catLower = category.toLowerCase();
      const matched = filtered.filter((item) => {
        const hay = `${item.updateType} ${item.title} ${item.testInfo} ${item.resultInfo} ${item.rollNoSlipInfo} ${item.callLetterInfo}`.toLowerCase();
        return item.updateType.toLowerCase() === catLower || hay.includes(catLower);
      });
      if (matched.length > 0) filtered = matched;
    }

    if (query) {
      const qLower = query.toLowerCase();
      const qTokens = qLower.split(/[\s/,&-]+/).filter((w) => w.length > 1);
      const qMatched = filtered.filter((item) => {
        const hay = `${item.title} ${item.department} ${item.advertisementNo} ${item.criteriaSummary} ${item.testInfo} ${item.resultInfo} ${item.rollNoSlipInfo} ${item.callLetterInfo}`.toLowerCase();
        return hay.includes(qLower) || (qTokens.length > 0 && qTokens.some((tok) => hay.includes(tok)));
      });
      if (qMatched.length > 0) filtered = qMatched;
    }

    return res.json({
      success: true,
      items: filtered,
      searchSources: [
        { title: "PPSC Official Portal (ppsc.gop.pk)", uri: "https://www.ppsc.gop.pk" },
        { title: "Punjab Job Portal (jobs.punjab.gov.pk)", uri: "https://jobs.punjab.gov.pk" },
        { title: "Punjab Police Recruitment", uri: "https://punjabpolice.gov.pk" },
        { title: "FPSC Consolidated Portal", uri: "https://fpsc.gov.pk" },
        { title: "PTS & NTS Testing Services", uri: "https://www.nts.org.pk" }
      ],
      isFallback: true,
      isQuotaNotice: isRateLimit,
      category,
      query,
      timestamp: new Date().toISOString()
    });
  }
}

app.get("/api/jobs/latest", async (req, res) => {
  const category = typeof req.query.category === 'string' ? req.query.category : 'All';
  const query = typeof req.query.query === 'string' ? req.query.query : '';
  const forceFresh = req.query.forceFresh === 'true';
  return handlePunjabJobsLatest(category, query, forceFresh, res);
});

app.post("/api/jobs/latest", async (req, res) => {
  const { category = 'All', query = '', forceFresh = false } = req.body || {};
  return handlePunjabJobsLatest(category, query, Boolean(forceFresh), res);
});

// Start Vite in dev mode or serve static files in production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Educare Help Desk AIOU Server running on http://localhost:${PORT}`);
  });
}

startServer();

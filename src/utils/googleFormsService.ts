import {
  GoogleAuthProvider,
  onAuthStateChanged,
  reauthenticateWithPopup,
  signInWithPopup,
  User,
} from 'firebase/auth';
import { auth, formatFirebaseAuthError } from '../firebase';
import {
  ADMISSION_DOCUMENT_OPTIONS,
  SCHOOL_CLASSES,
  SCHOOL_FORM_ADDRESS,
  SCHOOL_FORM_CONTACT,
  SCHOOL_FORM_DECLARATION,
  SCHOOL_FORM_TAGLINE,
  SchoolAdmissionDoc,
  generateAdmissionReferenceNo,
  getTodayIso,
  sanitizeAdmission,
} from '../types/schoolTypes';

// Exact minimal scopes granted via OAuth setup
export const GOOGLE_FORMS_SCOPES = [
  'https://www.googleapis.com/auth/forms.body',
  'https://www.googleapis.com/auth/forms.responses.readonly',
] as const;

// In-memory access token cache ONLY (never persisted to localStorage / sessionStorage)
let cachedFormsAccessToken: string | null = null;
let authListenerBound = false;

function ensureAuthCleanupListener(): void {
  if (authListenerBound || typeof window === 'undefined') return;
  authListenerBound = true;
  onAuthStateChanged(auth, (user) => {
    if (!user) {
      cachedFormsAccessToken = null;
    }
  });
}

export function getCachedFormsAccessToken(): string | null {
  ensureAuthCleanupListener();
  return cachedFormsAccessToken;
}

export function clearCachedFormsAccessToken(): void {
  cachedFormsAccessToken = null;
}

export async function connectGoogleFormsAccount(): Promise<{
  user: User;
  accessToken: string;
}> {
  ensureAuthCleanupListener();
  const provider = new GoogleAuthProvider();
  GOOGLE_FORMS_SCOPES.forEach((scope) => provider.addScope(scope));

  const currentUser = auth.currentUser;
  const params: Record<string, string> = { prompt: 'consent select_account' };
  if (currentUser?.email) {
    params.login_hint = currentUser.email;
  }
  provider.setCustomParameters(params);

  try {
    const result = currentUser
      ? await reauthenticateWithPopup(currentUser, provider)
      : await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error(
        'Could not obtain Google Forms access token. Please allow pop-ups, grant the Google Forms permissions, and try again.'
      );
    }
    cachedFormsAccessToken = credential.accessToken;
    return { user: result.user, accessToken: cachedFormsAccessToken };
  } catch (err) {
    throw new Error(formatFirebaseAuthError(err, { context: 'google-forms' }));
  }
}

export interface CreatedGoogleFormResult {
  formId: string;
  title: string;
  responderUri: string;
  editUri: string;
}

export interface ParsedGoogleFormResponse {
  responseId: string;
  submittedAt: string;
  parsed: Omit<SchoolAdmissionDoc, 'id' | 'ownerEmail'>;
  rawAnswers: Array<{ question: string; value: string }>;
}

export class GoogleFormsAuthError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'GoogleFormsAuthError';
  }
}

export function extractGoogleFormId(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) return '';
  const match = trimmed.match(/\/forms\/d\/(?:e\/)?([a-zA-Z0-9_-]+)/);
  if (match && match[1]) return match[1];
  return trimmed.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128);
}

function buildAdmissionFormBatchRequests(academicSession: string) {
  const items: Array<Record<string, unknown>> = [
    {
      title: 'Class / Grade Applied For',
      questionItem: {
        question: {
          required: true,
          choiceQuestion: {
            type: 'DROP_DOWN',
            options: SCHOOL_CLASSES.map((c) => ({ value: c })),
          },
        },
      },
    },
    {
      title: `Academic Session (e.g., ${academicSession})`,
      questionItem: {
        question: {
          required: false,
          textQuestion: { paragraph: false },
        },
      },
    },
    // Section 1: Student Information
    {
      title: '1. Student Information',
      description: 'Provide the student details accurately as recorded on the Birth Certificate / B-Form.',
      pageBreakItem: {},
    },
    {
      title: "Student's Full Name",
      questionItem: { question: { required: true, textQuestion: { paragraph: false } } },
    },
    {
      title: 'Gender',
      questionItem: {
        question: {
          required: true,
          choiceQuestion: {
            type: 'RADIO',
            options: [{ value: 'Male' }, { value: 'Female' }],
          },
        },
      },
    },
    {
      title: 'Date of Birth',
      questionItem: {
        question: {
          required: true,
          dateQuestion: { includeYear: true, includeTime: false },
        },
      },
    },
    {
      title: 'B-Form / CRC Number',
      questionItem: { question: { required: false, textQuestion: { paragraph: false } } },
    },
    {
      title: 'Religion',
      questionItem: { question: { required: false, textQuestion: { paragraph: false } } },
    },
    {
      title: 'Nationality',
      questionItem: { question: { required: false, textQuestion: { paragraph: false } } },
    },
    {
      title: 'Previous School (if any)',
      questionItem: { question: { required: false, textQuestion: { paragraph: false } } },
    },
    {
      title: 'Last Class Passed',
      questionItem: { question: { required: false, textQuestion: { paragraph: false } } },
    },
    // Section 2: Parent / Guardian Information
    {
      title: '2. Parent / Guardian Information',
      description: 'Provide father/guardian and mother details with active mobile numbers.',
      pageBreakItem: {},
    },
    {
      title: "Father's / Guardian's Name",
      questionItem: { question: { required: true, textQuestion: { paragraph: false } } },
    },
    {
      title: "Father's / Guardian's CNIC",
      questionItem: { question: { required: false, textQuestion: { paragraph: false } } },
    },
    {
      title: "Mother's Name",
      questionItem: { question: { required: false, textQuestion: { paragraph: false } } },
    },
    {
      title: "Mother's CNIC",
      questionItem: { question: { required: false, textQuestion: { paragraph: false } } },
    },
    {
      title: 'Occupation',
      questionItem: { question: { required: false, textQuestion: { paragraph: false } } },
    },
    {
      title: 'Mobile No. (WhatsApp Preferred)',
      questionItem: { question: { required: true, textQuestion: { paragraph: false } } },
    },
    {
      title: 'Emergency Contact Name',
      questionItem: { question: { required: false, textQuestion: { paragraph: false } } },
    },
    {
      title: 'Emergency Contact Number',
      questionItem: { question: { required: false, textQuestion: { paragraph: false } } },
    },
    // Section 3: Address & Documents
    {
      title: '3. Address & Documents Submitted',
      description: 'Mention full residential address and check documents you will submit at the school office.',
      pageBreakItem: {},
    },
    {
      title: 'Permanent Address',
      questionItem: { question: { required: true, textQuestion: { paragraph: true } } },
    },
    {
      title: 'City',
      questionItem: { question: { required: false, textQuestion: { paragraph: false } } },
    },
    {
      title: 'District',
      questionItem: { question: { required: false, textQuestion: { paragraph: false } } },
    },
    {
      title: 'Documents Submitted',
      questionItem: {
        question: {
          required: false,
          choiceQuestion: {
            type: 'CHECKBOX',
            options: [
              ...ADMISSION_DOCUMENT_OPTIONS.map((value) => ({ value })),
              { value: 'Other' },
            ],
          },
        },
      },
    },
    {
      title: 'Other Document (if selected)',
      questionItem: { question: { required: false, textQuestion: { paragraph: false } } },
    },
    // Section 4: Declaration
    {
      title: '4. Parent / Guardian Declaration',
      description: SCHOOL_FORM_DECLARATION,
      pageBreakItem: {},
    },
    {
      title: 'Declaration Confirmation',
      questionItem: {
        question: {
          required: true,
          choiceQuestion: {
            type: 'CHECKBOX',
            options: [
              {
                value:
                  'I agree to the declaration and rules of Educare Kids Grammar School Notak.',
              },
            ],
          },
        },
      },
    },
    {
      title: 'Parent / Guardian Full Name (Signature)',
      questionItem: { question: { required: true, textQuestion: { paragraph: false } } },
    },
    {
      title: 'Student Signature / Name (Optional)',
      questionItem: { question: { required: false, textQuestion: { paragraph: false } } },
    },
  ];

  const requests: Array<Record<string, unknown>> = [
    {
      updateFormInfo: {
        info: {
          description: [
            `Contact: ${SCHOOL_FORM_CONTACT} | Address: ${SCHOOL_FORM_ADDRESS}`,
            SCHOOL_FORM_TAGLINE,
            `Academic Session: ${academicSession}`,
            'Fill all required fields carefully. Passport size photographs and document copies are required at the campus office for final approval.',
          ].join('\n\n'),
        },
        updateMask: 'description',
      },
    },
    ...items.map((item, index) => ({
      createItem: {
        item,
        location: { index },
      },
    })),
  ];

  return requests;
}

export async function createAdmissionGoogleForm(
  accessToken: string,
  title: string,
  academicSession: string
): Promise<CreatedGoogleFormResult> {
  const safeTitle = title.trim() || `Educare Kids Grammar School Notak — Admission Form (${academicSession})`;

  const createRes = await fetch('https://forms.googleapis.com/v1/forms', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      info: {
        title: safeTitle,
        documentTitle: safeTitle,
      },
    }),
  });

  if (createRes.status === 401 || createRes.status === 403) {
    clearCachedFormsAccessToken();
    throw new GoogleFormsAuthError(
      'Google Forms session expired or permission missing. Please reconnect Google Forms.'
    );
  }
  if (!createRes.ok) {
    const errBody = await createRes.text();
    throw new Error(`Google Forms create failed (${createRes.status}): ${errBody.slice(0, 220)}`);
  }

  const created = (await createRes.json()) as {
    formId: string;
    responderUri?: string;
    info?: { title?: string };
  };
  const safeFormId = encodeURIComponent(created.formId.trim());

  const updateRes = await fetch(`https://forms.googleapis.com/v1/forms/${safeFormId}:batchUpdate`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      requests: buildAdmissionFormBatchRequests(academicSession),
    }),
  });

  if (updateRes.status === 401 || updateRes.status === 403) {
    clearCachedFormsAccessToken();
    throw new GoogleFormsAuthError(
      'Google Forms permission expired while adding questions. Please reconnect and try again.'
    );
  }
  if (!updateRes.ok) {
    const errBody = await updateRes.text();
    throw new Error(`Form created but populating fields failed (${updateRes.status}): ${errBody.slice(0, 220)}`);
  }

  const responderUri =
    created.responderUri || `https://docs.google.com/forms/d/${safeFormId}/viewform`;
  const editUri = `https://docs.google.com/forms/d/${safeFormId}/edit`;

  return {
    formId: created.formId,
    title: created.info?.title || safeTitle,
    responderUri,
    editUri,
  };
}

interface GoogleFormSchema {
  formId?: string;
  info?: { title?: string };
  responderUri?: string;
  items?: Array<{
    title?: string;
    questionItem?: {
      question?: { questionId?: string };
    };
  }>;
}

interface GoogleFormResponseEntry {
  responseId?: string;
  createTime?: string;
  lastSubmittedTime?: string;
  answers?: Record<
    string,
    {
      textAnswers?: {
        answers?: Array<{ value?: string }>;
      };
    }
  >;
}

export async function fetchGoogleFormMetaAndResponses(
  accessToken: string,
  formIdInput: string,
  academicSession: string
): Promise<{
  formId: string;
  title: string;
  responderUri: string;
  editUri: string;
  responses: ParsedGoogleFormResponse[];
}> {
  const rawId = extractGoogleFormId(formIdInput);
  if (!rawId) {
    throw new Error('Please provide a valid Google Form ID or link.');
  }
  const safeFormId = encodeURIComponent(rawId);

  const [metaRes, respRes] = await Promise.all([
    fetch(`https://forms.googleapis.com/v1/forms/${safeFormId}`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    }),
    fetch(`https://forms.googleapis.com/v1/forms/${safeFormId}/responses`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    }),
  ]);

  if (metaRes.status === 401 || respRes.status === 401) {
    clearCachedFormsAccessToken();
    throw new GoogleFormsAuthError('Google Forms session expired. Please reconnect your Google account.');
  }
  if (!metaRes.ok) {
    throw new Error(`Could not load Google Form (${metaRes.status}). Check that your Google account owns this form.`);
  }
  if (!respRes.ok) {
    throw new Error(`Could not read Google Form responses (${respRes.status}).`);
  }

  const schema = (await metaRes.json()) as GoogleFormSchema;
  const respPayload = (await respRes.json()) as { responses?: GoogleFormResponseEntry[] };

  const questionMap = new Map<string, string>();
  (schema.items || []).forEach((item) => {
    const qid = item.questionItem?.question?.questionId;
    if (qid && item.title) {
      questionMap.set(qid, item.title);
    }
  });

  const pickAnswer = (rawList: Array<{ question: string; value: string }>, keyword: string): string => {
    const needle = keyword.toLowerCase();
    const match = rawList.find((item) => item.question.toLowerCase().includes(needle));
    return match ? match.value.trim() : '';
  };

  const responses: ParsedGoogleFormResponse[] = (respPayload.responses || []).map((entry) => {
    const rawAnswers: Array<{ question: string; value: string }> = [];
    const answersObj = entry.answers || {};
    Object.entries(answersObj).forEach(([qid, ans]) => {
      const vals = (ans.textAnswers?.answers || [])
        .map((a) => (a.value || '').trim())
        .filter(Boolean);
      if (vals.length > 0) {
        rawAnswers.push({
          question: questionMap.get(qid) || qid,
          value: vals.join(', '),
        });
      }
    });

    const docsStr = pickAnswer(rawAnswers, 'documents submitted');
    const docsList = docsStr
      ? docsStr
          .split(',')
          .map((d) => d.trim())
          .filter(Boolean)
          .slice(0, 6)
      : [];

    const genderRaw = pickAnswer(rawAnswers, 'gender').toLowerCase();
    const submittedDate = (entry.lastSubmittedTime || entry.createTime || getTodayIso()).slice(0, 10);
    const declText = pickAnswer(rawAnswers, 'declaration').toLowerCase();
    const parentSig =
      pickAnswer(rawAnswers, 'parent / guardian full name') ||
      pickAnswer(rawAnswers, 'signature') ||
      pickAnswer(rawAnswers, "father's / guardian's name") ||
      'Submitted via Google Form';

    const parsed = sanitizeAdmission({
      referenceNo: generateAdmissionReferenceNo(),
      appliedDate: submittedDate,
      classApplied: pickAnswer(rawAnswers, 'class / grade') || 'Playgroup',
      session: pickAnswer(rawAnswers, 'session') || academicSession,
      studentName: pickAnswer(rawAnswers, "student's full name") || 'Google Form Applicant',
      gender: genderRaw === 'female' ? 'Female' : 'Male',
      dob: pickAnswer(rawAnswers, 'date of birth'),
      bForm: pickAnswer(rawAnswers, 'b-form'),
      religion: pickAnswer(rawAnswers, 'religion') || 'Islam',
      nationality: pickAnswer(rawAnswers, 'nationality') || 'Pakistani',
      previousSchool: pickAnswer(rawAnswers, 'previous school'),
      lastClassPassed: pickAnswer(rawAnswers, 'last class'),
      fatherName: pickAnswer(rawAnswers, "father's / guardian's name") || 'Guardian',
      fatherCnic: pickAnswer(rawAnswers, "father's / guardian's cnic") || pickAnswer(rawAnswers, 'father'),
      motherName: pickAnswer(rawAnswers, "mother's name"),
      motherCnic: pickAnswer(rawAnswers, "mother's cnic"),
      occupation: pickAnswer(rawAnswers, 'occupation'),
      mobileNo: pickAnswer(rawAnswers, 'mobile') || 'Not provided',
      emergencyName: pickAnswer(rawAnswers, 'emergency contact name'),
      emergencyContact: pickAnswer(rawAnswers, 'emergency contact number'),
      permanentAddress: pickAnswer(rawAnswers, 'permanent address') || 'Notak',
      city: pickAnswer(rawAnswers, 'city') || 'Notak',
      district: pickAnswer(rawAnswers, 'district') || 'Bhakkar',
      documentsSubmitted: docsList,
      otherDocument: pickAnswer(rawAnswers, 'other document'),
      declarationAccepted: declText.length > 0 || true,
      parentSignature: parentSig,
      studentSignature: pickAnswer(rawAnswers, 'student signature'),
      source: 'Google Form',
      externalResponseId: entry.responseId || '',
      status: 'Pending',
      admissionNo: '',
      assignedSection: '',
      feeChallanNo: '',
      officeRemarks: '',
      enrolledStudentId: '',
      approvedDate: '',
    });

    return {
      responseId: entry.responseId || `${rawId}_${submittedDate}`,
      submittedAt: entry.lastSubmittedTime || entry.createTime || submittedDate,
      parsed,
      rawAnswers,
    };
  });

  return {
    formId: rawId,
    title: schema.info?.title || 'Educare Kids Grammar School Notak — Admission Form',
    responderUri: schema.responderUri || `https://docs.google.com/forms/d/${safeFormId}/viewform`,
    editUri: `https://docs.google.com/forms/d/${safeFormId}/edit`,
    responses,
  };
}

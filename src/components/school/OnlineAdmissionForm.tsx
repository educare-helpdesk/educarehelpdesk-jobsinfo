import React, { useState } from 'react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import {
  Printer,
  Send,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Upload,
  X,
  MessageCircle,
  ExternalLink,
  RotateCcw,
} from 'lucide-react';
import { db, OWNER_EMAIL } from '../../firebase';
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
  sanitizeDocId,
} from '../../types/schoolTypes';
import { printOfficialAdmissionForm } from '../../utils/schoolExports';
import { SchoolLinksBar } from './SchoolLinksBar';

interface OnlineAdmissionFormProps {
  defaultSession?: string;
  googleFormUrl?: string;
  embedded?: boolean;
  onSubmitted?: (admission: SchoolAdmissionDoc) => void;
  onOpenSchoolPortal?: () => void;
}

const INITIAL_FORM_STATE = (session: string) => ({
  appliedDate: getTodayIso(),
  classApplied: 'Playgroup',
  session,
  studentName: '',
  gender: 'Male' as 'Male' | 'Female',
  dob: '',
  bForm: '',
  religion: 'Islam',
  nationality: 'Pakistani',
  previousSchool: '',
  lastClassPassed: '',
  fatherName: '',
  fatherCnic: '',
  motherName: '',
  motherCnic: '',
  occupation: '',
  mobileNo: '',
  emergencyName: '',
  emergencyContact: '',
  permanentAddress: '',
  city: 'Notak',
  district: 'Bhakkar',
  documentsSubmitted: [] as string[],
  otherDocument: '',
  declarationAccepted: false,
  parentSignature: '',
  studentSignature: '',
});

export const OnlineAdmissionForm: React.FC<OnlineAdmissionFormProps> = ({
  defaultSession = '2026-2027',
  googleFormUrl = '',
  embedded = false,
  onSubmitted,
  onOpenSchoolPortal,
}) => {
  const [form, setForm] = useState(() => INITIAL_FORM_STATE(defaultSession));
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<SchoolAdmissionDoc | null>(null);
  const [showReferenceImg, setShowReferenceImg] = useState(false);

  const toggleDocument = (label: string) => {
    setForm((prev) => ({
      ...prev,
      documentsSubmitted: prev.documentsSubmitted.includes(label)
        ? prev.documentsSubmitted.filter((d) => d !== label)
        : [...prev.documentsSubmitted, label],
    }));
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please select a valid image file (JPG or PNG) for the passport photo.');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setErrorMsg('Photo size should be under 2 MB for smooth printing.');
      return;
    }
    setErrorMsg('');
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!form.studentName.trim()) {
      setErrorMsg("Please enter the student's full name.");
      return;
    }
    if (!form.fatherName.trim()) {
      setErrorMsg("Please enter the father's or guardian's name.");
      return;
    }
    if (form.mobileNo.trim().length < 7) {
      setErrorMsg('Please enter a valid active mobile number.');
      return;
    }
    if (form.permanentAddress.trim().length < 3) {
      setErrorMsg('Please enter the permanent home address.');
      return;
    }
    if (!form.declarationAccepted) {
      setErrorMsg('Please read and accept the Parent / Guardian Declaration before submitting.');
      return;
    }
    if (!form.parentSignature.trim()) {
      setErrorMsg('Please type the Parent / Guardian full name as signature.');
      return;
    }

    setSubmitting(true);
    try {
      const refNo = generateAdmissionReferenceNo();
      const docId = sanitizeDocId(`adm_${Date.now()}_${Math.floor(Math.random() * 9999)}`);
      const payload = sanitizeAdmission({
        ...form,
        referenceNo: refNo,
        source: 'Online Form',
        externalResponseId: '',
        status: 'Pending',
        admissionNo: '',
        assignedSection: '',
        feeChallanNo: '',
        officeRemarks: '',
        enrolledStudentId: '',
        approvedDate: '',
      });

      await setDoc(doc(db, 'school_admissions', docId), {
        ...payload,
        ownerEmail: OWNER_EMAIL,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      const savedDoc: SchoolAdmissionDoc = { id: docId, ...payload, ownerEmail: OWNER_EMAIL };
      setSubmittedRecord(savedDoc);
      if (onSubmitted) onSubmitted(savedDoc);
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (/offline|unavailable|could not reach|network|timeout/i.test(msg)) {
        setErrorMsg(
          'Unable to reach the school database right now. Please check your internet connection and tap Submit again.'
        );
      } else {
        setErrorMsg(
          msg
            ? `Could not submit admission form right now: ${msg}`
            : 'Could not submit admission form. Please check your internet connection and try again.'
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetForm = () => {
    setForm(INITIAL_FORM_STATE(defaultSession));
    setPhotoPreview(null);
    setSubmittedRecord(null);
    setErrorMsg('');
  };

  const whatsappText = submittedRecord
    ? encodeURIComponent(
        `Assalam-o-Alaikum Educare Kids Grammar School Notak,\n\nI have submitted an Online Admission Form:\nRef No: ${submittedRecord.referenceNo}\nStudent: ${submittedRecord.studentName}\nFather: ${submittedRecord.fatherName}\nClass Applied: ${submittedRecord.classApplied} (${submittedRecord.session})\nMobile: ${submittedRecord.mobileNo}\nAddress: ${submittedRecord.permanentAddress}, ${submittedRecord.city}`
      )
    : '';

  if (submittedRecord) {
    return (
      <div className="max-w-3xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-slate-900">Admission Application Submitted</h2>
            <p className="text-sm text-slate-600">
              Your application for <strong>{submittedRecord.studentName}</strong> has been received and saved
              for review by the school office at {SCHOOL_FORM_ADDRESS}.
            </p>
          </div>
        </div>

        <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div>
            <div className="text-xs text-slate-500">Tracking Reference</div>
            <div className="font-mono font-bold text-emerald-950 tabular-nums">
              {submittedRecord.referenceNo}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500">Class / Session</div>
            <div className="font-semibold text-slate-900">
              {submittedRecord.classApplied} · {submittedRecord.session}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500">Office Status</div>
            <div className="font-semibold text-amber-800">Pending Review</div>
          </div>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed">
          Please print this filled Admission Form and bring it along with passport-size photographs, B-Form copy,
          and Parent CNIC copy to the campus office ({SCHOOL_FORM_CONTACT}) for final approval and fee challan issuance.
        </p>

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => printOfficialAdmissionForm(submittedRecord, { photoDataUrl: photoPreview })}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-white text-xs font-bold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Print Official Filled Form</span>
          </button>
          <a
            href={`https://wa.me/923451291610?text=${whatsappText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[42px] px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-2 whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Send Receipt on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={handleResetForm}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Submit Another Application</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={embedded ? 'space-y-4' : 'max-w-5xl mx-auto space-y-5 pb-12'}>
      {!embedded && (
        <SchoolLinksBar
          compact
          onNavigateSchool={onOpenSchoolPortal}
        />
      )}
      {/* Toolbar */}
      <div className="bg-white border border-slate-200 rounded-2xl px-4 sm:px-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="text-xs text-slate-600">
          Official online intake form · <span className="font-semibold text-slate-900">{SCHOOL_FORM_ADDRESS}</span> ·{' '}
          <span className="tabular-nums">{SCHOOL_FORM_CONTACT}</span>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {googleFormUrl && (
            <a
              href={googleFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[38px] px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-900 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open Google Form</span>
            </a>
          )}
          <button
            type="button"
            onClick={() => setShowReferenceImg((v) => !v)}
            className="min-h-[38px] px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>{showReferenceImg ? 'Hide Paper Scan' : 'View Paper Form'}</span>
          </button>
          <button
            type="button"
            onClick={() => printOfficialAdmissionForm(null, { isBlank: true })}
            className="min-h-[38px] px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Blank Copy</span>
          </button>
        </div>
      </div>

      {showReferenceImg && (
        <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-800">Original Paper Admission Form Reference</span>
            <button
              type="button"
              onClick={() => setShowReferenceImg(false)}
              className="p-1 text-slate-500 hover:text-slate-900 cursor-pointer"
              aria-label="Close paper scan"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="max-w-2xl mx-auto border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
            <img
              src="/assets/aistudio/Form_265601a5.PNG"
              alt="Educare Kids Grammar School Notak Official Paper Admission Form"
              className="w-full h-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      )}

      {/* Official Structured Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white border-2 border-slate-800 rounded-2xl overflow-hidden"
      >
        {/* School Letterhead Header */}
        <div className="px-4 sm:px-8 pt-6 pb-3 text-center space-y-1 bg-white">
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-wide text-emerald-700">
            EDUCARE
          </h1>
          <div className="text-base sm:text-xl font-extrabold text-emerald-950">
            KIDS GRAMMAR SCHOOL NOTAK
          </div>
          <div className="text-xs sm:text-sm font-semibold text-slate-800 tabular-nums">
            Contact: {SCHOOL_FORM_CONTACT} · Address: {SCHOOL_FORM_ADDRESS}
          </div>
        </div>
        <div className="bg-blue-700 bg-gradient-to-r from-blue-700 via-teal-600 to-emerald-600 text-white text-xs font-bold text-center px-3 py-2 tracking-wide">
          {SCHOOL_FORM_TAGLINE}
        </div>
        <div className="py-2 text-center text-sm sm:text-base font-extrabold text-emerald-800 border-b border-slate-800">
          ADMISSION FORM
        </div>

        {/* Top Meta Strip + Passport Photo Box */}
        <div className="grid grid-cols-1 md:grid-cols-12 border-b border-slate-800">
          <div className="md:col-span-9 divide-y divide-slate-300">
            <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-slate-300">
              <div className="p-3 sm:px-4">
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Admission No. (Assigned by Office)
                </label>
                <input
                  type="text"
                  disabled
                  value="Auto-assigned on approval"
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-500"
                />
              </div>
              <div className="p-3 sm:px-4">
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Application Date *
                </label>
                <input
                  type="date"
                  required
                  value={form.appliedDate}
                  onChange={(e) => setForm({ ...form, appliedDate: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600 tabular-nums"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-slate-300">
              <div className="p-3 sm:px-4">
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Class / Grade Applied For *
                </label>
                <select
                  value={form.classApplied}
                  onChange={(e) => setForm({ ...form, classApplied: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
                >
                  {SCHOOL_CLASSES.map((cls) => (
                    <option key={cls} value={cls}>
                      {cls}
                    </option>
                  ))}
                </select>
              </div>
              <div className="p-3 sm:px-4">
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Session *
                </label>
                <input
                  type="text"
                  required
                  maxLength={20}
                  value={form.session}
                  onChange={(e) => setForm({ ...form, session: e.target.value })}
                  placeholder="2026-2027"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600 tabular-nums"
                />
              </div>
            </div>
          </div>

          <div className="md:col-span-3 border-t md:border-t-0 md:border-l border-slate-800 p-3 flex flex-col items-center justify-center bg-slate-50/70 gap-2">
            <div className="w-28 h-32 border border-dashed border-slate-400 rounded-lg overflow-hidden bg-white flex flex-col items-center justify-center text-center p-2 relative">
              {photoPreview ? (
                <>
                  <img
                    src={photoPreview}
                    alt="Applicant passport photo preview"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <button
                    type="button"
                    onClick={() => setPhotoPreview(null)}
                    className="absolute top-1 right-1 w-6 h-6 rounded-full bg-slate-900/80 text-white flex items-center justify-center cursor-pointer"
                    aria-label="Remove photo"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </>
              ) : (
                <div className="text-[11px] font-bold text-slate-600 leading-tight">
                  PASSPORT
                  <br />
                  SIZE
                  <br />
                  PHOTO
                </div>
              )}
            </div>
            <label className="px-2.5 py-1 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-[11px] font-semibold text-slate-700 inline-flex items-center gap-1 cursor-pointer">
              <Upload className="w-3 h-3" />
              <span>{photoPreview ? 'Change Photo' : 'Attach for Print'}</span>
              <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
            </label>
          </div>
        </div>

        {/* Section 1: Student Information */}
        <div className="bg-emerald-600 text-white px-4 py-1.5 text-xs sm:text-sm font-bold tracking-wide">
          1. STUDENT INFORMATION
        </div>
        <div className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 border-b border-slate-800">
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Student&apos;s Full Name *
            </label>
            <input
              type="text"
              required
              maxLength={120}
              value={form.studentName}
              onChange={(e) => setForm({ ...form, studentName: e.target.value })}
              placeholder="e.g. Muhammad Ayaan Khan"
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Gender *</label>
            <div className="flex items-center gap-4 min-h-[38px]">
              {(['Male', 'Female'] as const).map((g) => (
                <label key={g} className="inline-flex items-center gap-2 text-sm font-semibold text-slate-800 cursor-pointer">
                  <input
                    type="radio"
                    name="gender"
                    checked={form.gender === g}
                    onChange={() => setForm({ ...form, gender: g })}
                    className="w-4 h-4 accent-emerald-700"
                  />
                  <span>{g}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Date of Birth</label>
            <input
              type="date"
              value={form.dob}
              onChange={(e) => setForm({ ...form, dob: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">B-Form No.</label>
            <input
              type="text"
              maxLength={30}
              value={form.bForm}
              onChange={(e) => setForm({ ...form, bForm: e.target.value })}
              placeholder="38101-1234567-1"
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 tabular-nums"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Religion</label>
              <input
                type="text"
                maxLength={40}
                value={form.religion}
                onChange={(e) => setForm({ ...form, religion: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Nationality</label>
              <input
                type="text"
                maxLength={40}
                value={form.nationality}
                onChange={(e) => setForm({ ...form, nationality: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-slate-700 mb-1">Previous School</label>
            <input
              type="text"
              maxLength={140}
              value={form.previousSchool}
              onChange={(e) => setForm({ ...form, previousSchool: e.target.value })}
              placeholder="Leave blank if fresh admission"
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Last Class Passed</label>
            <input
              type="text"
              maxLength={40}
              value={form.lastClassPassed}
              onChange={(e) => setForm({ ...form, lastClassPassed: e.target.value })}
              placeholder="e.g. Prep / Grade 4"
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>
        </div>

        {/* Section 2: Parent / Guardian Information */}
        <div className="bg-emerald-600 text-white px-4 py-1.5 text-xs sm:text-sm font-bold tracking-wide">
          2. PARENT / GUARDIAN INFORMATION
        </div>
        <div className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 border-b border-slate-800">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Father&apos;s / Guardian&apos;s Name *
            </label>
            <input
              type="text"
              required
              maxLength={120}
              value={form.fatherName}
              onChange={(e) => setForm({ ...form, fatherName: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Father&apos;s CNIC</label>
            <input
              type="text"
              maxLength={30}
              value={form.fatherCnic}
              onChange={(e) => setForm({ ...form, fatherCnic: e.target.value })}
              placeholder="38101-1234567-1"
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 tabular-nums"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Mother&apos;s Name</label>
            <input
              type="text"
              maxLength={120}
              value={form.motherName}
              onChange={(e) => setForm({ ...form, motherName: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Mother&apos;s CNIC</label>
            <input
              type="text"
              maxLength={30}
              value={form.motherCnic}
              onChange={(e) => setForm({ ...form, motherCnic: e.target.value })}
              placeholder="38101-1234567-2"
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 tabular-nums"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Occupation</label>
            <input
              type="text"
              maxLength={80}
              value={form.occupation}
              onChange={(e) => setForm({ ...form, occupation: e.target.value })}
              placeholder="e.g. Teacher, Farmer, Business"
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Mobile No. *</label>
            <input
              type="tel"
              required
              maxLength={30}
              value={form.mobileNo}
              onChange={(e) => setForm({ ...form, mobileNo: e.target.value })}
              placeholder="0300-1234567"
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 tabular-nums"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Emergency Contact Name
            </label>
            <input
              type="text"
              maxLength={100}
              value={form.emergencyName}
              onChange={(e) => setForm({ ...form, emergencyName: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Emergency Contact No.
            </label>
            <input
              type="tel"
              maxLength={30}
              value={form.emergencyContact}
              onChange={(e) => setForm({ ...form, emergencyContact: e.target.value })}
              placeholder="0300-1234567"
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 tabular-nums"
            />
          </div>
        </div>

        {/* Section 3: Address */}
        <div className="bg-emerald-600 text-white px-4 py-1.5 text-xs sm:text-sm font-bold tracking-wide">
          3. ADDRESS
        </div>
        <div className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-12 gap-4 border-b border-slate-800">
          <div className="sm:col-span-6">
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Permanent Address *
            </label>
            <input
              type="text"
              required
              maxLength={260}
              value={form.permanentAddress}
              onChange={(e) => setForm({ ...form, permanentAddress: e.target.value })}
              placeholder="Street / Mohallah / Chak"
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>
          <div className="sm:col-span-3">
            <label className="block text-xs font-bold text-slate-700 mb-1">City</label>
            <input
              type="text"
              maxLength={60}
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>
          <div className="sm:col-span-3">
            <label className="block text-xs font-bold text-slate-700 mb-1">District</label>
            <input
              type="text"
              maxLength={60}
              value={form.district}
              onChange={(e) => setForm({ ...form, district: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>
        </div>

        {/* Section 4: Documents Submitted */}
        <div className="bg-emerald-600 text-white px-4 py-1.5 text-xs sm:text-sm font-bold tracking-wide">
          4. DOCUMENTS SUBMITTED
        </div>
        <div className="p-4 sm:p-5 space-y-3 border-b border-slate-800">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {ADMISSION_DOCUMENT_OPTIONS.map((docLabel) => (
              <label
                key={docLabel}
                className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-800 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={form.documentsSubmitted.includes(docLabel)}
                  onChange={() => toggleDocument(docLabel)}
                  className="w-4 h-4 accent-emerald-700 rounded"
                />
                <span>{docLabel}</span>
              </label>
            ))}
          </div>
          <div className="max-w-md">
            <label className="block text-xs font-bold text-slate-700 mb-1">Other Document (Optional)</label>
            <input
              type="text"
              maxLength={120}
              value={form.otherDocument}
              onChange={(e) => setForm({ ...form, otherDocument: e.target.value })}
              placeholder="Specify any additional document"
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>
        </div>

        {/* Section 5: Parent / Guardian Declaration */}
        <div className="bg-emerald-600 text-white px-4 py-1.5 text-xs sm:text-sm font-bold tracking-wide">
          5. PARENT / GUARDIAN DECLARATION
        </div>
        <div className="p-4 sm:p-5 space-y-4 border-b border-slate-800">
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={form.declarationAccepted}
              onChange={(e) => setForm({ ...form, declarationAccepted: e.target.checked })}
              className="w-4 h-4 mt-1 accent-emerald-700 shrink-0"
            />
            <span className="text-xs sm:text-sm text-slate-800 leading-relaxed">
              {SCHOOL_FORM_DECLARATION}
            </span>
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Parent / Guardian Signature (Full Name) *
              </label>
              <input
                type="text"
                required
                maxLength={120}
                value={form.parentSignature}
                onChange={(e) => setForm({ ...form, parentSignature: e.target.value })}
                placeholder="Type full name"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Student Signature (Optional)
              </label>
              <input
                type="text"
                maxLength={120}
                value={form.studentSignature}
                onChange={(e) => setForm({ ...form, studentSignature: e.target.value })}
                placeholder="Optional"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Date</label>
              <input
                type="text"
                disabled
                value={form.appliedDate}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-600 tabular-nums"
              />
            </div>
          </div>
        </div>

        {/* Section 6: For Office Use Only (Read-Only Summary) */}
        <div className="bg-emerald-600 text-white px-4 py-1.5 text-xs sm:text-sm font-bold tracking-wide">
          6. FOR OFFICE USE ONLY
        </div>
        <div className="p-4 sm:p-5 bg-slate-50 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-600">
          <div>
            <span className="font-bold text-slate-800">Admission Status:</span> Pending (filled by office)
          </div>
          <div>
            <span className="font-bold text-slate-800">Admission No. / Section:</span> Assigned on approval
          </div>
          <div>
            <span className="font-bold text-slate-800">Fee / Challan No.:</span> Issued at campus office
          </div>
        </div>

        {/* Error & Submit Bar */}
        <div className="p-4 sm:px-5 bg-white border-t border-slate-200 space-y-3">
          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-800 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-[11px] text-slate-500">
              Your photo stays on your device for printing only and is not uploaded publicly.
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  printOfficialAdmissionForm(
                    {
                      ...form,
                      referenceNo: 'DRAFT',
                      source: 'Online Form',
                      status: 'Pending',
                    },
                    { photoDataUrl: photoPreview }
                  )
                }
                className="min-h-[42px] px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Print Preview</span>
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="min-h-[42px] px-5 py-2 rounded-xl bg-emerald-900 hover:bg-emerald-800 disabled:opacity-60 text-white text-xs font-bold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <Send className="w-4 h-4 text-amber-300" />
                <span>{submitting ? 'Submitting...' : 'Submit Admission Form'}</span>
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

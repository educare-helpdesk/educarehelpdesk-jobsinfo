import React, { useMemo, useState } from 'react';
import {
  Search,
  Printer,
  Download,
  CheckCircle2,
  Trash2,
  X,
  ClipboardCheck,
  FileSpreadsheet,
  FilePlus2,
} from 'lucide-react';
import {
  AdmissionReviewStatus,
  SCHOOL_SECTIONS,
  SchoolAdmissionDoc,
  SchoolGoogleFormDoc,
  SchoolSettingsDoc,
  SchoolStudentDoc,
  getTodayIso,
} from '../../types/schoolTypes';
import { exportAdmissionsToExcel, printOfficialAdmissionForm } from '../../utils/schoolExports';
import { OnlineAdmissionForm } from './OnlineAdmissionForm';
import { SchoolGoogleFormsTab } from './SchoolGoogleFormsTab';

interface SchoolAdmissionsTabProps {
  settings: SchoolSettingsDoc;
  admissions: SchoolAdmissionDoc[];
  linkedForms: SchoolGoogleFormDoc[];
  studentsCount: number;
  onSaveAdmission: (
    data: Omit<SchoolAdmissionDoc, 'id' | 'ownerEmail'>,
    existingId?: string
  ) => Promise<void>;
  onDeleteAdmission: (id: string) => Promise<void>;
  onEnrollApprovedStudent: (
    admission: SchoolAdmissionDoc,
    studentData: Omit<SchoolStudentDoc, 'id' | 'ownerUid' | 'ownerEmail'>,
    officeUpdate: {
      admissionNo: string;
      assignedSection: string;
      feeChallanNo: string;
      officeRemarks: string;
    }
  ) => Promise<void>;
  onSaveLinkedForm: (
    data: Omit<SchoolGoogleFormDoc, 'id' | 'ownerUid' | 'ownerEmail'>,
    existingId?: string
  ) => Promise<void>;
  onDeleteLinkedForm: (id: string) => Promise<void>;
  onAdmissionCreatedLocal: (adm: SchoolAdmissionDoc) => void;
}

type AdmissionsSubView = 'queue' | 'google-form' | 'fill-form';

export const SchoolAdmissionsTab: React.FC<SchoolAdmissionsTabProps> = ({
  settings,
  admissions,
  linkedForms,
  studentsCount,
  onSaveAdmission,
  onDeleteAdmission,
  onEnrollApprovedStudent,
  onSaveLinkedForm,
  onDeleteLinkedForm,
  onAdmissionCreatedLocal,
}) => {
  const [subView, setSubView] = useState<AdmissionsSubView>('queue');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | AdmissionReviewStatus>('All');

  const [reviewing, setReviewing] = useState<SchoolAdmissionDoc | null>(null);
  const [reviewStatus, setReviewStatus] = useState<AdmissionReviewStatus>('Pending');
  const [admissionNo, setAdmissionNo] = useState('');
  const [assignedSection, setAssignedSection] = useState('A');
  const [feeChallanNo, setFeeChallanNo] = useState('');
  const [monthlyFee, setMonthlyFee] = useState(1500);
  const [admissionFee, setAdmissionFee] = useState(5000);
  const [officeRemarks, setOfficeRemarks] = useState('');
  const [savingReview, setSavingReview] = useState(false);

  const [confirmDeleteAdm, setConfirmDeleteAdm] = useState<SchoolAdmissionDoc | null>(null);

  const counts = useMemo(() => {
    const pending = admissions.filter((a) => a.status === 'Pending').length;
    const approved = admissions.filter((a) => a.status === 'Approved').length;
    const notApproved = admissions.filter((a) => a.status === 'Not Approved').length;
    return { total: admissions.length, pending, approved, notApproved };
  }, [admissions]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return admissions.filter((a) => {
      if (statusFilter !== 'All' && a.status !== statusFilter) return false;
      if (!q) return true;
      return (
        a.studentName.toLowerCase().includes(q) ||
        a.fatherName.toLowerCase().includes(q) ||
        a.referenceNo.toLowerCase().includes(q) ||
        a.mobileNo.toLowerCase().includes(q) ||
        a.classApplied.toLowerCase().includes(q)
      );
    });
  }, [admissions, search, statusFilter]);

  const openReviewModal = (adm: SchoolAdmissionDoc) => {
    setReviewing(adm);
    setReviewStatus(adm.status);
    setAdmissionNo(adm.admissionNo || `EKGS-${1001 + studentsCount + counts.approved}`);
    setAssignedSection(adm.assignedSection || 'A');
    setFeeChallanNo(adm.feeChallanNo || '');
    setMonthlyFee(1500);
    setAdmissionFee(5000);
    setOfficeRemarks(adm.officeRemarks || '');
  };

  const handleSaveReview = async (enrollStudent: boolean) => {
    if (!reviewing) return;
    setSavingReview(true);
    try {
      const nextStatus: AdmissionReviewStatus = enrollStudent ? 'Approved' : reviewStatus;
      if (enrollStudent && !reviewing.enrolledStudentId) {
        await onEnrollApprovedStudent(
          reviewing,
          {
            admissionNo: admissionNo.trim() || `EKGS-${1001 + studentsCount}`,
            rollNo: String(studentsCount + 1),
            fullName: reviewing.studentName,
            fatherName: reviewing.fatherName,
            gender: reviewing.gender,
            dob: reviewing.dob,
            bForm: reviewing.bForm,
            className: reviewing.classApplied,
            section: assignedSection || 'A',
            phone: reviewing.mobileNo,
            address: [reviewing.permanentAddress, reviewing.city, reviewing.district]
              .filter(Boolean)
              .join(', '),
            monthlyFee: Math.max(0, Number(monthlyFee) || 0),
            admissionFee: Math.max(0, Number(admissionFee) || 0),
            status: 'Active',
            admissionDate: getTodayIso(),
            remarks: `Admitted from ${reviewing.source} (${reviewing.referenceNo})`,
          },
          {
            admissionNo: admissionNo.trim(),
            assignedSection: assignedSection || 'A',
            feeChallanNo: feeChallanNo.trim(),
            officeRemarks: officeRemarks.trim(),
          }
        );
      } else {
        await onSaveAdmission(
          {
            ...reviewing,
            status: nextStatus,
            admissionNo: admissionNo.trim(),
            assignedSection: assignedSection || 'A',
            feeChallanNo: feeChallanNo.trim(),
            officeRemarks: officeRemarks.trim(),
            approvedDate: nextStatus === 'Approved' ? reviewing.approvedDate || getTodayIso() : '',
          },
          reviewing.id
        );
      }
      setReviewing(null);
    } finally {
      setSavingReview(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Sub-navigation segmented bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-2 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl overflow-x-auto">
          {(
            [
              { id: 'queue', label: `Applications (${counts.total})`, icon: ClipboardCheck },
              { id: 'google-form', label: 'Google Form Builder', icon: FileSpreadsheet },
              { id: 'fill-form', label: 'New Online Form', icon: FilePlus2 },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = subView === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSubView(tab.id)}
                className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
                  active
                    ? 'bg-white text-slate-900 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0 pr-1">
          <button
            type="button"
            onClick={() => printOfficialAdmissionForm(null, { isBlank: true })}
            className="min-h-[36px] px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Blank Paper Form</span>
          </button>
          {subView === 'queue' && admissions.length > 0 && (
            <button
              type="button"
              onClick={() => exportAdmissionsToExcel(admissions)}
              className="min-h-[36px] px-3 py-1.5 rounded-lg bg-emerald-900 hover:bg-emerald-800 text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export Excel</span>
            </button>
          )}
        </div>
      </div>

      {subView === 'google-form' && (
        <SchoolGoogleFormsTab
          settings={settings}
          linkedForms={linkedForms}
          admissions={admissions}
          onSaveLinkedForm={onSaveLinkedForm}
          onDeleteLinkedForm={onDeleteLinkedForm}
          onImportAdmission={(data) => onSaveAdmission(data)}
        />
      )}

      {subView === 'fill-form' && (
        <OnlineAdmissionForm
          defaultSession={settings.academicSession}
          googleFormUrl={linkedForms[0]?.responderUri || ''}
          embedded
          onSubmitted={(adm) => {
            onAdmissionCreatedLocal(adm);
          }}
        />
      )}

      {subView === 'queue' && (
        <div className="space-y-4">
          {/* KPI Summary Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { label: 'Total Applications', value: counts.total, note: 'Online & Google Forms' },
              { label: 'Pending Review', value: counts.pending, note: 'Awaiting office check' },
              { label: 'Approved', value: counts.approved, note: 'Ready or enrolled' },
              { label: 'Not Approved', value: counts.notApproved, note: 'Archived / declined' },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="bg-white border border-slate-200 rounded-2xl p-4 space-y-1"
              >
                <div className="text-xs text-slate-500">{kpi.label}</div>
                <div className="text-2xl font-bold text-slate-900 tabular-nums">{kpi.value}</div>
                <div className="text-[11px] text-slate-500">{kpi.note}</div>
              </div>
            ))}
          </div>

          {/* Filters & Table */}
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="relative flex-1 max-w-sm">
                <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search student, father, phone, or ref..."
                  className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl overflow-x-auto">
                {(['All', 'Pending', 'Approved', 'Not Approved'] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer ${
                      statusFilter === st
                        ? 'bg-white text-slate-900 shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="p-10 text-center space-y-2">
                <p className="text-sm font-semibold text-slate-700">No admission applications found</p>
                <p className="text-xs text-slate-500">
                  Share the public Online Admission Form or connect a Google Form to start collecting parent submissions.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold">
                      <th className="py-2.5 px-4">Ref / Date</th>
                      <th className="py-2.5 px-4">Student &amp; Father</th>
                      <th className="py-2.5 px-4">Class</th>
                      <th className="py-2.5 px-4">Mobile</th>
                      <th className="py-2.5 px-4">Source</th>
                      <th className="py-2.5 px-4">Status</th>
                      <th className="py-2.5 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filtered.map((a) => (
                      <tr key={a.id} className="hover:bg-slate-50">
                        <td className="py-3 px-4 whitespace-nowrap">
                          <div className="font-mono font-semibold text-slate-900 tabular-nums">
                            {a.referenceNo}
                          </div>
                          <div className="text-[11px] text-slate-500 tabular-nums">
                            {a.appliedDate}
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="font-bold text-slate-900">{a.studentName}</div>
                          <div className="text-[11px] text-slate-500">S/O or D/O {a.fatherName}</div>
                        </td>
                        <td className="py-3 px-4 text-slate-700 whitespace-nowrap">
                          {a.classApplied}
                          {a.assignedSection ? ` - ${a.assignedSection}` : ''}
                        </td>
                        <td className="py-3 px-4 text-slate-700 tabular-nums whitespace-nowrap">
                          {a.mobileNo}
                        </td>
                        <td className="py-3 px-4 text-slate-600 whitespace-nowrap">{a.source}</td>
                        <td className="py-3 px-4 whitespace-nowrap">
                          <span
                            className={`font-semibold ${
                              a.status === 'Approved'
                                ? 'text-emerald-700'
                                : a.status === 'Not Approved'
                                  ? 'text-rose-700'
                                  : 'text-amber-700'
                            }`}
                          >
                            {a.status}
                          </span>
                          {a.enrolledStudentId && (
                            <span className="text-[11px] text-slate-500 block">Enrolled</span>
                          )}
                        </td>
                        <td className="py-3 px-4 text-right whitespace-nowrap space-x-1.5">
                          <button
                            type="button"
                            onClick={() => openReviewModal(a)}
                            className="min-h-[32px] px-2.5 py-1 rounded-lg bg-emerald-900 hover:bg-emerald-800 text-white font-semibold cursor-pointer"
                          >
                            Review
                          </button>
                          <button
                            type="button"
                            onClick={() => printOfficialAdmissionForm(a)}
                            className="min-h-[32px] px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 cursor-pointer"
                            title="Print Official Admission Form"
                          >
                            <Printer className="w-3.5 h-3.5 inline" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteAdm(a)}
                            className="min-h-[32px] px-2 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 cursor-pointer"
                            title="Delete Application"
                          >
                            <Trash2 className="w-3.5 h-3.5 inline" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Office Use Only Review Modal */}
      {reviewing && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl">
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  For Office Use Only — {reviewing.studentName}
                </h3>
                <p className="text-xs text-slate-500 tabular-nums">
                  {reviewing.referenceNo} · {reviewing.classApplied} · Father: {reviewing.fatherName} ·{' '}
                  {reviewing.mobileNo}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setReviewing(null)}
                className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4 text-xs">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-700">
                <div><strong>Gender / DOB:</strong> {reviewing.gender} · {reviewing.dob || '—'}</div>
                <div><strong>B-Form:</strong> <span className="tabular-nums">{reviewing.bForm || '—'}</span></div>
                <div><strong>Father CNIC:</strong> <span className="tabular-nums">{reviewing.fatherCnic || '—'}</span></div>
                <div><strong>Mother:</strong> {reviewing.motherName || '—'}</div>
                <div className="sm:col-span-2">
                  <strong>Address:</strong> {reviewing.permanentAddress}, {reviewing.city}, {reviewing.district}
                </div>
                <div className="sm:col-span-2">
                  <strong>Documents:</strong>{' '}
                  {reviewing.documentsSubmitted.length > 0
                    ? reviewing.documentsSubmitted.join(', ')
                    : 'None checked'}
                  {reviewing.otherDocument ? ` · Other: ${reviewing.otherDocument}` : ''}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Admission Status</label>
                  <select
                    value={reviewStatus}
                    onChange={(e) => setReviewStatus(e.target.value as AdmissionReviewStatus)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white text-sm"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Approved">Approved</option>
                    <option value="Not Approved">Not Approved</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Assigned Admission No.</label>
                  <input
                    type="text"
                    maxLength={40}
                    value={admissionNo}
                    onChange={(e) => setAdmissionNo(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Class / Section</label>
                  <select
                    value={assignedSection}
                    onChange={(e) => setAssignedSection(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white text-sm"
                  >
                    {SCHOOL_SECTIONS.map((s) => (
                      <option key={s} value={s}>
                        {reviewing.classApplied} - {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Fee / Challan No.</label>
                  <input
                    type="text"
                    maxLength={40}
                    value={feeChallanNo}
                    onChange={(e) => setFeeChallanNo(e.target.value)}
                    placeholder="e.g. CH-2026-101"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
                  />
                </div>
                {!reviewing.enrolledStudentId && (
                  <>
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Monthly Tuition Fee (Rs.)</label>
                      <input
                        type="number"
                        min={0}
                        value={monthlyFee}
                        onChange={(e) => setMonthlyFee(Number(e.target.value))}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Admission Fee (Rs.)</label>
                      <input
                        type="number"
                        min={0}
                        value={admissionFee}
                        onChange={(e) => setAdmissionFee(Number(e.target.value))}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm tabular-nums"
                      />
                    </div>
                  </>
                )}
                <div className="sm:col-span-2">
                  <label className="block font-bold text-slate-700 mb-1">Principal / Office Remarks</label>
                  <textarea
                    rows={2}
                    maxLength={300}
                    value={officeRemarks}
                    onChange={(e) => setOfficeRemarks(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
                  />
                </div>
              </div>
            </div>

            <div className="px-5 py-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() =>
                  printOfficialAdmissionForm({
                    ...reviewing,
                    status: reviewStatus,
                    admissionNo,
                    assignedSection,
                    feeChallanNo,
                    officeRemarks,
                  })
                }
                className="min-h-[40px] px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Print Form</span>
              </button>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={savingReview}
                  onClick={() => handleSaveReview(false)}
                  className="min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
                >
                  Save Decision
                </button>
                {!reviewing.enrolledStudentId && (
                  <button
                    type="button"
                    disabled={savingReview}
                    onClick={() => handleSaveReview(true)}
                    className="min-h-[40px] px-4 py-2 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4 text-amber-300" />
                    <span>{savingReview ? 'Enrolling...' : 'Approve & Enroll Student'}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {confirmDeleteAdm && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <h3 className="text-base font-bold text-slate-900">Delete Admission Application?</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Permanently remove the application for <strong>{confirmDeleteAdm.studentName}</strong> ({confirmDeleteAdm.referenceNo})?
              This action cannot be undone.
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmDeleteAdm(null)}
                className="min-h-[40px] px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={async () => {
                  const id = confirmDeleteAdm.id;
                  setConfirmDeleteAdm(null);
                  await onDeleteAdmission(id);
                }}
                className="min-h-[40px] px-4 py-2 rounded-xl bg-rose-700 hover:bg-rose-600 text-white text-xs font-bold cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useMemo, useState } from 'react';
import {
  Plus,
  Search,
  Edit3,
  Trash2,
  Printer,
  FileSpreadsheet,
  FileDown,
  X,
  IdCard,
} from 'lucide-react';
import {
  SCHOOL_CLASSES,
  SCHOOL_SECTIONS,
  SchoolSettingsDoc,
  SchoolStudentDoc,
  StudentStatus,
  formatCurrency,
  getTodayIso,
} from '../../types/schoolTypes';
import {
  exportStudentsExcel,
  exportStudentsPdf,
  printStudentCertificate,
  printStudentIdCard,
} from '../../utils/schoolExports';

interface SchoolStudentsTabProps {
  settings: SchoolSettingsDoc;
  students: SchoolStudentDoc[];
  onSaveStudent: (student: Omit<SchoolStudentDoc, 'id' | 'ownerUid' | 'ownerEmail'>, existingId?: string) => Promise<void>;
  onDeleteStudent: (id: string) => Promise<void>;
}

const EMPTY_FORM: Omit<SchoolStudentDoc, 'id' | 'ownerUid' | 'ownerEmail'> = {
  admissionNo: '',
  rollNo: '',
  fullName: '',
  fatherName: '',
  gender: 'Male',
  dob: '',
  bForm: '',
  className: 'Playgroup',
  section: 'A',
  phone: '',
  address: '',
  monthlyFee: 1500,
  admissionFee: 2000,
  status: 'Active',
  admissionDate: getTodayIso(),
  remarks: '',
};

export const SchoolStudentsTab: React.FC<SchoolStudentsTabProps> = ({
  settings,
  students,
  onSaveStudent,
  onDeleteStudent,
}) => {
  const [search, setSearch] = useState('');
  const [classFilter, setClassFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState<'All' | StudentStatus>('All');
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [certStudent, setCertStudent] = useState<SchoolStudentDoc | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return students
      .filter((s) => {
        if (classFilter !== 'All' && s.className !== classFilter) return false;
        if (statusFilter !== 'All' && s.status !== statusFilter) return false;
        if (!q) return true;
        return (
          s.fullName.toLowerCase().includes(q) ||
          s.fatherName.toLowerCase().includes(q) ||
          s.admissionNo.toLowerCase().includes(q) ||
          s.phone.toLowerCase().includes(q) ||
          s.rollNo.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => a.className.localeCompare(b.className) || a.fullName.localeCompare(b.fullName));
  }, [students, search, classFilter, statusFilter]);

  const openAdd = () => {
    const nextNum = 1001 + students.length;
    setEditingId(undefined);
    setForm({
      ...EMPTY_FORM,
      admissionNo: `EKGS-${nextNum}`,
      rollNo: String(students.length + 1),
      admissionDate: getTodayIso(),
    });
    setShowModal(true);
  };

  const openEdit = (s: SchoolStudentDoc) => {
    setEditingId(s.id);
    setForm({
      admissionNo: s.admissionNo,
      rollNo: s.rollNo,
      fullName: s.fullName,
      fatherName: s.fatherName,
      gender: s.gender,
      dob: s.dob,
      bForm: s.bForm,
      className: s.className,
      section: s.section,
      phone: s.phone,
      address: s.address,
      monthlyFee: s.monthlyFee,
      admissionFee: s.admissionFee,
      status: s.status,
      admissionDate: s.admissionDate,
      remarks: s.remarks,
    });
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.fatherName.trim()) return;
    setSaving(true);
    try {
      await onSaveStudent(form, editingId);
      setShowModal(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Admissions &amp; Students Registry</h2>
            <p className="text-xs text-slate-500 tabular-nums">
              Showing {filtered.length} of {students.length} students · Playgroup to Grade 10
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => exportStudentsExcel(filtered, settings.schoolName)}
              className="min-h-[38px] px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-700" />
              <span>Export Excel</span>
            </button>
            <button
              type="button"
              onClick={() => exportStudentsPdf(filtered, settings)}
              className="min-h-[38px] px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <FileDown className="w-3.5 h-3.5 text-slate-700" />
              <span>Export PDF</span>
            </button>
            <button
              type="button"
              onClick={openAdd}
              className="min-h-[38px] px-4 py-1.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <Plus className="w-4 h-4 text-amber-300" />
              <span>Add Student</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
          <div className="sm:col-span-6 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, father, admission #, roll # or phone..."
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-emerald-700"
            />
          </div>
          <div className="sm:col-span-3">
            <select
              value={classFilter}
              onChange={(e) => setClassFilter(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-900"
            >
              <option value="All">All Classes</option>
              {SCHOOL_CLASSES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-3">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'All' | StudentStatus)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-900"
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active</option>
              <option value="On Leave">On Leave</option>
              <option value="Promoted">Promoted</option>
              <option value="Withdrawn">Withdrawn</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <p className="text-sm font-bold text-slate-800">No students match the current view.</p>
            <p className="text-xs text-slate-500">Click &ldquo;Add Student&rdquo; to register a new admission.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                  <th className="py-3 px-4 font-bold whitespace-nowrap">Adm / Roll</th>
                  <th className="py-3 px-4 font-bold">Student &amp; Father</th>
                  <th className="py-3 px-4 font-bold whitespace-nowrap">Class / Sec</th>
                  <th className="py-3 px-4 font-bold whitespace-nowrap">Phone</th>
                  <th className="py-3 px-4 font-bold text-right whitespace-nowrap">Monthly Fee</th>
                  <th className="py-3 px-4 font-bold whitespace-nowrap">Status</th>
                  <th className="py-3 px-4 font-bold text-right whitespace-nowrap">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filtered.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 px-4 font-mono whitespace-nowrap">
                      <div className="font-bold text-slate-900">{s.admissionNo}</div>
                      <div className="text-[11px] text-slate-500 tabular-nums">Roll #{s.rollNo || '-'}</div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-900">{s.fullName}</div>
                      <div className="text-[11px] text-slate-500">
                        {s.gender === 'Female' ? 'D/O' : 'S/O'} {s.fatherName}
                      </div>
                    </td>
                    <td className="py-3 px-4 font-semibold text-slate-800 whitespace-nowrap">
                      {s.className} - {s.section}
                    </td>
                    <td className="py-3 px-4 font-mono text-slate-700 whitespace-nowrap tabular-nums">
                      {s.phone || '-'}
                    </td>
                    <td className="py-3 px-4 text-right font-mono font-bold text-slate-900 whitespace-nowrap tabular-nums">
                      {formatCurrency(s.monthlyFee)}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap font-semibold">
                      <span
                        className={
                          s.status === 'Active'
                            ? 'text-emerald-800'
                            : s.status === 'Withdrawn'
                            ? 'text-rose-700'
                            : 'text-amber-700'
                        }
                      >
                        {s.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => printStudentIdCard(s, settings)}
                          title="Print Student ID Card"
                          className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-700 cursor-pointer"
                        >
                          <IdCard className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setCertStudent(s)}
                          title="Print Certificate"
                          className="p-1.5 rounded-lg hover:bg-slate-100 text-emerald-700 cursor-pointer"
                        >
                          <Printer className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => openEdit(s)}
                          title="Edit Student"
                          className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-700 cursor-pointer"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        {confirmDeleteId === s.id ? (
                          <button
                            type="button"
                            onClick={async () => {
                              await onDeleteStudent(s.id);
                              setConfirmDeleteId(null);
                            }}
                            className="px-2 py-1 rounded-lg bg-rose-700 text-white text-[11px] font-bold cursor-pointer"
                          >
                            Confirm
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(s.id)}
                            title="Delete Student"
                            className="p-1.5 rounded-lg hover:bg-rose-50 text-rose-700 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add / Edit Student Modal */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 flex items-center justify-center p-4"
          onClick={() => setShowModal(false)}
        >
          <form
            onSubmit={handleSubmit}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 p-5 sm:p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">
                {editingId ? 'Edit Student Record' : 'New Student Admission'}
              </h3>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <label className="space-y-1">
                <span className="font-semibold text-slate-700">Admission No *</span>
                <input
                  required
                  value={form.admissionNo}
                  onChange={(e) => setForm({ ...form, admissionNo: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-700">Roll No</span>
                <input
                  value={form.rollNo}
                  onChange={(e) => setForm({ ...form, rollNo: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-700">Student Full Name *</span>
                <input
                  required
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-700">Father / Guardian Name *</span>
                <input
                  required
                  value={form.fatherName}
                  onChange={(e) => setForm({ ...form, fatherName: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-700">Class</span>
                <select
                  value={form.className}
                  onChange={(e) => setForm({ ...form, className: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                >
                  {SCHOOL_CLASSES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </label>
              <div className="grid grid-cols-2 gap-2">
                <label className="space-y-1">
                  <span className="font-semibold text-slate-700">Section</span>
                  <select
                    value={form.section}
                    onChange={(e) => setForm({ ...form, section: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                  >
                    {SCHOOL_SECTIONS.map((sec) => (
                      <option key={sec} value={sec}>{sec}</option>
                    ))}
                  </select>
                </label>
                <label className="space-y-1">
                  <span className="font-semibold text-slate-700">Gender</span>
                  <select
                    value={form.gender}
                    onChange={(e) => setForm({ ...form, gender: e.target.value as 'Male' | 'Female' })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </label>
              </div>
              <label className="space-y-1">
                <span className="font-semibold text-slate-700">Date of Birth</span>
                <input
                  type="date"
                  value={form.dob}
                  onChange={(e) => setForm({ ...form, dob: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-700">B-Form / CNIC</span>
                <input
                  value={form.bForm}
                  onChange={(e) => setForm({ ...form, bForm: e.target.value })}
                  placeholder="38101-1234567-1"
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl font-mono"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-700">Parent Phone</span>
                <input
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="0300-1234567"
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl font-mono"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-700">Admission Date</span>
                <input
                  type="date"
                  value={form.admissionDate}
                  onChange={(e) => setForm({ ...form, admissionDate: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-700">Monthly Tuition Fee (PKR)</span>
                <input
                  type="number"
                  min={0}
                  value={form.monthlyFee}
                  onChange={(e) => setForm({ ...form, monthlyFee: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl font-mono"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-700">Status</span>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value as StudentStatus })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                >
                  <option value="Active">Active</option>
                  <option value="On Leave">On Leave</option>
                  <option value="Promoted">Promoted</option>
                  <option value="Withdrawn">Withdrawn</option>
                </select>
              </label>
              <label className="space-y-1 sm:col-span-2">
                <span className="font-semibold text-slate-700">Home Address</span>
                <input
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                />
              </label>
              <label className="space-y-1 sm:col-span-2">
                <span className="font-semibold text-slate-700">Remarks</span>
                <input
                  value={form.remarks}
                  onChange={(e) => setForm({ ...form, remarks: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                />
              </label>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="min-h-[38px] px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="min-h-[38px] px-5 py-2 rounded-xl bg-emerald-900 hover:bg-emerald-800 disabled:opacity-60 text-white text-xs font-bold cursor-pointer"
              >
                {saving ? 'Saving...' : editingId ? 'Update Student' : 'Save Admission'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Print Certificate Picker Modal */}
      {certStudent && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 flex items-center justify-center p-4"
          onClick={() => setCertStudent(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-md w-full p-5 space-y-4 border border-slate-200 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">Print Student Certificate</h3>
                <p className="text-xs text-slate-500">
                  {certStudent.fullName} · {certStudent.className}-{certStudent.section}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCertStudent(null)}
                className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2">
              {(['Bonafide Certificate', 'Character Certificate', 'School Leaving Certificate'] as const).map(
                (type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => {
                      printStudentCertificate(certStudent, settings, type);
                      setCertStudent(null);
                    }}
                    className="w-full min-h-[42px] px-4 py-2 rounded-xl bg-slate-50 hover:bg-emerald-900 hover:text-white border border-slate-200 text-xs font-bold flex items-center justify-between cursor-pointer transition-colors"
                  >
                    <span>{type}</span>
                    <Printer className="w-4 h-4" />
                  </button>
                )
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

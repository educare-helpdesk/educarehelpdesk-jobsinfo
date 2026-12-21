import React, { useMemo, useState } from 'react';
import { Plus, Edit3, Trash2, Printer, CheckCircle2, X } from 'lucide-react';
import {
  SCHOOL_CLASSES,
  SchoolSettingsDoc,
  SchoolStaffDoc,
  StaffStatus,
  formatCurrency,
  getCurrentMonthKey,
  getTodayIso,
} from '../../types/schoolTypes';
import { printStaffSalarySlip } from '../../utils/schoolExports';

interface SchoolStaffTabProps {
  settings: SchoolSettingsDoc;
  staff: SchoolStaffDoc[];
  onSaveStaff: (member: Omit<SchoolStaffDoc, 'id' | 'ownerUid' | 'ownerEmail'>, existingId?: string) => Promise<void>;
  onDeleteStaff: (id: string) => Promise<void>;
}

const EMPTY_STAFF: Omit<SchoolStaffDoc, 'id' | 'ownerUid' | 'ownerEmail'> = {
  employeeId: '',
  fullName: '',
  guardianName: '',
  cnic: '',
  phone: '',
  qualification: '',
  designation: 'Teacher',
  assignedClass: 'Grade 1',
  subjectSpecialty: '',
  joiningDate: getTodayIso(),
  monthlySalary: 20000,
  salaryPaidMonth: '',
  status: 'Active',
};

export const SchoolStaffTab: React.FC<SchoolStaffTabProps> = ({
  settings,
  staff,
  onSaveStaff,
  onDeleteStaff,
}) => {
  const [payrollMonth, setPayrollMonth] = useState(getCurrentMonthKey());
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [form, setForm] = useState(EMPTY_STAFF);
  const [saving, setSaving] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const summary = useMemo(() => {
    const active = staff.filter((s) => s.status === 'Active');
    const totalPayroll = active.reduce((sum, s) => sum + s.monthlySalary, 0);
    const paidTotal = active
      .filter((s) => s.salaryPaidMonth === payrollMonth)
      .reduce((sum, s) => sum + s.monthlySalary, 0);
    return { activeCount: active.length, totalPayroll, paidTotal, pending: Math.max(0, totalPayroll - paidTotal) };
  }, [staff, payrollMonth]);

  const openAdd = () => {
    setEditingId(undefined);
    setForm({
      ...EMPTY_STAFF,
      employeeId: `EKGS-T${String(staff.length + 1).padStart(2, '0')}`,
      joiningDate: getTodayIso(),
    });
    setShowModal(true);
  };

  const openEdit = (m: SchoolStaffDoc) => {
    setEditingId(m.id);
    setForm({
      employeeId: m.employeeId,
      fullName: m.fullName,
      guardianName: m.guardianName,
      cnic: m.cnic,
      phone: m.phone,
      qualification: m.qualification,
      designation: m.designation,
      assignedClass: m.assignedClass,
      subjectSpecialty: m.subjectSpecialty,
      joiningDate: m.joiningDate,
      monthlySalary: m.monthlySalary,
      salaryPaidMonth: m.salaryPaidMonth,
      status: m.status,
    });
    setShowModal(true);
  };

  const handleTogglePaid = async (m: SchoolStaffDoc) => {
    const nextMonth = m.salaryPaidMonth === payrollMonth ? '' : payrollMonth;
    await onSaveStaff(
      {
        employeeId: m.employeeId,
        fullName: m.fullName,
        guardianName: m.guardianName,
        cnic: m.cnic,
        phone: m.phone,
        qualification: m.qualification,
        designation: m.designation,
        assignedClass: m.assignedClass,
        subjectSpecialty: m.subjectSpecialty,
        joiningDate: m.joiningDate,
        monthlySalary: m.monthlySalary,
        salaryPaidMonth: nextMonth,
        status: m.status,
      },
      m.id
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim()) return;
    setSaving(true);
    try {
      await onSaveStaff(form, editingId);
      setShowModal(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Teachers, Staff &amp; Payroll</h2>
          <p className="text-xs text-slate-500 tabular-nums">
            {summary.activeCount} Active · Total Payroll {formatCurrency(summary.totalPayroll)} · Paid {formatCurrency(summary.paidTotal)} · Pending {formatCurrency(summary.pending)}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="month"
            value={payrollMonth}
            onChange={(e) => setPayrollMonth(e.target.value)}
            className="min-h-[38px] px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-mono font-bold text-slate-900"
          />
          <button
            type="button"
            onClick={openAdd}
            className="min-h-[38px] px-4 py-1.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <Plus className="w-4 h-4 text-amber-300" />
            <span>Add Staff</span>
          </button>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        {staff.length === 0 ? (
          <div className="p-10 text-center text-xs text-slate-500">
            No teachers or staff members added yet. Click &ldquo;Add Staff&rdquo; to create your directory.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                  <th className="py-3 px-4 font-bold whitespace-nowrap">Emp ID</th>
                  <th className="py-3 px-4 font-bold">Name &amp; Qualification</th>
                  <th className="py-3 px-4 font-bold">Role / Class</th>
                  <th className="py-3 px-4 font-bold whitespace-nowrap">Phone</th>
                  <th className="py-3 px-4 font-bold text-right whitespace-nowrap">Salary</th>
                  <th className="py-3 px-4 font-bold whitespace-nowrap">Payroll ({payrollMonth})</th>
                  <th className="py-3 px-4 font-bold text-right whitespace-nowrap">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {staff.map((m) => {
                  const isPaid = m.salaryPaidMonth === payrollMonth;
                  return (
                    <tr key={m.id} className="hover:bg-slate-50/70">
                      <td className="py-3 px-4 font-mono font-bold text-slate-900 whitespace-nowrap">
                        {m.employeeId}
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-bold text-slate-900">{m.fullName}</div>
                        <div className="text-[11px] text-slate-500">
                          {m.qualification || '—'} · {m.subjectSpecialty || 'General'}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-semibold text-slate-800">{m.designation}</div>
                        <div className="text-[11px] text-slate-500">{m.assignedClass || '—'}</div>
                      </td>
                      <td className="py-3 px-4 font-mono text-slate-700 whitespace-nowrap tabular-nums">
                        {m.phone || '-'}
                      </td>
                      <td className="py-3 px-4 text-right font-mono font-bold text-slate-900 whitespace-nowrap tabular-nums">
                        {formatCurrency(m.monthlySalary)}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => handleTogglePaid(m)}
                          className={`min-h-[30px] px-2.5 py-1 rounded-lg text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer ${
                            isPaid
                              ? 'bg-emerald-800 text-white'
                              : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{isPaid ? 'Paid' : 'Mark Paid'}</span>
                        </button>
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => printStaffSalarySlip(m, settings, payrollMonth)}
                            title="Print Salary Slip"
                            className="p-1.5 rounded-lg hover:bg-slate-100 text-emerald-700 cursor-pointer"
                          >
                            <Printer className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => openEdit(m)}
                            title="Edit Staff"
                            className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-700 cursor-pointer"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          {confirmDeleteId === m.id ? (
                            <button
                              type="button"
                              onClick={async () => {
                                await onDeleteStaff(m.id);
                                setConfirmDeleteId(null);
                              }}
                              className="px-2 py-1 rounded-lg bg-rose-700 text-white text-[11px] font-bold cursor-pointer"
                            >
                              Confirm
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(m.id)}
                              title="Delete Staff"
                              className="p-1.5 rounded-lg hover:bg-rose-50 text-rose-700 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 flex items-center justify-center p-4"
          onClick={() => setShowModal(false)}
        >
          <form
            onSubmit={handleSubmit}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-5 sm:p-6 space-y-4 border border-slate-200 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">
                {editingId ? 'Edit Staff Member' : 'Add Teacher / Staff Member'}
              </h3>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <label className="space-y-1">
                <span className="font-semibold text-slate-700">Employee ID *</span>
                <input
                  required
                  value={form.employeeId}
                  onChange={(e) => setForm({ ...form, employeeId: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-700">Full Name *</span>
                <input
                  required
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-700">Father / Husband Name</span>
                <input
                  value={form.guardianName}
                  onChange={(e) => setForm({ ...form, guardianName: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-700">CNIC</span>
                <input
                  value={form.cnic}
                  onChange={(e) => setForm({ ...form, cnic: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl font-mono"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-700">Phone</span>
                <input
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl font-mono"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-700">Qualification</span>
                <input
                  value={form.qualification}
                  onChange={(e) => setForm({ ...form, qualification: e.target.value })}
                  placeholder="M.A, B.Ed, BS"
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-700">Designation</span>
                <input
                  value={form.designation}
                  onChange={(e) => setForm({ ...form, designation: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-700">Assigned Class</span>
                <select
                  value={form.assignedClass}
                  onChange={(e) => setForm({ ...form, assignedClass: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                >
                  <option value="All Classes">All Classes</option>
                  {SCHOOL_CLASSES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-700">Subject Specialty</span>
                <input
                  value={form.subjectSpecialty}
                  onChange={(e) => setForm({ ...form, subjectSpecialty: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-700">Monthly Salary (PKR)</span>
                <input
                  type="number"
                  min={0}
                  value={form.monthlySalary}
                  onChange={(e) => setForm({ ...form, monthlySalary: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl font-mono"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-700">Joining Date</span>
                <input
                  type="date"
                  value={form.joiningDate}
                  onChange={(e) => setForm({ ...form, joiningDate: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-700">Status</span>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value as StaffStatus })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                >
                  <option value="Active">Active</option>
                  <option value="On Leave">On Leave</option>
                  <option value="Resigned">Resigned</option>
                </select>
              </label>
            </div>
            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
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
                className="min-h-[38px] px-5 py-2 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-white text-xs font-bold cursor-pointer"
              >
                {saving ? 'Saving...' : 'Save Staff'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

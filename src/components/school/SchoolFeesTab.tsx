import React, { useMemo, useState } from 'react';
import {
  Plus,
  Printer,
  FileSpreadsheet,
  Wallet,
  Trash2,
  X,
  Layers,
} from 'lucide-react';
import {
  FeeStatus,
  SCHOOL_CLASSES,
  SchoolFeeVoucherDoc,
  SchoolSettingsDoc,
  SchoolStudentDoc,
  computeFeeTotals,
  formatCurrency,
  getCurrentMonthKey,
  getTodayIso,
} from '../../types/schoolTypes';
import { exportFeesExcel, printFeeVoucher3Copy } from '../../utils/schoolExports';

interface SchoolFeesTabProps {
  settings: SchoolSettingsDoc;
  students: SchoolStudentDoc[];
  fees: SchoolFeeVoucherDoc[];
  onSaveFee: (fee: Omit<SchoolFeeVoucherDoc, 'id' | 'ownerUid' | 'ownerEmail'>, existingId?: string) => Promise<void>;
  onBulkGenerateClassFees: (classFilter: string, billingMonth: string, dueDate: string) => Promise<number>;
  onDeleteFee: (id: string) => Promise<void>;
}

export const SchoolFeesTab: React.FC<SchoolFeesTabProps> = ({
  settings,
  students,
  fees,
  onSaveFee,
  onBulkGenerateClassFees,
  onDeleteFee,
}) => {
  const [monthFilter, setMonthFilter] = useState(getCurrentMonthKey());
  const [statusFilter, setStatusFilter] = useState<'All' | FeeStatus>('All');
  const [classFilter, setClassFilter] = useState('All');
  const [generating, setGenerating] = useState(false);

  const [paymentVoucher, setPaymentVoucher] = useState<SchoolFeeVoucherDoc | null>(null);
  const [payAmount, setPayAmount] = useState<number>(0);
  const [payNotes, setPayNotes] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [newTuition, setNewTuition] = useState(0);
  const [newExtra, setNewExtra] = useState(0);
  const [newDiscount, setNewDiscount] = useState(0);
  const [newLateFine, setNewLateFine] = useState(0);
  const [newPaid, setNewPaid] = useState(0);
  const [newNotes, setNewNotes] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return fees
      .filter((f) => {
        if (monthFilter && f.billingMonth !== monthFilter) return false;
        if (statusFilter !== 'All' && f.status !== statusFilter) return false;
        if (classFilter !== 'All' && f.className !== classFilter) return false;
        return true;
      })
      .sort((a, b) => a.className.localeCompare(b.className) || a.studentName.localeCompare(b.studentName));
  }, [fees, monthFilter, statusFilter, classFilter]);

  const summary = useMemo(() => {
    const billed = filtered.reduce((s, f) => s + f.totalAmount, 0);
    const collected = filtered.reduce((s, f) => s + f.paidAmount, 0);
    return { billed, collected, balance: Math.max(0, billed - collected), count: filtered.length };
  }, [filtered]);

  const handleBulkGenerate = async () => {
    setGenerating(true);
    try {
      const dueDayStr = String(settings.feeDueDay || 10).padStart(2, '0');
      const dueDate = `${monthFilter}-${dueDayStr}`;
      await onBulkGenerateClassFees(classFilter, monthFilter, dueDate);
    } finally {
      setGenerating(false);
    }
  };

  const openPaymentModal = (f: SchoolFeeVoucherDoc) => {
    setPaymentVoucher(f);
    setPayAmount(Math.max(0, f.totalAmount - f.paidAmount));
    setPayNotes(f.notes || '');
  };

  const handleRecordPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!paymentVoucher) return;
    const nextPaid = Math.min(paymentVoucher.totalAmount, paymentVoucher.paidAmount + Math.max(0, payAmount));
    await onSaveFee(
      {
        ...paymentVoucher,
        paidAmount: nextPaid,
        paidDate: getTodayIso(),
        notes: payNotes,
      },
      paymentVoucher.id
    );
    setPaymentVoucher(null);
  };

  const handleCreateSingleVoucher = async (e: React.FormEvent) => {
    e.preventDefault();
    const stu = students.find((s) => s.id === selectedStudentId);
    if (!stu) return;
    const dueDayStr = String(settings.feeDueDay || 10).padStart(2, '0');
    const totals = computeFeeTotals(newTuition, newExtra, newDiscount, newLateFine, newPaid);
    await onSaveFee({
      challanNo: `CH-${monthFilter.replace('-', '')}-${Math.floor(100 + Math.random() * 899)}`,
      studentId: stu.id,
      studentName: stu.fullName,
      fatherName: stu.fatherName,
      className: stu.className,
      section: stu.section,
      rollNo: stu.rollNo,
      billingMonth: monthFilter,
      tuitionFee: newTuition,
      extraFee: newExtra,
      discount: newDiscount,
      lateFine: newLateFine,
      totalAmount: totals.totalAmount,
      paidAmount: newPaid,
      dueDate: `${monthFilter}-${dueDayStr}`,
      paidDate: newPaid > 0 ? getTodayIso() : '',
      status: totals.status,
      notes: newNotes,
    });
    setShowAddModal(false);
  };

  return (
    <div className="space-y-5">
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Fee Management &amp; Challan Vouchers</h2>
            <p className="text-xs text-slate-500 tabular-nums">
              {summary.count} Vouchers · Billed {formatCurrency(summary.billed)} · Collected {formatCurrency(summary.collected)} · Pending {formatCurrency(summary.balance)}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={generating || students.length === 0}
              onClick={handleBulkGenerate}
              className="min-h-[38px] px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer disabled:opacity-50"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{generating ? 'Generating...' : 'Generate Class Vouchers'}</span>
            </button>
            <button
              type="button"
              onClick={() => exportFeesExcel(filtered, settings.schoolName)}
              className="min-h-[38px] px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-700" />
              <span>Excel</span>
            </button>
            <button
              type="button"
              onClick={() => {
                const first = students[0];
                setSelectedStudentId(first?.id || '');
                setNewTuition(first?.monthlyFee || 1500);
                setNewExtra(0);
                setNewDiscount(0);
                setNewLateFine(0);
                setNewPaid(0);
                setNewNotes('');
                setShowAddModal(true);
              }}
              className="min-h-[38px] px-4 py-1.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <Plus className="w-4 h-4 text-amber-300" />
              <span>New Voucher</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <input
            type="month"
            value={monthFilter}
            onChange={(e) => setMonthFilter(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-mono font-bold"
          />
          <select
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold"
          >
            <option value="All">All Classes</option>
            {SCHOOL_CLASSES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'All' | FeeStatus)}
            className="px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold"
          >
            <option value="All">All Statuses</option>
            <option value="Unpaid">Unpaid (Defaulters)</option>
            <option value="Partial">Partial Payment</option>
            <option value="Paid">Paid</option>
          </select>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-10 text-center text-xs text-slate-500">
            No vouchers found for {monthFilter}. Click &ldquo;Generate Class Vouchers&rdquo; to create monthly fee challans for active students.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                  <th className="py-3 px-4 font-bold whitespace-nowrap">Challan / Due</th>
                  <th className="py-3 px-4 font-bold">Student &amp; Class</th>
                  <th className="py-3 px-4 font-bold text-right whitespace-nowrap">Total</th>
                  <th className="py-3 px-4 font-bold text-right whitespace-nowrap">Paid</th>
                  <th className="py-3 px-4 font-bold text-right whitespace-nowrap">Balance</th>
                  <th className="py-3 px-4 font-bold whitespace-nowrap">Status</th>
                  <th className="py-3 px-4 font-bold text-right whitespace-nowrap">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filtered.map((f) => {
                  const balance = Math.max(0, f.totalAmount - f.paidAmount);
                  return (
                    <tr key={f.id} className="hover:bg-slate-50/70">
                      <td className="py-3 px-4 font-mono whitespace-nowrap">
                        <div className="font-bold text-slate-900">{f.challanNo}</div>
                        <div className="text-[11px] text-slate-500 tabular-nums">Due {f.dueDate}</div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-bold text-slate-900">{f.studentName}</div>
                        <div className="text-[11px] text-slate-500">
                          {f.className}-{f.section} · S/O {f.fatherName}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-slate-900 tabular-nums whitespace-nowrap">
                        {formatCurrency(f.totalAmount)}
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-emerald-800 font-semibold tabular-nums whitespace-nowrap">
                        {formatCurrency(f.paidAmount)}
                      </td>
                      <td className="py-3 px-4 text-right font-mono font-bold text-rose-700 tabular-nums whitespace-nowrap">
                        {formatCurrency(balance)}
                      </td>
                      <td className="py-3 px-4 font-semibold whitespace-nowrap">
                        <span
                          className={
                            f.status === 'Paid'
                              ? 'text-emerald-800'
                              : f.status === 'Partial'
                              ? 'text-amber-700'
                              : 'text-rose-700'
                          }
                        >
                          {f.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1">
                          {balance > 0 && (
                            <button
                              type="button"
                              onClick={() => openPaymentModal(f)}
                              title="Record Payment"
                              className="px-2 py-1 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                            >
                              <Wallet className="w-3 h-3" />
                              <span>Pay</span>
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => printFeeVoucher3Copy(f, settings)}
                            title="Print 3-Copy Voucher"
                            className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-700 cursor-pointer"
                          >
                            <Printer className="w-4 h-4" />
                          </button>
                          {confirmDeleteId === f.id ? (
                            <button
                              type="button"
                              onClick={async () => {
                                await onDeleteFee(f.id);
                                setConfirmDeleteId(null);
                              }}
                              className="px-2 py-1 rounded-lg bg-rose-700 text-white text-[11px] font-bold cursor-pointer"
                            >
                              Confirm
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(f.id)}
                              title="Delete Voucher"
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

      {/* Record Payment Modal */}
      {paymentVoucher && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 flex items-center justify-center p-4"
          onClick={() => setPaymentVoucher(null)}
        >
          <form
            onSubmit={handleRecordPayment}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-md w-full p-5 space-y-4 border border-slate-200 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">Record Fee Payment</h3>
                <p className="text-xs text-slate-500">
                  {paymentVoucher.studentName} · {paymentVoucher.challanNo}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPaymentVoucher(null)}
                className="p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="text-xs space-y-3">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 tabular-nums">
                Remaining Balance:{' '}
                <strong>{formatCurrency(Math.max(0, paymentVoucher.totalAmount - paymentVoucher.paidAmount))}</strong>
              </div>
              <label className="block space-y-1">
                <span className="font-semibold text-slate-700">Payment Received (PKR)</span>
                <input
                  type="number"
                  min={1}
                  max={Math.max(1, paymentVoucher.totalAmount - paymentVoucher.paidAmount)}
                  value={payAmount}
                  onChange={(e) => setPayAmount(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl font-mono font-bold"
                />
              </label>
              <label className="block space-y-1">
                <span className="font-semibold text-slate-700">Receipt Notes</span>
                <input
                  value={payNotes}
                  onChange={(e) => setPayNotes(e.target.value)}
                  placeholder="Cash received at school office"
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                />
              </label>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setPaymentVoucher(null)}
                className="min-h-[38px] px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="min-h-[38px] px-5 py-2 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-white text-xs font-bold cursor-pointer"
              >
                Confirm Payment
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Create Single Voucher Modal */}
      {showAddModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 flex items-center justify-center p-4"
          onClick={() => setShowAddModal(false)}
        >
          <form
            onSubmit={handleCreateSingleVoucher}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-md w-full p-5 space-y-4 border border-slate-200 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Create Fee Voucher</h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <label className="col-span-2 space-y-1">
                <span className="font-semibold text-slate-700">Student *</span>
                <select
                  required
                  value={selectedStudentId}
                  onChange={(e) => {
                    const id = e.target.value;
                    setSelectedStudentId(id);
                    const s = students.find((x) => x.id === id);
                    if (s) setNewTuition(s.monthlyFee);
                  }}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                >
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.fullName} ({s.className}-{s.section})
                    </option>
                  ))}
                </select>
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-700">Tuition Fee</span>
                <input
                  type="number"
                  min={0}
                  value={newTuition}
                  onChange={(e) => setNewTuition(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl font-mono"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-700">Exam / Transport</span>
                <input
                  type="number"
                  min={0}
                  value={newExtra}
                  onChange={(e) => setNewExtra(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl font-mono"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-700">Discount</span>
                <input
                  type="number"
                  min={0}
                  value={newDiscount}
                  onChange={(e) => setNewDiscount(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl font-mono"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-700">Late Fine</span>
                <input
                  type="number"
                  min={0}
                  value={newLateFine}
                  onChange={(e) => setNewLateFine(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl font-mono"
                />
              </label>
              <label className="col-span-2 space-y-1">
                <span className="font-semibold text-slate-700">Initial Paid Amount</span>
                <input
                  type="number"
                  min={0}
                  value={newPaid}
                  onChange={(e) => setNewPaid(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl font-mono"
                />
              </label>
              <label className="col-span-2 space-y-1">
                <span className="font-semibold text-slate-700">Notes</span>
                <input
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                />
              </label>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="min-h-[38px] px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="min-h-[38px] px-5 py-2 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-white text-xs font-bold cursor-pointer"
              >
                Save Voucher
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

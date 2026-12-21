import React, { useMemo } from 'react';
import {
  Users,
  UserCheck,
  Wallet,
  CalendarCheck,
  Plus,
  Receipt,
  Award,
  Sparkles,
  FileText,
} from 'lucide-react';
import {
  SCHOOL_CLASSES,
  SchoolAttendanceDoc,
  SchoolExamResultDoc,
  SchoolFeeVoucherDoc,
  SchoolNoticeDoc,
  SchoolSettingsDoc,
  SchoolStaffDoc,
  SchoolStudentDoc,
  formatCurrency,
  getCurrentMonthKey,
  getTodayIso,
} from '../../types/schoolTypes';

interface SchoolOverviewTabProps {
  settings: SchoolSettingsDoc;
  students: SchoolStudentDoc[];
  staff: SchoolStaffDoc[];
  attendance: SchoolAttendanceDoc[];
  fees: SchoolFeeVoucherDoc[];
  exams: SchoolExamResultDoc[];
  notices: SchoolNoticeDoc[];
  onNavigateModule: (module: string) => void;
  onSeedSampleData: () => void;
  seeding: boolean;
}

export const SchoolOverviewTab: React.FC<SchoolOverviewTabProps> = ({
  settings,
  students,
  staff,
  attendance,
  fees,
  exams,
  notices,
  onNavigateModule,
  onSeedSampleData,
  seeding,
}) => {
  const today = getTodayIso();
  const currentMonth = getCurrentMonthKey();

  const metrics = useMemo(() => {
    const activeStudents = students.filter((s) => s.status === 'Active');
    const activeStaff = staff.filter((s) => s.status === 'Active');
    const monthFees = fees.filter((f) => f.billingMonth === currentMonth);
    const feeTarget = monthFees.length > 0 ? monthFees : fees;
    const totalCollected = feeTarget.reduce((sum, f) => sum + (Number(f.paidAmount) || 0), 0);
    const totalBilled = feeTarget.reduce((sum, f) => sum + (Number(f.totalAmount) || 0), 0);
    const totalPending = Math.max(0, totalBilled - totalCollected);
    const unpaidCount = feeTarget.filter((f) => f.status !== 'Paid').length;

    const todayAtt = attendance.filter((a) => a.date === today);
    const attPresent = todayAtt.reduce((s, a) => s + a.presentCount, 0);
    const attTotal = todayAtt.reduce((s, a) => s + a.totalCount, 0);
    const attPct = attTotal > 0 ? Math.round((attPresent / attTotal) * 100) : null;

    const monthlyPayroll = activeStaff.reduce((s, t) => s + (Number(t.monthlySalary) || 0), 0);
    const paidStaffCount = activeStaff.filter((t) => t.salaryPaidMonth === currentMonth).length;

    return {
      activeStudents: activeStudents.length,
      totalStudents: students.length,
      boys: activeStudents.filter((s) => s.gender === 'Male').length,
      girls: activeStudents.filter((s) => s.gender === 'Female').length,
      activeStaff: activeStaff.length,
      monthlyPayroll,
      paidStaffCount,
      totalCollected,
      totalPending,
      unpaidCount,
      attPct,
      attMarkedClasses: todayAtt.length,
    };
  }, [students, staff, fees, attendance, today, currentMonth]);

  const classDistribution = useMemo(() => {
    const counts: Record<string, number> = {};
    students
      .filter((s) => s.status === 'Active')
      .forEach((s) => {
        counts[s.className] = (counts[s.className] || 0) + 1;
      });
    const maxCount = Math.max(1, ...Object.values(counts));
    return SCHOOL_CLASSES.map((cls) => ({
      className: cls,
      count: counts[cls] || 0,
      pct: Math.round(((counts[cls] || 0) / maxCount) * 100),
    })).filter((row) => row.count > 0 || ['Playgroup', 'Nursery', 'Prep', 'Grade 1', 'Grade 5'].includes(row.className));
  }, [students]);

  const recentNotices = notices.slice(0, 4);

  return (
    <div className="space-y-6">
      {/* Empty Database Quick Start Banner */}
      {students.length === 0 && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-base font-bold text-emerald-950">
              Welcome to {settings.schoolName}
            </h3>
            <p className="text-xs sm:text-sm text-emerald-900/80">
              Your school database is ready. Start adding admissions manually or load a small starter dataset (5 students, 3 teachers, fees, exams, notices, and timetable) to test every feature immediately.
            </p>
          </div>
          <button
            type="button"
            disabled={seeding}
            onClick={onSeedSampleData}
            className="min-h-[40px] px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-700 disabled:opacity-60 text-white text-xs font-bold inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>{seeding ? 'Loading Data...' : 'Load Sample Data'}</span>
          </button>
        </div>
      )}

      {/* KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Active Students</span>
            <Users className="w-4 h-4 text-emerald-700" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 tabular-nums">
            {metrics.activeStudents}
          </div>
          <div className="text-xs text-slate-500 tabular-nums">
            {metrics.boys} Boys · {metrics.girls} Girls · {metrics.totalStudents} Total
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Teachers &amp; Staff</span>
            <UserCheck className="w-4 h-4 text-emerald-700" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 tabular-nums">
            {metrics.activeStaff}
          </div>
          <div className="text-xs text-slate-500 tabular-nums">
            Payroll {formatCurrency(metrics.monthlyPayroll)} · {metrics.paidStaffCount} Paid
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Fee Collected ({currentMonth})</span>
            <Wallet className="w-4 h-4 text-emerald-700" />
          </div>
          <div className="text-2xl font-extrabold text-emerald-800 tabular-nums">
            {formatCurrency(metrics.totalCollected)}
          </div>
          <div className="text-xs text-slate-500 tabular-nums">
            Pending {formatCurrency(metrics.totalPending)} · {metrics.unpaidCount} Unpaid/Partial
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Today&apos;s Attendance</span>
            <CalendarCheck className="w-4 h-4 text-emerald-700" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 tabular-nums">
            {metrics.attPct !== null ? `${metrics.attPct}%` : '—'}
          </div>
          <div className="text-xs text-slate-500 tabular-nums">
            {metrics.attMarkedClasses > 0
              ? `${metrics.attMarkedClasses} class sheet(s) saved today`
              : 'Not marked yet for today'}
          </div>
        </div>
      </div>

      {/* Quick Actions Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
        <div className="text-sm font-bold text-slate-900">Quick School Actions</div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <button
            type="button"
            onClick={() => onNavigateModule('students')}
            className="min-h-[42px] px-3.5 py-2 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <Plus className="w-4 h-4 text-amber-300" />
            <span>New Admission</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateModule('attendance')}
            className="min-h-[42px] px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <CalendarCheck className="w-4 h-4 text-emerald-700" />
            <span>Mark Attendance</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateModule('fees')}
            className="min-h-[42px] px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <Receipt className="w-4 h-4 text-emerald-700" />
            <span>Fee Vouchers</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateModule('exams')}
            className="min-h-[42px] px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <Award className="w-4 h-4 text-emerald-700" />
            <span>Exam Results</span>
          </button>
        </div>
      </div>

      {/* Main Split: Class Strength + Recent Notices & School Info */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-base font-bold text-slate-900">Class-Wise Enrollment</h3>
              <p className="text-xs text-slate-500">
                Active student distribution · Session {settings.academicSession}
              </p>
            </div>
            <span className="text-xs font-semibold text-slate-600 tabular-nums">
              {exams.length} Exam Records
            </span>
          </div>

          <div className="space-y-3">
            {classDistribution.map((row) => (
              <div key={row.className} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-800">{row.className}</span>
                  <span className="font-mono text-slate-600 tabular-nums">
                    {row.count} {row.count === 1 ? 'student' : 'students'}
                  </span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-700 rounded-full transition-all"
                    style={{ width: `${row.count > 0 ? Math.max(8, row.pct) : 0}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Recent Notices &amp; Diary</h3>
              <button
                type="button"
                onClick={() => onNavigateModule('notices')}
                className="text-xs font-bold text-emerald-800 hover:underline whitespace-nowrap cursor-pointer"
              >
                Manage All
              </button>
            </div>

            {recentNotices.length === 0 ? (
              <div className="py-6 text-center text-xs text-slate-500">
                No notices or homework diary entries yet.
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {recentNotices.map((ntc) => (
                  <div key={ntc.id} className="py-2.5 space-y-0.5">
                    <div className="text-[11px] font-medium text-slate-500 tabular-nums">
                      {ntc.entryType} · {ntc.className} · {ntc.eventDate}
                    </div>
                    <div className="text-xs font-bold text-slate-900 line-clamp-1">
                      {ntc.title}
                    </div>
                    <p className="text-xs text-slate-600 line-clamp-2">{ntc.body}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3 text-xs text-slate-600">
            <div className="truncate">
              <span className="font-semibold text-slate-900">{settings.principalName}</span>
              {' · '}
              <span>{settings.phone}</span>
            </div>
            <button
              type="button"
              onClick={() => onNavigateModule('settings')}
              className="text-emerald-800 font-bold hover:underline inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Edit Profile</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

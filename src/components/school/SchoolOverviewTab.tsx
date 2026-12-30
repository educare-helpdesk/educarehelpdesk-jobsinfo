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
  ClipboardCheck,
  ArrowRight,
  School,
} from 'lucide-react';
import {
  SCHOOL_CLASSES,
  SCHOOL_OFFICIAL_PROFILE,
  SchoolAdmissionDoc,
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
  admissions?: SchoolAdmissionDoc[];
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
  admissions = [],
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
    const pendingAdmissions = admissions.filter((a) => a.status === 'Pending').length;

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
      pendingAdmissions,
    };
  }, [students, staff, fees, attendance, admissions, today, currentMonth]);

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
    })).filter(
      (row) =>
        row.count > 0 || ['Playgroup', 'Montessori', 'Nursery', 'Grade 1', 'Grade 5'].includes(row.className)
    );
  }, [students]);

  const recentNotices = notices.slice(0, 4);

  return (
    <div className="space-y-6">
      {/* Attractive Principal Dashboard Header */}
      <section className="bg-blue-900 bg-gradient-to-br from-blue-900 via-teal-800 to-emerald-800 text-white rounded-3xl p-6 sm:p-7 border border-blue-700 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="flex items-center gap-4 max-w-2xl min-w-0">
          <img
            src={SCHOOL_OFFICIAL_PROFILE.images.logo}
            alt="Educare Kids Grammar School Notak Official Logo"
            referrerPolicy="no-referrer"
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover bg-white ring-2 ring-amber-300 shadow-md shrink-0 block"
          />
          <div className="space-y-1 min-w-0">
            <div className="text-xs font-semibold text-amber-300 tracking-wide">
              Principal Dashboard · Session {settings.academicSession} · {today}
            </div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold font-serif text-white leading-tight">
              {settings.schoolName}
            </h2>
            <p className="text-xs sm:text-sm text-sky-100 leading-relaxed">
              Manage admissions, attendance, monthly fee challans, exam results, staff payroll, and parent notices from one calm workspace.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onNavigateModule('students')}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Student</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateModule('admissions')}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <ClipboardCheck className="w-4 h-4 text-amber-200" />
            <span className="tabular-nums">
              {metrics.pendingAdmissions > 0
                ? `Online Forms (${metrics.pendingAdmissions})`
                : 'Online Forms'}
            </span>
          </button>
        </div>
      </section>

      {/* Empty Database Quick Start Banner */}
      {students.length === 0 && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-base font-bold text-emerald-950">
              Your school database is ready
            </h3>
            <p className="text-xs sm:text-sm text-emerald-900/80">
              Add your first admission manually or load a small starter dataset (5 students, 3 teachers, fees, exams, notices, and timetable) to test every module right away.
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

      {/* Colorful 4-Column KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => onNavigateModule('students')}
          className="text-left bg-blue-50/75 hover:bg-blue-50 border border-blue-200 rounded-2xl p-5 space-y-2 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between text-xs font-semibold text-blue-900">
            <span>Active Students</span>
            <span className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center shrink-0">
              <Users className="w-4 h-4" />
            </span>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-blue-950 tabular-nums">
            {metrics.activeStudents}
          </div>
          <div className="text-xs text-slate-700 tabular-nums">
            {metrics.boys} Boys · {metrics.girls} Girls · {metrics.totalStudents} Total
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateModule('staff')}
          className="text-left bg-teal-50/75 hover:bg-teal-50 border border-teal-200 rounded-2xl p-5 space-y-2 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between text-xs font-semibold text-teal-900">
            <span>Teachers &amp; Staff</span>
            <span className="w-8 h-8 rounded-lg bg-teal-600 text-white flex items-center justify-center shrink-0">
              <UserCheck className="w-4 h-4" />
            </span>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-teal-950 tabular-nums">
            {metrics.activeStaff}
          </div>
          <div className="text-xs text-slate-700 tabular-nums">
            Payroll {formatCurrency(metrics.monthlyPayroll)} · {metrics.paidStaffCount} Paid
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateModule('fees')}
          className="text-left bg-emerald-50/75 hover:bg-emerald-50 border border-emerald-200 rounded-2xl p-5 space-y-2 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between text-xs font-semibold text-emerald-900">
            <span>Fee Collected ({currentMonth})</span>
            <span className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <Wallet className="w-4 h-4" />
            </span>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-emerald-900 tabular-nums">
            {formatCurrency(metrics.totalCollected)}
          </div>
          <div className="text-xs text-slate-700 tabular-nums">
            Pending {formatCurrency(metrics.totalPending)} · {metrics.unpaidCount} Open
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateModule('attendance')}
          className="text-left bg-amber-50/80 hover:bg-amber-50 border border-amber-200 rounded-2xl p-5 space-y-2 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between text-xs font-semibold text-amber-950">
            <span>Today&apos;s Attendance</span>
            <span className="w-8 h-8 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center shrink-0">
              <CalendarCheck className="w-4 h-4" />
            </span>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tabular-nums">
            {metrics.attPct !== null ? `${metrics.attPct}%` : '—'}
          </div>
          <div className="text-xs text-slate-700 tabular-nums">
            {metrics.attMarkedClasses > 0
              ? `${metrics.attMarkedClasses} class sheet(s) saved today`
              : 'Not marked yet for today'}
          </div>
        </button>
      </div>

      {/* Quick Actions Strip */}
      <div className="bg-white border border-sky-200 rounded-2xl p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="text-sm font-bold text-blue-950">Quick School Actions</div>
          <button
            type="button"
            onClick={() => onNavigateModule('profile')}
            className="text-xs font-bold text-teal-700 hover:text-blue-700 inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
          >
            <School className="w-3.5 h-3.5" />
            <span>View Public School Page</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
          <button
            type="button"
            onClick={() => onNavigateModule('students')}
            className="min-h-[42px] px-3.5 py-2 rounded-xl bg-blue-700 hover:bg-blue-600 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <Plus className="w-4 h-4 text-amber-300" />
            <span>New Admission</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateModule('admissions')}
            className="min-h-[42px] px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-950 text-xs font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <ClipboardCheck className="w-4 h-4 text-emerald-700" />
            <span>Review Forms</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateModule('attendance')}
            className="min-h-[42px] px-3.5 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-blue-950 text-xs font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <CalendarCheck className="w-4 h-4 text-blue-700" />
            <span>Mark Attendance</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateModule('fees')}
            className="min-h-[42px] px-3.5 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-950 text-xs font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <Receipt className="w-4 h-4 text-amber-700" />
            <span>Fee Vouchers</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateModule('exams')}
            className="min-h-[42px] px-3.5 py-2 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-200 text-teal-950 text-xs font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer col-span-2 sm:col-span-1"
          >
            <Award className="w-4 h-4 text-teal-700" />
            <span>Exam Results</span>
          </button>
        </div>
      </div>

      {/* Main Split: Class Strength + Recent Notices & School Info */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-7 bg-white border border-sky-200 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-sky-100 pb-3">
            <div>
              <h3 className="text-base font-extrabold font-serif text-blue-950">
                Class-Wise Enrollment
              </h3>
              <p className="text-xs text-slate-600">
                Active student distribution · Session {settings.academicSession}
              </p>
            </div>
            <span className="text-xs font-bold text-teal-700 tabular-nums whitespace-nowrap">
              {exams.length} Exam Records
            </span>
          </div>

          <div className="space-y-3">
            {classDistribution.map((row) => (
              <div key={row.className} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-800">{row.className}</span>
                  <span className="font-mono text-slate-600 tabular-nums">
                    {row.count} {row.count === 1 ? 'student' : 'students'}
                  </span>
                </div>
                <div className="h-2.5 w-full bg-sky-100/80 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-600 bg-gradient-to-r from-blue-600 to-teal-500 rounded-full transition-all"
                    style={{ width: `${row.count > 0 ? Math.max(8, row.pct) : 0}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-sky-200 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-sky-100 pb-3">
              <h3 className="text-base font-extrabold font-serif text-blue-950">
                Recent Notices &amp; Diary
              </h3>
              <button
                type="button"
                onClick={() => onNavigateModule('notices')}
                className="text-xs font-bold text-blue-700 hover:underline whitespace-nowrap cursor-pointer"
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
                    <div className="text-xs font-semibold text-teal-700 tabular-nums">
                      {ntc.entryType} · {ntc.className} · {ntc.eventDate}
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-slate-900 line-clamp-1">
                      {ntc.title}
                    </div>
                    <p className="text-xs text-slate-600 line-clamp-2">{ntc.body}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-sky-100 flex items-center justify-between gap-3 text-xs text-slate-600">
            <div className="truncate">
              <span className="font-bold text-blue-950">{settings.principalName}</span>
              {' · '}
              <span className="tabular-nums">{settings.phone}</span>
            </div>
            <button
              type="button"
              onClick={() => onNavigateModule('settings')}
              className="text-blue-700 font-bold hover:underline inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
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

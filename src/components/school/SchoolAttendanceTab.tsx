import React, { useEffect, useMemo, useState } from 'react';
import { CheckCheck, Printer, Save } from 'lucide-react';
import {
  AttendanceStatusCode,
  SCHOOL_CLASSES,
  SCHOOL_SECTIONS,
  SchoolAttendanceDoc,
  SchoolSettingsDoc,
  SchoolStudentDoc,
  getTodayIso,
  sanitizeDocId,
} from '../../types/schoolTypes';
import { printAttendanceRegister } from '../../utils/schoolExports';

interface SchoolAttendanceTabProps {
  settings: SchoolSettingsDoc;
  students: SchoolStudentDoc[];
  attendance: SchoolAttendanceDoc[];
  onSaveAttendance: (docData: Omit<SchoolAttendanceDoc, 'ownerUid' | 'ownerEmail'>) => Promise<void>;
}

const STATUS_OPTIONS: Array<{ code: AttendanceStatusCode; label: string; activeCls: string }> = [
  { code: 'P', label: 'Present', activeCls: 'bg-emerald-800 text-white border-emerald-900' },
  { code: 'A', label: 'Absent', activeCls: 'bg-rose-700 text-white border-rose-800' },
  { code: 'L', label: 'Leave', activeCls: 'bg-amber-500 text-slate-950 border-amber-600' },
  { code: 'T', label: 'Late', activeCls: 'bg-sky-700 text-white border-sky-800' },
];

export const SchoolAttendanceTab: React.FC<SchoolAttendanceTabProps> = ({
  settings,
  students,
  attendance,
  onSaveAttendance,
}) => {
  const [date, setDate] = useState(getTodayIso());
  const [className, setClassName] = useState<string>('Grade 1');
  const [section, setSection] = useState<string>('A');
  const [marks, setMarks] = useState<Record<string, AttendanceStatusCode>>({});
  const [saving, setSaving] = useState(false);

  const classStudents = useMemo(() => {
    return students
      .filter((s) => s.status === 'Active' && s.className === className && s.section === section)
      .sort((a, b) => a.rollNo.localeCompare(b.rollNo) || a.fullName.localeCompare(b.fullName));
  }, [students, className, section]);

  const docId = sanitizeDocId(`att_${date}_${className}_${section}`);

  useEffect(() => {
    const existing = attendance.find((a) => a.id === docId);
    const next: Record<string, AttendanceStatusCode> = {};
    classStudents.forEach((s) => {
      next[s.id] = existing?.records?.[s.id] || 'P';
    });
    setMarks(next);
  }, [docId, attendance, classStudents]);

  const totals = useMemo(() => {
    let p = 0, a = 0, l = 0, t = 0;
    classStudents.forEach((s) => {
      const st = marks[s.id] || 'P';
      if (st === 'P') p++;
      else if (st === 'A') a++;
      else if (st === 'L') l++;
      else if (st === 'T') t++;
    });
    return { p, a, l, t, total: classStudents.length };
  }, [classStudents, marks]);

  const handleMarkAll = (code: AttendanceStatusCode) => {
    const next: Record<string, AttendanceStatusCode> = {};
    classStudents.forEach((s) => {
      next[s.id] = code;
    });
    setMarks(next);
  };

  const handleSave = async () => {
    if (classStudents.length === 0) return;
    setSaving(true);
    try {
      await onSaveAttendance({
        id: docId,
        date,
        className,
        section,
        records: marks,
        presentCount: totals.p,
        absentCount: totals.a,
        leaveCount: totals.l,
        lateCount: totals.t,
        totalCount: totals.total,
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Daily Student Attendance</h2>
            <p className="text-xs text-slate-500 tabular-nums">
              Present: {totals.p} · Absent: {totals.a} · Leave: {totals.l} · Late: {totals.t} · Total: {totals.total}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleMarkAll('P')}
              disabled={classStudents.length === 0}
              className="min-h-[38px] px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer disabled:opacity-50"
            >
              <CheckCheck className="w-4 h-4 text-emerald-700" />
              <span>Mark All Present</span>
            </button>
            <button
              type="button"
              onClick={() =>
                printAttendanceRegister(settings, className, section, date, classStudents, marks)
              }
              disabled={classStudents.length === 0}
              className="min-h-[38px] px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer disabled:opacity-50"
            >
              <Printer className="w-4 h-4 text-slate-700" />
              <span>Print Register</span>
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={saving || classStudents.length === 0}
              className="min-h-[38px] px-4 py-1.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer disabled:opacity-50"
            >
              <Save className="w-4 h-4 text-amber-300" />
              <span>{saving ? 'Saving...' : 'Save Attendance'}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <label className="space-y-1 text-xs">
            <span className="font-semibold text-slate-600">Date</span>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-mono font-semibold"
            />
          </label>
          <label className="space-y-1 text-xs">
            <span className="font-semibold text-slate-600">Class</span>
            <select
              value={className}
              onChange={(e) => setClassName(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-semibold"
            >
              {SCHOOL_CLASSES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </label>
          <label className="space-y-1 text-xs">
            <span className="font-semibold text-slate-600">Section</span>
            <select
              value={section}
              onChange={(e) => setSection(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-semibold"
            >
              {SCHOOL_SECTIONS.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        {classStudents.length === 0 ? (
          <div className="p-10 text-center text-xs text-slate-500">
            No active students enrolled in {className} - Section {section}. Try selecting another class or add students first.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                  <th className="py-3 px-4 font-bold whitespace-nowrap">Roll #</th>
                  <th className="py-3 px-4 font-bold">Student Name</th>
                  <th className="py-3 px-4 font-bold">Father Name</th>
                  <th className="py-3 px-4 font-bold text-right whitespace-nowrap">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {classStudents.map((s) => {
                  const current = marks[s.id] || 'P';
                  return (
                    <tr key={s.id} className="hover:bg-slate-50/70">
                      <td className="py-3 px-4 font-mono font-bold text-slate-900 tabular-nums whitespace-nowrap">
                        {s.rollNo || s.admissionNo}
                      </td>
                      <td className="py-3 px-4 font-bold text-slate-900">{s.fullName}</td>
                      <td className="py-3 px-4 text-slate-600">{s.fatherName}</td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1">
                          {STATUS_OPTIONS.map((opt) => (
                            <button
                              key={opt.code}
                              type="button"
                              onClick={() => setMarks((prev) => ({ ...prev, [s.id]: opt.code }))}
                              className={`min-h-[32px] px-2.5 py-1 rounded-lg border text-[11px] font-bold transition-colors cursor-pointer ${
                                current === opt.code
                                  ? opt.activeCls
                                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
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

      {/* Recent Saved Attendance History */}
      {attendance.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3">
          <h3 className="text-sm font-bold text-slate-900">Recent Saved Attendance Sheets</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-2 px-3 font-semibold">Date</th>
                  <th className="py-2 px-3 font-semibold">Class</th>
                  <th className="py-2 px-3 font-semibold text-right">Present</th>
                  <th className="py-2 px-3 font-semibold text-right">Absent</th>
                  <th className="py-2 px-3 font-semibold text-right">Leave</th>
                  <th className="py-2 px-3 font-semibold text-right">Late</th>
                  <th className="py-2 px-3 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 tabular-nums">
                {attendance
                  .slice()
                  .sort((a, b) => b.date.localeCompare(a.date))
                  .slice(0, 10)
                  .map((a) => (
                    <tr key={a.id}>
                      <td className="py-2 px-3 font-mono font-semibold text-slate-900">{a.date}</td>
                      <td className="py-2 px-3 text-slate-800">{a.className}-{a.section}</td>
                      <td className="py-2 px-3 text-right font-semibold text-emerald-800">{a.presentCount}</td>
                      <td className="py-2 px-3 text-right font-semibold text-rose-700">{a.absentCount}</td>
                      <td className="py-2 px-3 text-right text-amber-700">{a.leaveCount}</td>
                      <td className="py-2 px-3 text-right text-sky-700">{a.lateCount}</td>
                      <td className="py-2 px-3 text-right">
                        <button
                          type="button"
                          onClick={() => {
                            setDate(a.date);
                            setClassName(a.className);
                            setSection(a.section);
                          }}
                          className="text-emerald-800 font-bold hover:underline cursor-pointer"
                        >
                          Open
                        </button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

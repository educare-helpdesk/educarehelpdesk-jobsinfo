import React, { useEffect, useMemo, useState } from 'react';
import { Plus, Printer, Save, Trash2 } from 'lucide-react';
import {
  DAYS_OF_WEEK,
  DayOfWeek,
  SCHOOL_CLASSES,
  SCHOOL_SECTIONS,
  SchoolSettingsDoc,
  SchoolStaffDoc,
  SchoolTimetableDoc,
  TimetablePeriod,
  sanitizeDocId,
} from '../../types/schoolTypes';
import { printClassTimetable } from '../../utils/schoolExports';

interface SchoolTimetableTabProps {
  settings: SchoolSettingsDoc;
  staff: SchoolStaffDoc[];
  timetables: SchoolTimetableDoc[];
  onSaveTimetable: (tt: Omit<SchoolTimetableDoc, 'ownerUid' | 'ownerEmail'>) => Promise<void>;
}

const DEFAULT_PERIODS: TimetablePeriod[] = [
  { periodNo: 1, time: '08:00 - 08:40', subject: 'Nazra Quran', teacherName: '' },
  { periodNo: 2, time: '08:40 - 09:20', subject: 'English', teacherName: '' },
  { periodNo: 3, time: '09:20 - 10:00', subject: 'Mathematics', teacherName: '' },
  { periodNo: 4, time: '10:30 - 11:10', subject: 'Urdu', teacherName: '' },
  { periodNo: 5, time: '11:10 - 11:50', subject: 'Science', teacherName: '' },
];

export const SchoolTimetableTab: React.FC<SchoolTimetableTabProps> = ({
  settings,
  staff,
  timetables,
  onSaveTimetable,
}) => {
  const [className, setClassName] = useState<string>('Grade 1');
  const [section, setSection] = useState<string>('A');
  const [dayOfWeek, setDayOfWeek] = useState<DayOfWeek>('Monday');
  const [periods, setPeriods] = useState<TimetablePeriod[]>(DEFAULT_PERIODS);
  const [saving, setSaving] = useState(false);

  const docId = sanitizeDocId(`tt_${className}_${section}_${dayOfWeek}`);

  useEffect(() => {
    const existing = timetables.find((t) => t.id === docId);
    if (existing) {
      setPeriods(existing.periods.map((p) => ({ ...p })));
    } else {
      setPeriods(DEFAULT_PERIODS.map((p) => ({ ...p })));
    }
  }, [docId, timetables]);

  const classTimetables = useMemo(
    () => timetables.filter((t) => t.className === className && t.section === section),
    [timetables, className, section]
  );

  const handleSave = async () => {
    setSaving(true);
    try {
      await onSaveTimetable({
        id: docId,
        className,
        section,
        dayOfWeek,
        periods,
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
            <h2 className="text-lg font-bold text-slate-900">Class Timetable Schedule</h2>
            <p className="text-xs text-slate-500">
              {className} - Section {section} · {dayOfWeek} ({periods.length} periods)
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => printClassTimetable(classTimetables, className, section, settings)}
              className="min-h-[38px] px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <Printer className="w-4 h-4 text-slate-700" />
              <span>Print Weekly</span>
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="min-h-[38px] px-4 py-1.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer disabled:opacity-50"
            >
              <Save className="w-4 h-4 text-amber-300" />
              <span>{saving ? 'Saving...' : 'Save Day Timetable'}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
          <select
            value={className}
            onChange={(e) => setClassName(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-semibold"
          >
            {SCHOOL_CLASSES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <select
            value={section}
            onChange={(e) => setSection(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-semibold"
          >
            {SCHOOL_SECTIONS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <select
            value={dayOfWeek}
            onChange={(e) => setDayOfWeek(e.target.value as DayOfWeek)}
            className="px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-semibold"
          >
            {DAYS_OF_WEEK.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-bold text-slate-900">Periods for {dayOfWeek}</span>
          {periods.length < 10 && (
            <button
              type="button"
              onClick={() =>
                setPeriods((prev) => [
                  ...prev,
                  {
                    periodNo: prev.length + 1,
                    time: '12:00 - 12:40',
                    subject: 'General Knowledge',
                    teacherName: '',
                  },
                ])
              }
              className="text-xs font-bold text-emerald-800 hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Period</span>
            </button>
          )}
        </div>

        <div className="space-y-2">
          {periods.map((p, idx) => (
            <div key={idx} className="grid grid-cols-12 gap-2 items-center text-xs">
              <div className="col-span-2 sm:col-span-1 font-mono font-bold text-slate-700 text-center">
                P{idx + 1}
              </div>
              <input
                value={p.time}
                onChange={(e) =>
                  setPeriods((prev) =>
                    prev.map((x, i) => (i === idx ? { ...x, time: e.target.value } : x))
                  )
                }
                placeholder="08:00 - 08:40"
                className="col-span-10 sm:col-span-3 px-2.5 py-2 border border-slate-300 rounded-lg font-mono"
              />
              <input
                value={p.subject}
                onChange={(e) =>
                  setPeriods((prev) =>
                    prev.map((x, i) => (i === idx ? { ...x, subject: e.target.value } : x))
                  )
                }
                placeholder="Subject"
                className="col-span-6 sm:col-span-4 px-2.5 py-2 border border-slate-300 rounded-lg font-semibold"
              />
              <select
                value={p.teacherName}
                onChange={(e) =>
                  setPeriods((prev) =>
                    prev.map((x, i) => (i === idx ? { ...x, teacherName: e.target.value } : x))
                  )
                }
                className="col-span-5 sm:col-span-3 px-2 py-2 border border-slate-300 rounded-lg"
              >
                <option value="">Select Teacher</option>
                {staff.map((t) => (
                  <option key={t.id} value={t.fullName}>{t.fullName}</option>
                ))}
              </select>
              <button
                type="button"
                onClick={() =>
                  setPeriods((prev) =>
                    prev
                      .filter((_, i) => i !== idx)
                      .map((x, newIdx) => ({ ...x, periodNo: newIdx + 1 }))
                  )
                }
                className="col-span-1 p-1.5 text-rose-700 hover:bg-rose-50 rounded-lg cursor-pointer"
                title="Remove Period"
              >
                <Trash2 className="w-4 h-4 mx-auto" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

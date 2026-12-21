import React, { useMemo, useState } from 'react';
import { Plus, Printer, Edit3, Trash2, X } from 'lucide-react';
import {
  DEFAULT_SUBJECTS,
  EXAM_TERMS,
  ExamSubjectMark,
  ExamTerm,
  SCHOOL_CLASSES,
  SchoolExamResultDoc,
  SchoolSettingsDoc,
  SchoolStudentDoc,
  computeGradeFromPercentage,
} from '../../types/schoolTypes';
import { printExamReportCard } from '../../utils/schoolExports';

interface SchoolExamsTabProps {
  settings: SchoolSettingsDoc;
  students: SchoolStudentDoc[];
  exams: SchoolExamResultDoc[];
  onSaveExam: (exam: Omit<SchoolExamResultDoc, 'id' | 'ownerUid' | 'ownerEmail'>, existingId?: string) => Promise<void>;
  onDeleteExam: (id: string) => Promise<void>;
}

export const SchoolExamsTab: React.FC<SchoolExamsTabProps> = ({
  settings,
  students,
  exams,
  onSaveExam,
  onDeleteExam,
}) => {
  const [termFilter, setTermFilter] = useState<'All' | ExamTerm>('All');
  const [classFilter, setClassFilter] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [term, setTerm] = useState<ExamTerm>('Mid Term');
  const [examYear, setExamYear] = useState('2026');
  const [studentId, setStudentId] = useState('');
  const [subjects, setSubjects] = useState<ExamSubjectMark[]>([]);
  const [remarks, setRemarks] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return exams
      .filter((e) => {
        if (termFilter !== 'All' && e.term !== termFilter) return false;
        if (classFilter !== 'All' && e.className !== classFilter) return false;
        return true;
      })
      .sort((a, b) => b.percentage - a.percentage);
  }, [exams, termFilter, classFilter]);

  const openAdd = () => {
    setEditingId(undefined);
    setTerm('Mid Term');
    setExamYear('2026');
    setStudentId(students[0]?.id || '');
    setSubjects(DEFAULT_SUBJECTS.slice(0, 6).map((name) => ({ name, total: 100, obtained: 0 })));
    setRemarks('Keep working hard.');
    setShowModal(true);
  };

  const openEdit = (e: SchoolExamResultDoc) => {
    setEditingId(e.id);
    setTerm(e.term);
    setExamYear(e.examYear);
    setStudentId(e.studentId);
    setSubjects(e.subjects.map((s) => ({ ...s })));
    setRemarks(e.remarks);
    setShowModal(true);
  };

  const previewStats = useMemo(() => {
    const total = subjects.reduce((s, x) => s + (Number(x.total) || 0), 0);
    const obt = subjects.reduce((s, x) => s + Math.min(Number(x.obtained) || 0, Number(x.total) || 0), 0);
    const pct = total > 0 ? (obt / total) * 100 : 0;
    return { total, obt, pct, grade: computeGradeFromPercentage(pct) };
  }, [subjects]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const stu = students.find((s) => s.id === studentId);
    if (!stu) return;
    await onSaveExam(
      {
        term,
        examYear,
        studentId: stu.id,
        studentName: stu.fullName,
        fatherName: stu.fatherName,
        rollNo: stu.rollNo,
        className: stu.className,
        section: stu.section,
        subjects,
        totalMarks: previewStats.total,
        obtainedMarks: previewStats.obt,
        percentage: previewStats.pct,
        grade: previewStats.grade,
        remarks,
      },
      editingId
    );
    setShowModal(false);
  };

  return (
    <div className="space-y-5">
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Exams, Marks Entry &amp; Report Cards</h2>
          <p className="text-xs text-slate-500 tabular-nums">
            {filtered.length} marksheet(s) · Sorted by percentage for class positions
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={termFilter}
            onChange={(e) => setTermFilter(e.target.value as 'All' | ExamTerm)}
            className="min-h-[38px] px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold"
          >
            <option value="All">All Terms</option>
            {EXAM_TERMS.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          <select
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
            className="min-h-[38px] px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold"
          >
            <option value="All">All Classes</option>
            {SCHOOL_CLASSES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <button
            type="button"
            disabled={students.length === 0}
            onClick={openAdd}
            className="min-h-[38px] px-4 py-1.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer disabled:opacity-50"
          >
            <Plus className="w-4 h-4 text-amber-300" />
            <span>Enter Marks</span>
          </button>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-10 text-center text-xs text-slate-500">
            No exam results recorded yet. Click &ldquo;Enter Marks&rdquo; to build student report cards.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                  <th className="py-3 px-4 font-bold whitespace-nowrap">Rank</th>
                  <th className="py-3 px-4 font-bold">Student &amp; Class</th>
                  <th className="py-3 px-4 font-bold whitespace-nowrap">Term</th>
                  <th className="py-3 px-4 font-bold text-right whitespace-nowrap">Marks</th>
                  <th className="py-3 px-4 font-bold text-right whitespace-nowrap">%</th>
                  <th className="py-3 px-4 font-bold text-center whitespace-nowrap">Grade</th>
                  <th className="py-3 px-4 font-bold text-right whitespace-nowrap">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filtered.map((ex, idx) => (
                  <tr key={ex.id} className="hover:bg-slate-50/70">
                    <td className="py-3 px-4 font-mono font-bold text-slate-900 tabular-nums">
                      #{idx + 1}
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-900">{ex.studentName}</div>
                      <div className="text-[11px] text-slate-500">
                        {ex.className}-{ex.section} · Roll #{ex.rollNo || '-'}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-slate-700 whitespace-nowrap">
                      {ex.term} ({ex.examYear})
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums whitespace-nowrap">
                      <strong>{ex.obtainedMarks}</strong> / {ex.totalMarks}
                    </td>
                    <td className="py-3 px-4 text-right font-mono font-bold text-slate-900 tabular-nums">
                      {ex.percentage.toFixed(1)}%
                    </td>
                    <td className="py-3 px-4 text-center font-bold">
                      <span className={ex.grade === 'F' ? 'text-rose-700' : 'text-emerald-800'}>
                        {ex.grade}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => printExamReportCard(ex, settings)}
                          title="Print Result Card"
                          className="p-1.5 rounded-lg hover:bg-slate-100 text-emerald-700 cursor-pointer"
                        >
                          <Printer className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => openEdit(ex)}
                          title="Edit Marks"
                          className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-700 cursor-pointer"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        {confirmDeleteId === ex.id ? (
                          <button
                            type="button"
                            onClick={async () => {
                              await onDeleteExam(ex.id);
                              setConfirmDeleteId(null);
                            }}
                            className="px-2 py-1 rounded-lg bg-rose-700 text-white text-[11px] font-bold cursor-pointer"
                          >
                            Confirm
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(ex.id)}
                            title="Delete Marksheet"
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

      {showModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 flex items-center justify-center p-4"
          onClick={() => setShowModal(false)}
        >
          <form
            onSubmit={handleSubmit}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-5 sm:p-6 space-y-4 border border-slate-200 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">
                {editingId ? 'Edit Exam Marksheet' : 'Enter Student Exam Marks'}
              </h3>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <label className="space-y-1 sm:col-span-1">
                <span className="font-semibold text-slate-700">Student</span>
                <select
                  disabled={Boolean(editingId)}
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl disabled:bg-slate-100"
                >
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.fullName} ({s.className})
                    </option>
                  ))}
                </select>
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-700">Exam Term</span>
                <select
                  value={term}
                  onChange={(e) => setTerm(e.target.value as ExamTerm)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                >
                  {EXAM_TERMS.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-700">Year</span>
                <input
                  value={examYear}
                  onChange={(e) => setExamYear(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl font-mono"
                />
              </label>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-800">Subjects &amp; Marks</span>
                {subjects.length < 10 && (
                  <button
                    type="button"
                    onClick={() =>
                      setSubjects((prev) => [...prev, { name: 'Subject', total: 100, obtained: 0 }])
                    }
                    className="text-emerald-800 font-bold hover:underline cursor-pointer"
                  >
                    + Add Subject
                  </button>
                )}
              </div>
              {subjects.map((sub, idx) => (
                <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                  <input
                    value={sub.name}
                    onChange={(e) =>
                      setSubjects((prev) =>
                        prev.map((x, i) => (i === idx ? { ...x, name: e.target.value } : x))
                      )
                    }
                    className="col-span-6 px-2.5 py-1.5 border border-slate-300 rounded-lg"
                  />
                  <input
                    type="number"
                    min={1}
                    max={500}
                    value={sub.total}
                    onChange={(e) =>
                      setSubjects((prev) =>
                        prev.map((x, i) => (i === idx ? { ...x, total: Number(e.target.value) } : x))
                      )
                    }
                    className="col-span-2 px-2 py-1.5 border border-slate-300 rounded-lg font-mono text-center"
                    aria-label="Total Marks"
                  />
                  <input
                    type="number"
                    min={0}
                    max={sub.total}
                    value={sub.obtained}
                    onChange={(e) =>
                      setSubjects((prev) =>
                        prev.map((x, i) => (i === idx ? { ...x, obtained: Number(e.target.value) } : x))
                      )
                    }
                    className="col-span-3 px-2 py-1.5 border border-slate-300 rounded-lg font-mono text-center font-bold"
                    aria-label="Obtained Marks"
                  />
                  <button
                    type="button"
                    onClick={() => setSubjects((prev) => prev.filter((_, i) => i !== idx))}
                    className="col-span-1 text-rose-700 hover:bg-rose-50 p-1 rounded cursor-pointer"
                    title="Remove Subject"
                  >
                    <Trash2 className="w-3.5 h-3.5 mx-auto" />
                  </button>
                </div>
              ))}
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex flex-wrap items-center justify-between gap-2 text-xs tabular-nums">
              <span>
                Total: <strong>{previewStats.obt} / {previewStats.total}</strong>
              </span>
              <span>
                Percentage: <strong>{previewStats.pct.toFixed(1)}%</strong>
              </span>
              <span>
                Grade: <strong className="text-emerald-800">{previewStats.grade}</strong>
              </span>
            </div>

            <label className="block space-y-1 text-xs">
              <span className="font-semibold text-slate-700">Teacher Remarks</span>
              <input
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl"
              />
            </label>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="min-h-[38px] px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="min-h-[38px] px-5 py-2 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-white text-xs font-bold cursor-pointer"
              >
                Save Result Card
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

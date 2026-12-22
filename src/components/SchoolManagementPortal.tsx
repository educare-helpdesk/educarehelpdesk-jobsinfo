import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  LayoutDashboard,
  Users,
  UserCheck,
  CalendarCheck,
  Wallet,
  Award,
  Clock,
  Megaphone,
  Settings,
  Lock,
  LogIn,
  LogOut,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  School,
  ClipboardCheck,
  FilePlus2,
  ExternalLink,
} from 'lucide-react';
import {
  auth,
  db,
  googleProvider,
  OWNER_EMAIL,
  OperationType,
  handleFirestoreError,
  formatFirebaseAuthError,
  isRunningInIframe,
} from '../firebase';
import {
  DEFAULT_SCHOOL_SETTINGS,
  SchoolAdmissionDoc,
  SchoolAttendanceDoc,
  SchoolExamResultDoc,
  SchoolFeeVoucherDoc,
  SchoolGoogleFormDoc,
  SchoolNoticeDoc,
  SchoolSettingsDoc,
  SchoolStaffDoc,
  SchoolStudentDoc,
  SchoolTimetableDoc,
  getCurrentMonthKey,
  getSampleSchoolSeed,
  getTodayIso,
  sanitizeAdmission,
  sanitizeDocId,
  sanitizeExam,
  sanitizeFee,
  sanitizeGoogleForm,
  sanitizeNotice,
  sanitizeSettings,
  sanitizeStaff,
  sanitizeStudent,
  sanitizeTimetable,
} from '../types/schoolTypes';
import { clearCachedFormsAccessToken } from '../utils/googleFormsService';
import { SchoolOverviewTab } from './school/SchoolOverviewTab';
import { SchoolStudentsTab } from './school/SchoolStudentsTab';
import { SchoolStaffTab } from './school/SchoolStaffTab';
import { SchoolAttendanceTab } from './school/SchoolAttendanceTab';
import { SchoolFeesTab } from './school/SchoolFeesTab';
import { SchoolExamsTab } from './school/SchoolExamsTab';
import { SchoolTimetableTab } from './school/SchoolTimetableTab';
import { SchoolNoticesTab, SchoolSettingsTab } from './school/SchoolNoticesSettingsTab';
import { SchoolAdmissionsTab } from './school/SchoolAdmissionsTab';
import { SchoolLinksBar } from './school/SchoolLinksBar';

type SchoolModuleId =
  | 'overview'
  | 'students'
  | 'admissions'
  | 'staff'
  | 'attendance'
  | 'fees'
  | 'exams'
  | 'timetable'
  | 'notices'
  | 'settings';

const NAV_MODULES: Array<{
  id: SchoolModuleId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'students', label: 'Students', icon: Users },
  { id: 'admissions', label: 'Online & Google Forms', icon: ClipboardCheck },
  { id: 'staff', label: 'Teachers & Staff', icon: UserCheck },
  { id: 'attendance', label: 'Attendance', icon: CalendarCheck },
  { id: 'fees', label: 'Fee Vouchers', icon: Wallet },
  { id: 'exams', label: 'Exams & Results', icon: Award },
  { id: 'timetable', label: 'Timetable', icon: Clock },
  { id: 'notices', label: 'Notices & Diary', icon: Megaphone },
  { id: 'settings', label: 'School Settings', icon: Settings },
];

interface SchoolManagementPortalProps {
  onOpenOnlineAdmission?: () => void;
}

export const SchoolManagementPortal: React.FC<SchoolManagementPortalProps> = ({
  onOpenOnlineAdmission,
}) => {
  const [authUser, setAuthUser] = useState<User | null>(auth.currentUser);
  const [authReady, setAuthReady] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [authError, setAuthError] = useState('');

  const [activeModule, setActiveModule] = useState<SchoolModuleId>('overview');
  const [loadingData, setLoadingData] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [toast, setToast] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null);
  const [boundaryError, setBoundaryError] = useState<Error | null>(null);

  const [settings, setSettings] = useState<SchoolSettingsDoc>(DEFAULT_SCHOOL_SETTINGS);
  const [students, setStudents] = useState<SchoolStudentDoc[]>([]);
  const [staff, setStaff] = useState<SchoolStaffDoc[]>([]);
  const [attendance, setAttendance] = useState<SchoolAttendanceDoc[]>([]);
  const [fees, setFees] = useState<SchoolFeeVoucherDoc[]>([]);
  const [exams, setExams] = useState<SchoolExamResultDoc[]>([]);
  const [notices, setNotices] = useState<SchoolNoticeDoc[]>([]);
  const [timetables, setTimetables] = useState<SchoolTimetableDoc[]>([]);
  const [admissions, setAdmissions] = useState<SchoolAdmissionDoc[]>([]);
  const [linkedForms, setLinkedForms] = useState<SchoolGoogleFormDoc[]>([]);

  if (boundaryError) {
    throw boundaryError;
  }

  const showNotice = useCallback((msg: string, type: 'ok' | 'err' = 'ok') => {
    setToast({ msg, type });
    setTimeout(() => {
      setToast((prev) => (prev?.msg === msg ? null : prev));
    }, 3500);
  }, []);

  const isInIframe = useMemo(() => isRunningInIframe(), []);

  useEffect(() => {
    let active = true;
    const readyFallback = setTimeout(() => {
      if (active) setAuthReady(true);
    }, 3500);

    const unsub = onAuthStateChanged(auth, (u) => {
      if (!active) return;
      clearTimeout(readyFallback);
      setAuthUser(u);
      setAuthReady(true);
      if (u) setAuthError('');
    });
    return () => {
      active = false;
      clearTimeout(readyFallback);
      unsub();
    };
  }, []);

  const isVerifiedOwner = useMemo(() => {
    return Boolean(
      authUser &&
        authUser.emailVerified &&
        authUser.email?.toLowerCase() === OWNER_EMAIL.toLowerCase()
    );
  }, [authUser]);

  const ownerMeta = useCallback(() => {
    if (!authUser) throw new Error('Sign in required');
    return { ownerUid: authUser.uid, ownerEmail: OWNER_EMAIL };
  }, [authUser]);

  const loadAllSchoolData = useCallback(async () => {
    if (!authUser || !isVerifiedOwner) return;
    setLoadingData(true);
    let activePath = 'school_settings/main';
    let activeOp = OperationType.GET;
    try {
      const uid = authUser.uid;
      const makeQ = (colName: string, cap: number) =>
        query(
          collection(db, colName),
          where('ownerUid', '==', uid),
          where('ownerEmail', '==', OWNER_EMAIL),
          limit(cap)
        );

      const wrap = async <T,>(path: string, op: OperationType, task: Promise<T>): Promise<T> => {
        try {
          return await task;
        } catch (err) {
          activePath = path;
          activeOp = op;
          throw err;
        }
      };

      const [
        setSnap,
        stuSnap,
        stfSnap,
        attSnap,
        feeSnap,
        exmSnap,
        ntcSnap,
        ttSnap,
        admSnap,
        gfSnap,
      ] = await Promise.all([
        wrap('school_settings/main', OperationType.GET, getDoc(doc(db, 'school_settings', 'main'))).catch(
          (err) => {
            const msg = err instanceof Error ? err.message : String(err);
            if (/permission[- ]denied/i.test(msg)) {
              console.warn('school_settings/main not readable yet; falling back to defaults.');
              return null;
            }
            activePath = 'school_settings/main';
            activeOp = OperationType.GET;
            throw err;
          }
        ),
        wrap('school_students', OperationType.LIST, getDocs(makeQ('school_students', 200))),
        wrap('school_staff', OperationType.LIST, getDocs(makeQ('school_staff', 60))),
        wrap('school_attendance', OperationType.LIST, getDocs(makeQ('school_attendance', 100))),
        wrap('school_fees', OperationType.LIST, getDocs(makeQ('school_fees', 250))),
        wrap('school_exams', OperationType.LIST, getDocs(makeQ('school_exams', 200))),
        wrap('school_notices', OperationType.LIST, getDocs(makeQ('school_notices', 80))),
        wrap('school_timetables', OperationType.LIST, getDocs(makeQ('school_timetables', 100))),
        wrap(
          'school_admissions',
          OperationType.LIST,
          getDocs(
            query(
              collection(db, 'school_admissions'),
              where('ownerEmail', '==', OWNER_EMAIL),
              limit(200)
            )
          )
        ),
        wrap('school_google_forms', OperationType.LIST, getDocs(makeQ('school_google_forms', 30))),
      ]);

      if (setSnap && setSnap.exists()) {
        setSettings({ id: 'main', ...(setSnap.data() as Omit<SchoolSettingsDoc, 'id'>) });
      }
      setStudents(stuSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<SchoolStudentDoc, 'id'>) })));
      setStaff(stfSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<SchoolStaffDoc, 'id'>) })));
      setAttendance(attSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<SchoolAttendanceDoc, 'id'>) })));
      setFees(feeSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<SchoolFeeVoucherDoc, 'id'>) })));
      setExams(exmSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<SchoolExamResultDoc, 'id'>) })));
      setNotices(ntcSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<SchoolNoticeDoc, 'id'>) })));
      setTimetables(ttSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<SchoolTimetableDoc, 'id'>) })));
      setAdmissions(
        admSnap.docs
          .map((d) => ({ id: d.id, ...(d.data() as Omit<SchoolAdmissionDoc, 'id'>) }))
          .sort((a, b) => (b.appliedDate || '').localeCompare(a.appliedDate || ''))
      );
      setLinkedForms(gfSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<SchoolGoogleFormDoc, 'id'>) })));
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (/offline|unavailable|network/i.test(msg)) {
        showNotice('Database connection is temporarily unavailable. Check your internet and click Sync.', 'err');
        return;
      }
      try {
        handleFirestoreError(err, activeOp, activePath);
      } catch (wrapped) {
        setBoundaryError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    } finally {
      setLoadingData(false);
    }
  }, [authUser, isVerifiedOwner, showNotice]);

  useEffect(() => {
    if (authReady && isVerifiedOwner) {
      loadAllSchoolData();
    }
  }, [authReady, isVerifiedOwner, loadAllSchoolData]);

  const handleSignIn = async () => {
    setSigningIn(true);
    setAuthError('');
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setAuthError(formatFirebaseAuthError(err));
    } finally {
      setSigningIn(false);
    }
  };

  // --- CRUD Handlers ---
  const handleSaveSettings = async (raw: Omit<SchoolSettingsDoc, 'id' | 'ownerUid' | 'ownerEmail'>) => {
    try {
      const clean = sanitizeSettings(raw);
      const ref = doc(db, 'school_settings', 'main');
      const existing = await getDoc(ref);
      if (existing.exists()) {
        await updateDoc(ref, { ...clean, updatedAt: serverTimestamp() });
      } else {
        await setDoc(ref, {
          ...clean,
          ...ownerMeta(),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      setSettings({ id: 'main', ...clean });
      showNotice('School profile settings saved.');
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'school_settings/main');
    }
  };

  const handleSaveStudent = async (
    raw: Omit<SchoolStudentDoc, 'id' | 'ownerUid' | 'ownerEmail'>,
    existingId?: string
  ) => {
    const clean = sanitizeStudent(raw);
    const id = existingId || sanitizeDocId(`stu_${Date.now()}_${Math.floor(Math.random() * 999)}`);
    try {
      const ref = doc(db, 'school_students', id);
      if (existingId) {
        await updateDoc(ref, { ...clean, updatedAt: serverTimestamp() });
        setStudents((prev) => prev.map((s) => (s.id === id ? { id, ...clean } : s)));
        showNotice('Student record updated.');
      } else {
        await setDoc(ref, {
          ...clean,
          ...ownerMeta(),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        setStudents((prev) => [...prev, { id, ...clean }]);
        showNotice('New student admission saved.');
      }
    } catch (err) {
      handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, `school_students/${id}`);
    }
  };

  const handleDeleteStudent = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'school_students', id));
      setStudents((prev) => prev.filter((s) => s.id !== id));
      showNotice('Student removed.');
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `school_students/${id}`);
    }
  };

  const handleSaveStaff = async (
    raw: Omit<SchoolStaffDoc, 'id' | 'ownerUid' | 'ownerEmail'>,
    existingId?: string
  ) => {
    const clean = sanitizeStaff(raw);
    const id = existingId || sanitizeDocId(`emp_${Date.now()}_${Math.floor(Math.random() * 999)}`);
    try {
      const ref = doc(db, 'school_staff', id);
      if (existingId) {
        await updateDoc(ref, { ...clean, updatedAt: serverTimestamp() });
        setStaff((prev) => prev.map((s) => (s.id === id ? { id, ...clean } : s)));
        showNotice('Staff record updated.');
      } else {
        await setDoc(ref, {
          ...clean,
          ...ownerMeta(),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        setStaff((prev) => [...prev, { id, ...clean }]);
        showNotice('Staff member added.');
      }
    } catch (err) {
      handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, `school_staff/${id}`);
    }
  };

  const handleDeleteStaff = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'school_staff', id));
      setStaff((prev) => prev.filter((s) => s.id !== id));
      showNotice('Staff member removed.');
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `school_staff/${id}`);
    }
  };

  const handleSaveAttendance = async (docData: Omit<SchoolAttendanceDoc, 'ownerUid' | 'ownerEmail'>) => {
    const ref = doc(db, 'school_attendance', docData.id);
    const payload = {
      date: docData.date,
      className: docData.className,
      section: docData.section,
      records: docData.records,
      presentCount: docData.presentCount,
      absentCount: docData.absentCount,
      leaveCount: docData.leaveCount,
      lateCount: docData.lateCount,
      totalCount: docData.totalCount,
    };
    try {
      const existsLocal = attendance.some((a) => a.id === docData.id);
      if (existsLocal) {
        await updateDoc(ref, { ...payload, updatedAt: serverTimestamp() });
        setAttendance((prev) => prev.map((a) => (a.id === docData.id ? { ...docData } : a)));
      } else {
        await setDoc(ref, {
          ...payload,
          ...ownerMeta(),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        setAttendance((prev) => [...prev, docData]);
      }
      showNotice(`Attendance saved for ${docData.className}-${docData.section} (${docData.date}).`);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `school_attendance/${docData.id}`);
    }
  };

  const handleSaveFee = async (
    raw: Omit<SchoolFeeVoucherDoc, 'id' | 'ownerUid' | 'ownerEmail'>,
    existingId?: string
  ) => {
    const clean = sanitizeFee(raw);
    const id = existingId || sanitizeDocId(`fee_${clean.studentId}_${clean.billingMonth}_${Date.now().toString().slice(-4)}`);
    try {
      const ref = doc(db, 'school_fees', id);
      if (existingId) {
        const { studentId: _immutable, ...updatable } = clean;
        await updateDoc(ref, { ...updatable, updatedAt: serverTimestamp() });
        setFees((prev) => prev.map((f) => (f.id === id ? { id, ...clean } : f)));
        showNotice('Fee voucher updated.');
      } else {
        await setDoc(ref, {
          ...clean,
          ...ownerMeta(),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        setFees((prev) => [...prev, { id, ...clean }]);
        showNotice('Fee voucher created.');
      }
    } catch (err) {
      handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, `school_fees/${id}`);
    }
  };

  const handleBulkGenerateClassFees = async (
    classFilter: string,
    billingMonth: string,
    dueDate: string
  ): Promise<number> => {
    const targetStudents = students.filter(
      (s) => s.status === 'Active' && (classFilter === 'All' || s.className === classFilter)
    );
    const existingKeys = new Set(fees.filter((f) => f.billingMonth === billingMonth).map((f) => f.studentId));
    const toCreate = targetStudents.filter((s) => !existingKeys.has(s.id));
    if (toCreate.length === 0) {
      showNotice(`Vouchers for ${billingMonth} already exist for selected class.`);
      return 0;
    }

    try {
      const batch = writeBatch(db);
      const createdDocs: SchoolFeeVoucherDoc[] = [];
      toCreate.forEach((s, idx) => {
        const id = sanitizeDocId(`fee_${s.id}_${billingMonth}`);
        const clean = sanitizeFee({
          challanNo: `CH-${billingMonth.replace('-', '')}-${String(fees.length + idx + 101)}`,
          studentId: s.id,
          studentName: s.fullName,
          fatherName: s.fatherName,
          className: s.className,
          section: s.section,
          rollNo: s.rollNo,
          billingMonth,
          tuitionFee: s.monthlyFee,
          extraFee: 0,
          discount: 0,
          lateFine: 0,
          totalAmount: s.monthlyFee,
          paidAmount: 0,
          dueDate,
          paidDate: '',
          status: 'Unpaid',
          notes: '',
        });
        batch.set(doc(db, 'school_fees', id), {
          ...clean,
          ...ownerMeta(),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        createdDocs.push({ id, ...clean });
      });
      await batch.commit();
      setFees((prev) => [...prev, ...createdDocs]);
      showNotice(`Generated ${createdDocs.length} voucher(s) for ${billingMonth}.`);
      return createdDocs.length;
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'school_fees');
      return 0;
    }
  };

  const handleDeleteFee = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'school_fees', id));
      setFees((prev) => prev.filter((f) => f.id !== id));
      showNotice('Voucher deleted.');
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `school_fees/${id}`);
    }
  };

  const handleSaveExam = async (
    raw: Omit<SchoolExamResultDoc, 'id' | 'ownerUid' | 'ownerEmail'>,
    existingId?: string
  ) => {
    const clean = sanitizeExam(raw);
    const id = existingId || sanitizeDocId(`exam_${clean.studentId}_${clean.term}_${clean.examYear}`);
    try {
      const ref = doc(db, 'school_exams', id);
      if (existingId) {
        const { studentId: _immutable, ...updatable } = clean;
        await updateDoc(ref, { ...updatable, updatedAt: serverTimestamp() });
        setExams((prev) => prev.map((e) => (e.id === id ? { id, ...clean } : e)));
        showNotice('Result card updated.');
      } else {
        await setDoc(ref, {
          ...clean,
          ...ownerMeta(),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        setExams((prev) => [...prev, { id, ...clean }]);
        showNotice('Result card saved.');
      }
    } catch (err) {
      handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, `school_exams/${id}`);
    }
  };

  const handleDeleteExam = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'school_exams', id));
      setExams((prev) => prev.filter((e) => e.id !== id));
      showNotice('Result card deleted.');
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `school_exams/${id}`);
    }
  };

  const handleSaveNotice = async (
    raw: Omit<SchoolNoticeDoc, 'id' | 'ownerUid' | 'ownerEmail'>,
    existingId?: string
  ) => {
    const clean = sanitizeNotice(raw);
    const id = existingId || sanitizeDocId(`ntc_${Date.now()}_${Math.floor(Math.random() * 999)}`);
    try {
      const ref = doc(db, 'school_notices', id);
      await setDoc(ref, {
        ...clean,
        ...ownerMeta(),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setNotices((prev) => [{ id, ...clean }, ...prev.filter((n) => n.id !== id)]);
      showNotice(`${clean.entryType} published.`);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `school_notices/${id}`);
    }
  };

  const handleDeleteNotice = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'school_notices', id));
      setNotices((prev) => prev.filter((n) => n.id !== id));
      showNotice('Entry removed.');
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `school_notices/${id}`);
    }
  };

  const handleSaveTimetable = async (tt: Omit<SchoolTimetableDoc, 'ownerUid' | 'ownerEmail'>) => {
    const clean = sanitizeTimetable(tt);
    const ref = doc(db, 'school_timetables', tt.id);
    try {
      const existsLocal = timetables.some((t) => t.id === tt.id);
      if (existsLocal) {
        await updateDoc(ref, { ...clean, updatedAt: serverTimestamp() });
        setTimetables((prev) => prev.map((t) => (t.id === tt.id ? { id: tt.id, ...clean } : t)));
      } else {
        await setDoc(ref, {
          ...clean,
          ...ownerMeta(),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        setTimetables((prev) => [...prev, { id: tt.id, ...clean }]);
      }
      showNotice(`Timetable saved for ${tt.className}-${tt.section} (${tt.dayOfWeek}).`);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `school_timetables/${tt.id}`);
    }
  };

  // --- Online Admissions & Google Forms Handlers ---
  const handleSaveAdmission = async (
    raw: Omit<SchoolAdmissionDoc, 'id' | 'ownerEmail'>,
    existingId?: string
  ) => {
    const clean = sanitizeAdmission(raw);
    const id = existingId || sanitizeDocId(`adm_${Date.now()}_${Math.floor(Math.random() * 999)}`);
    try {
      const ref = doc(db, 'school_admissions', id);
      if (existingId) {
        const {
          referenceNo: _ref,
          appliedDate: _ad,
          declarationAccepted: _da,
          parentSignature: _ps,
          studentSignature: _ss,
          source: _src,
          externalResponseId: _ext,
          ...updatable
        } = clean;
        await updateDoc(ref, { ...updatable, updatedAt: serverTimestamp() });
        setAdmissions((prev) =>
          prev.map((a) => (a.id === id ? { ...a, ...updatable } : a))
        );
        showNotice('Admission review updated.');
      } else {
        await setDoc(ref, {
          ...clean,
          ownerEmail: OWNER_EMAIL,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        setAdmissions((prev) => [{ id, ...clean, ownerEmail: OWNER_EMAIL }, ...prev]);
        showNotice('Admission application added.');
      }
    } catch (err) {
      handleFirestoreError(
        err,
        existingId ? OperationType.UPDATE : OperationType.CREATE,
        `school_admissions/${id}`
      );
    }
  };

  const handleDeleteAdmission = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'school_admissions', id));
      setAdmissions((prev) => prev.filter((a) => a.id !== id));
      showNotice('Admission application deleted.');
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `school_admissions/${id}`);
    }
  };

  const handleEnrollApprovedStudent = async (
    admission: SchoolAdmissionDoc,
    studentRaw: Omit<SchoolStudentDoc, 'id' | 'ownerUid' | 'ownerEmail'>,
    officeUpdate: {
      admissionNo: string;
      assignedSection: string;
      feeChallanNo: string;
      officeRemarks: string;
    }
  ) => {
    const cleanStu = sanitizeStudent(studentRaw);
    const stuId = sanitizeDocId(`stu_${Date.now()}_${Math.floor(Math.random() * 999)}`);
    const approvedDate = getTodayIso();
    try {
      const batch = writeBatch(db);
      batch.set(doc(db, 'school_students', stuId), {
        ...cleanStu,
        ...ownerMeta(),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      batch.update(doc(db, 'school_admissions', admission.id), {
        status: 'Approved',
        admissionNo: cleanStu.admissionNo,
        assignedSection: officeUpdate.assignedSection || 'A',
        feeChallanNo: officeUpdate.feeChallanNo,
        officeRemarks: officeUpdate.officeRemarks,
        enrolledStudentId: stuId,
        approvedDate,
        updatedAt: serverTimestamp(),
      });
      await batch.commit();

      setStudents((prev) => [...prev, { id: stuId, ...cleanStu }]);
      setAdmissions((prev) =>
        prev.map((a) =>
          a.id === admission.id
            ? {
                ...a,
                status: 'Approved',
                admissionNo: cleanStu.admissionNo,
                assignedSection: officeUpdate.assignedSection || 'A',
                feeChallanNo: officeUpdate.feeChallanNo,
                officeRemarks: officeUpdate.officeRemarks,
                enrolledStudentId: stuId,
                approvedDate,
              }
            : a
        )
      );
      showNotice(`${cleanStu.fullName} approved & enrolled in ${cleanStu.className}-${cleanStu.section}.`);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `school_admissions/${admission.id}`);
    }
  };

  const handleSaveLinkedForm = async (
    raw: Omit<SchoolGoogleFormDoc, 'id' | 'ownerUid' | 'ownerEmail'>,
    existingId?: string
  ) => {
    const clean = sanitizeGoogleForm(raw);
    const id = existingId || sanitizeDocId(`gf_${clean.formId}`);
    try {
      const ref = doc(db, 'school_google_forms', id);
      if (existingId) {
        const { formId: _fid, ...updatable } = clean;
        await updateDoc(ref, { ...updatable, updatedAt: serverTimestamp() });
        setLinkedForms((prev) => prev.map((f) => (f.id === id ? { ...f, ...updatable } : f)));
      } else {
        await setDoc(ref, {
          ...clean,
          ...ownerMeta(),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        setLinkedForms((prev) => [{ id, ...clean }, ...prev.filter((f) => f.id !== id)]);
      }
    } catch (err) {
      handleFirestoreError(
        err,
        existingId ? OperationType.UPDATE : OperationType.CREATE,
        `school_google_forms/${id}`
      );
    }
  };

  const handleDeleteLinkedForm = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'school_google_forms', id));
      setLinkedForms((prev) => prev.filter((f) => f.id !== id));
      showNotice('Google Form unlinked from portal.');
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `school_google_forms/${id}`);
    }
  };

  // Explicit one-click starter data loader (2-phase batch so fee/exam studentId exists() rule passes)
  const handleSeedSampleData = async () => {
    if (!authUser || !isVerifiedOwner) return;
    setSeeding(true);
    try {
      const seed = getSampleSchoolSeed(getCurrentMonthKey(), getTodayIso());
      const meta = ownerMeta();

      // Phase 1: Settings + Students
      const batch1 = writeBatch(db);
      batch1.set(doc(db, 'school_settings', 'main'), {
        ...sanitizeSettings(DEFAULT_SCHOOL_SETTINGS),
        ...meta,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      seed.students.forEach((s) => {
        const { id, ...rest } = s;
        batch1.set(doc(db, 'school_students', id), {
          ...sanitizeStudent(rest),
          ...meta,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      });
      await batch1.commit();

      // Phase 2: Staff, Fees, Exams, Notices, Timetable (references committed students)
      const batch2 = writeBatch(db);
      seed.staff.forEach((m) => {
        const { id, ...rest } = m;
        batch2.set(doc(db, 'school_staff', id), {
          ...sanitizeStaff(rest),
          ...meta,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      });
      seed.fees.forEach((f) => {
        const { id, ...rest } = f;
        batch2.set(doc(db, 'school_fees', id), {
          ...sanitizeFee(rest),
          ...meta,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      });
      seed.exams.forEach((e) => {
        const { id, ...rest } = e;
        batch2.set(doc(db, 'school_exams', id), {
          ...sanitizeExam(rest),
          ...meta,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      });
      seed.notices.forEach((n) => {
        const { id, ...rest } = n;
        batch2.set(doc(db, 'school_notices', id), {
          ...sanitizeNotice(rest),
          ...meta,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      });
      seed.timetables.forEach((t) => {
        const { id, ...rest } = t;
        batch2.set(doc(db, 'school_timetables', id), {
          ...sanitizeTimetable(rest),
          ...meta,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      });
      await batch2.commit();

      await loadAllSchoolData();
      showNotice('Sample school records loaded cleanly into your database.');
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'school_students');
    } finally {
      setSeeding(false);
    }
  };

  // --- Auth Gate UI ---
  if (!authReady) {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center text-sm text-slate-600">
        Checking authorized school administrator session...
      </div>
    );
  }

  if (!isVerifiedOwner) {
    return (
      <div className="space-y-6 pb-12">
        <section className="bg-emerald-950 text-white rounded-3xl p-6 sm:p-10 border border-emerald-800">
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-semibold text-amber-300 tracking-wide">
              Main Campus, Notak · Playgroup to Grade 10
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold font-serif text-white">
              Educare Kids Grammar School System Notak
            </h1>
            <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed">
              Complete school administration suite covering student admissions, ID cards, leaving certificates,
              daily attendance, monthly fee challans (3-copy bank/school/parent print), teacher payroll,
              exam marksheets &amp; report cards, class timetables, and parent circulars.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                disabled={signingIn}
                onClick={handleSignIn}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-sm inline-flex items-center gap-2 cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>{signingIn ? 'Signing in...' : 'Principal / Owner Sign In'}</span>
              </button>
              {onOpenOnlineAdmission && (
                <button
                  type="button"
                  onClick={onOpenOnlineAdmission}
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white border border-emerald-500 font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
                >
                  <FilePlus2 className="w-4 h-4 text-amber-300" />
                  <span>Online Admission Form</span>
                </button>
              )}
              {authUser && !isVerifiedOwner && (
                <button
                  type="button"
                  onClick={() => {
                    clearCachedFormsAccessToken();
                    signOut(auth);
                  }}
                  className="min-h-[44px] px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out ({authUser.email})</span>
                </button>
              )}
            </div>
            {authError && (
              <div className="bg-amber-950/70 border border-amber-400/50 rounded-xl p-3 text-xs font-semibold text-amber-200 flex items-start gap-2 pt-2">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-300" />
                <span>{authError}</span>
              </div>
            )}
            {authUser && !isVerifiedOwner && (
              <div className="bg-rose-950/60 border border-rose-400/40 rounded-xl p-3 text-xs text-amber-100 flex items-start gap-2">
                <Lock className="w-4 h-4 shrink-0 mt-0.5 text-amber-300" />
                <span>
                  Currently signed in as <strong>{authUser.email || 'unknown account'}</strong>. This school database is private and restricted to the verified owner email (<strong>{OWNER_EMAIL}</strong>).
                </span>
              </div>
            )}
            {(isInIframe || authError) && typeof window !== 'undefined' && (
              <div className="bg-emerald-900/70 border border-emerald-500/50 rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs text-emerald-100">
                  Popup blocked or preview frame restricting Google Sign-In? Open this portal in a full browser tab.
                </p>
                <a
                  href={window.location.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[38px] inline-flex items-center justify-center gap-1.5 bg-white hover:bg-emerald-50 text-emerald-950 font-bold px-4 py-2 rounded-lg text-xs whitespace-nowrap shrink-0"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open in Full Window</span>
                </a>
              </div>
            )}
          </div>
        </section>

        <SchoolLinksBar
          onNavigateAdmission={onOpenOnlineAdmission}
          schoolName={settings.schoolName}
        />

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { title: 'Admissions & ID Cards', desc: 'Full student records, B-Form storage, Excel/PDF exports, Student ID & Leaving Certificates.' },
            { title: 'Fees & 3-Copy Challans', desc: 'Bulk monthly class vouchers, partial/full payment receipts, defaulters filter, and Excel ledger.' },
            { title: 'Attendance & Payroll', desc: 'Daily class-wise P/A/L/T register with printable sheets plus teacher salary payment slips.' },
            { title: 'Exams, Diary & Notices', desc: 'Auto-graded term report cards, class rank positions, weekly timetable, and parent circulars.' },
          ].map((feat) => (
            <div key={feat.title} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-1.5">
              <h2 className="text-sm font-bold text-slate-900">{feat.title}</h2>
              <p className="text-xs text-slate-600 leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </section>
      </div>
    );
  }

  // --- Authenticated School ERP Shell ---
  return (
    <div className="space-y-4 pb-12">
      {/* Top School Contextual Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl px-4 sm:px-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-emerald-900 text-amber-300 flex items-center justify-center shrink-0">
            <School className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h1 className="text-sm sm:text-base font-extrabold text-slate-900 truncate">
              {settings.schoolName}
            </h1>
            <div className="text-[11px] text-slate-500 truncate">
              Session {settings.academicSession} · Principal: {settings.principalName} · {settings.phone}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            disabled={loadingData}
            onClick={loadAllSchoolData}
            className="min-h-[36px] px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`} />
            <span>Sync</span>
          </button>
          <button
            type="button"
            onClick={() => {
              clearCachedFormsAccessToken();
              signOut(auth);
            }}
            className="min-h-[36px] px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      <SchoolLinksBar
        compact
        onNavigateAdmission={onOpenOnlineAdmission}
        schoolName={settings.schoolName}
      />

      {toast && (
        <div
          className={`px-4 py-2.5 rounded-xl border text-xs font-bold flex items-center gap-2 ${
            toast.type === 'ok'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-rose-50 border-rose-200 text-rose-900'
          }`}
        >
          {toast.type === 'ok' ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <AlertTriangle className="w-4 h-4 shrink-0" />}
          <span>{toast.msg}</span>
        </div>
      )}

      {/* Mobile / Tablet Module Bar */}
      <div className="lg:hidden bg-white border border-slate-200 rounded-2xl p-2 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
        {NAV_MODULES.map((mod) => {
          const Icon = mod.icon;
          const active = activeModule === mod.id;
          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => setActiveModule(mod.id)}
              className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                active ? 'bg-emerald-900 text-white' : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{mod.label}</span>
            </button>
          );
        })}
      </div>

      {/* Desktop Sidebar + Main Viewport */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <aside className="hidden lg:block lg:col-span-3 xl:col-span-2 bg-white border border-slate-200 rounded-2xl p-2.5 space-y-1 sticky top-20">
          {NAV_MODULES.map((mod) => {
            const Icon = mod.icon;
            const active = activeModule === mod.id;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => setActiveModule(mod.id)}
                className={`w-full min-h-[40px] px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-2.5 transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-emerald-900 text-white'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-amber-300' : 'text-slate-500'}`} />
                <span className="truncate">{mod.label}</span>
              </button>
            );
          })}
        </aside>

        <section className="lg:col-span-9 xl:col-span-10 min-w-0">
          {loadingData && students.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center text-xs text-slate-500">
              Loading school records from secure database...
            </div>
          ) : (
            <>
              {activeModule === 'overview' && (
                <SchoolOverviewTab
                  settings={settings}
                  students={students}
                  staff={staff}
                  attendance={attendance}
                  fees={fees}
                  exams={exams}
                  notices={notices}
                  onNavigateModule={(m) => setActiveModule(m as SchoolModuleId)}
                  onSeedSampleData={handleSeedSampleData}
                  seeding={seeding}
                />
              )}
              {activeModule === 'students' && (
                <SchoolStudentsTab
                  settings={settings}
                  students={students}
                  onSaveStudent={handleSaveStudent}
                  onDeleteStudent={handleDeleteStudent}
                />
              )}
              {activeModule === 'admissions' && (
                <SchoolAdmissionsTab
                  settings={settings}
                  admissions={admissions}
                  linkedForms={linkedForms}
                  studentsCount={students.length}
                  onSaveAdmission={handleSaveAdmission}
                  onDeleteAdmission={handleDeleteAdmission}
                  onEnrollApprovedStudent={handleEnrollApprovedStudent}
                  onSaveLinkedForm={handleSaveLinkedForm}
                  onDeleteLinkedForm={handleDeleteLinkedForm}
                  onAdmissionCreatedLocal={(adm) => setAdmissions((prev) => [adm, ...prev])}
                />
              )}
              {activeModule === 'staff' && (
                <SchoolStaffTab
                  settings={settings}
                  staff={staff}
                  onSaveStaff={handleSaveStaff}
                  onDeleteStaff={handleDeleteStaff}
                />
              )}
              {activeModule === 'attendance' && (
                <SchoolAttendanceTab
                  settings={settings}
                  students={students}
                  attendance={attendance}
                  onSaveAttendance={handleSaveAttendance}
                />
              )}
              {activeModule === 'fees' && (
                <SchoolFeesTab
                  settings={settings}
                  students={students}
                  fees={fees}
                  onSaveFee={handleSaveFee}
                  onBulkGenerateClassFees={handleBulkGenerateClassFees}
                  onDeleteFee={handleDeleteFee}
                />
              )}
              {activeModule === 'exams' && (
                <SchoolExamsTab
                  settings={settings}
                  students={students}
                  exams={exams}
                  onSaveExam={handleSaveExam}
                  onDeleteExam={handleDeleteExam}
                />
              )}
              {activeModule === 'timetable' && (
                <SchoolTimetableTab
                  settings={settings}
                  staff={staff}
                  timetables={timetables}
                  onSaveTimetable={handleSaveTimetable}
                />
              )}
              {activeModule === 'notices' && (
                <SchoolNoticesTab
                  settings={settings}
                  notices={notices}
                  onSaveNotice={handleSaveNotice}
                  onDeleteNotice={handleDeleteNotice}
                />
              )}
              {activeModule === 'settings' && (
                <SchoolSettingsTab
                  settings={settings}
                  onSaveSettings={handleSaveSettings}
                />
              )}
            </>
          )}
        </section>
      </div>
    </div>
  );
};

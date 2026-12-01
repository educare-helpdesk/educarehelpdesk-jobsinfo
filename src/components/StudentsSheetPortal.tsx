import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signOut,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  where,
  writeBatch,
  serverTimestamp,
} from 'firebase/firestore';
import {
  Lock,
  LogIn,
  LogOut,
  Search,
  Plus,
  FileSpreadsheet,
  FileText,
  Image as ImageIcon,
  Eye,
  EyeOff,
  Copy,
  Check,
  Trash2,
  Edit3,
  X,
  RefreshCw,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  Calculator,
  Users,
  Wallet,
  ExternalLink,
} from 'lucide-react';
import {
  auth,
  db,
  googleProvider,
  OWNER_EMAIL,
  OperationType,
  handleFirestoreError,
} from '../firebase';
import {
  StudentLedgerRecord,
  computeUnpaidFee,
  computeSheetSummary,
  exportStudentsToExcel,
  exportStudentsToPDF,
  exportStudentsToJPG,
} from '../utils/studentSheetExports';
import { safeCopyToClipboard } from '../utils/clipboard';

const CLASS_OPTIONS = ['Matric', 'F.A', 'B.A', 'BS', 'B.Ed', 'Diploma', 'M.A / M.Sc', 'Other'];
const SEMESTER_TERMS: Array<'' | 'Spring' | 'Autumn'> = ['', 'Spring', 'Autumn'];
const SEMESTER_NUMBERS: Array<'' | '1st' | '2nd' | '3rd' | '4th' | 'Additional'> = [
  '',
  '1st',
  '2nd',
  '3rd',
  '4th',
  'Additional',
];
const ADMISSION_STATUSES: Array<
  '' | 'Pending' | 'Applied' | 'Verified' | 'Confirmed' | 'Objection' | 'Cancelled'
> = ['', 'Pending', 'Applied', 'Verified', 'Confirmed', 'Objection', 'Cancelled'];

type QuickFilter =
  | 'all'
  | 'unpaid'
  | 'cleared'
  | 'adm-pending'
  | 'confirmed'
  | 'pass'
  | 'fail-reappear';

function sanitizeRecordPayload(
  raw: Partial<StudentLedgerRecord>,
  fallbackSrNo: number
): Omit<StudentLedgerRecord, 'id' | 'ownerUid' | 'ownerEmail'> {
  const safeStr = (val: unknown, max: number): string =>
    typeof val === 'string' ? val.trim().slice(0, max) : '';

  const safeNum = (val: unknown, min: number, max: number): number => {
    const n = Number(val);
    if (!Number.isFinite(n)) return min;
    return Math.min(max, Math.max(min, Math.round(n)));
  };

  const term = raw.semesterTerm;
  const semNum = raw.semesterNumber;
  const adm = raw.admissionStatus;
  const res = raw.resultStatus;

  return {
    srNo: safeNum(raw.srNo ?? fallbackSrNo, 1, 9999),
    studentName: safeStr(raw.studentName, 120) || 'Unnamed Student',
    trackingId: safeStr(raw.trackingId, 60),
    username: safeStr(raw.username, 60),
    password: safeStr(raw.password, 60),
    programClass: safeStr(raw.programClass, 60),
    challanNo: safeStr(raw.challanNo, 60),
    courseCode: safeStr(raw.courseCode, 120),
    semesterTerm: term === 'Spring' || term === 'Autumn' ? term : '',
    semesterNumber:
      semNum === '1st' ||
      semNum === '2nd' ||
      semNum === '3rd' ||
      semNum === '4th' ||
      semNum === 'Additional'
        ? semNum
        : '',
    feeAmount: safeNum(raw.feeAmount, 0, 10000000),
    feePaid: safeNum(raw.feePaid, 0, 10000000),
    admissionStatus:
      adm === 'Pending' ||
      adm === 'Applied' ||
      adm === 'Verified' ||
      adm === 'Confirmed' ||
      adm === 'Objection' ||
      adm === 'Cancelled'
        ? adm
        : '',
    resultStatus: res === 'Pass' || res === 'Fail' || res === 'Reappear' ? res : '',
    remarks: safeStr(raw.remarks, 300),
  };
}

export const StudentsSheetPortal: React.FC = () => {
  const [authUser, setAuthUser] = useState<User | null>(auth.currentUser);
  const [authReady, setAuthReady] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string>('');
  const [signingIn, setSigningIn] = useState<boolean>(false);

  const [records, setRecords] = useState<StudentLedgerRecord[]>([]);
  const [loadingRecords, setLoadingRecords] = useState<boolean>(false);
  const [seeding, setSeeding] = useState<boolean>(false);
  const [syncNotice, setSyncNotice] = useState<string>('');
  const [saveBanner, setSaveBanner] = useState<string>('');
  const [boundaryError, setBoundaryError] = useState<Error | null>(null);

  // Filtering & Display State
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [quickFilter, setQuickFilter] = useState<QuickFilter>('all');
  const [classFilter, setClassFilter] = useState<string>('All');
  const [termFilter, setTermFilter] = useState<string>('All');
  const [showPasswords, setShowPasswords] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string>('');
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Add / Modal Editor State
  const [editingModalRecord, setEditingModalRecord] = useState<StudentLedgerRecord | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState<boolean>(false);

  // Track whether automatic initial seed has already run this session
  const autoSeedAttemptedRef = useRef<boolean>(false);
  const saveTimersRef = useRef<Record<string, ReturnType<typeof setTimeout>>>({});
  const recordsRef = useRef<StudentLedgerRecord[]>([]);
  recordsRef.current = records;

  const isVerifiedOwner = useMemo(() => {
    return Boolean(
      authUser &&
        authUser.emailVerified &&
        authUser.email?.toLowerCase() === OWNER_EMAIL.toLowerCase()
    );
  }, [authUser]);

  const isInIframe = useMemo(() => {
    try {
      return typeof window !== 'undefined' && window.self !== window.top;
    } catch {
      return true;
    }
  }, []);

  // Listen to Firebase Auth state & resolve any redirect login result
  useEffect(() => {
    let active = true;
    const readyFallback = setTimeout(() => {
      if (active) setAuthReady(true);
    }, 3500);

    getRedirectResult(auth).catch((err: any) => {
      if (!active) return;
      if (err?.code === 'auth/unauthorized-domain') {
        const host = typeof window !== 'undefined' ? window.location.hostname : 'this domain';
        setAuthError(
          `Domain "${host}" is not authorized in Firebase Authentication. Open the portal from your AI Studio app URL or add "${host}" under Firebase Authentication -> Authorized domains.`
        );
      } else if (err?.code) {
        setAuthError(err?.message || 'Google redirect sign-in could not complete.');
      }
    });

    const unsub = onAuthStateChanged(auth, (user) => {
      if (!active) return;
      clearTimeout(readyFallback);
      setAuthUser(user);
      setAuthReady(true);
      if (user) setAuthError('');
    });

    return () => {
      active = false;
      clearTimeout(readyFallback);
      unsub();
    };
  }, []);

  // Ensure owner admin doc & attach Firestore listener ONLY when verified owner is signed in
  useEffect(() => {
    if (!authReady || !authUser || !isVerifiedOwner) {
      setRecords([]);
      setEditingModalRecord(null);
      setIsCreatingNew(false);
      setDeleteConfirmId(null);
      setShowPasswords(false);
      setSearchQuery('');
      Object.keys(saveTimersRef.current).forEach((k) => clearTimeout(saveTimersRef.current[k]));
      saveTimersRef.current = {};
      return;
    }

    let isMounted = true;
    setLoadingRecords(true);

    const ensureAdminProfile = async () => {
      try {
        const adminRef = doc(db, 'admins', authUser.uid);
        const snap = await getDoc(adminRef);
        if (!snap.exists()) {
          await setDoc(adminRef, {
            uid: authUser.uid,
            email: OWNER_EMAIL,
            role: 'owner',
            createdAt: serverTimestamp(),
          });
        }
      } catch (err) {
        console.warn('Admin profile check notice:', err);
      }
    };

    ensureAdminProfile();

    const recordsQuery = query(
      collection(db, 'student_records'),
      where('ownerUid', '==', authUser.uid),
      where('ownerEmail', '==', OWNER_EMAIL)
    );

    const unsub = onSnapshot(
      recordsQuery,
      (snapshot) => {
        if (!isMounted) return;
        const rows: StudentLedgerRecord[] = snapshot.docs.map((d) => {
          const data = d.data() as Record<string, any>;
          return {
            id: d.id,
            srNo: Number(data.srNo) || 1,
            studentName: String(data.studentName || ''),
            trackingId: String(data.trackingId || ''),
            username: String(data.username || ''),
            password: String(data.password || ''),
            programClass: String(data.programClass || ''),
            challanNo: String(data.challanNo || ''),
            courseCode: String(data.courseCode || ''),
            semesterTerm: data.semesterTerm || '',
            semesterNumber: data.semesterNumber || '',
            feeAmount: Number(data.feeAmount) || 0,
            feePaid: Number(data.feePaid) || 0,
            admissionStatus: data.admissionStatus || '',
            resultStatus: data.resultStatus || '',
            remarks: String(data.remarks || ''),
            ownerUid: String(data.ownerUid || authUser.uid),
            ownerEmail: String(data.ownerEmail || OWNER_EMAIL),
          };
        });

        rows.sort((a, b) => a.srNo - b.srNo);
        setRecords(rows);
        setLoadingRecords(false);

        if (rows.length === 0 && !autoSeedAttemptedRef.current) {
          autoSeedAttemptedRef.current = true;
          seedOfficialRows(rows);
        }
      },
      (error) => {
        if (!isMounted) return;
        setLoadingRecords(false);
        const msg = error instanceof Error ? error.message : String(error);
        if (msg.includes('offline') || msg.includes('unavailable')) {
          setSyncNotice('Database connection is temporarily unavailable. Check your internet connection and click Retry.');
          return;
        }
        try {
          handleFirestoreError(error, OperationType.LIST, 'student_records');
        } catch (wrapped) {
          setBoundaryError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
        }
      }
    );

    return () => {
      isMounted = false;
      unsub();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authReady, authUser, isVerifiedOwner]);

  const showTempSaved = (msg: string) => {
    setSaveBanner(msg);
    setTimeout(() => {
      setSaveBanner((prev) => (prev === msg ? '' : prev));
    }, 2400);
  };

  const seedOfficialRows = async (existingList: StudentLedgerRecord[] = records) => {
    if (!authUser || !isVerifiedOwner || seeding) return;
    setSeeding(true);
    setSyncNotice('');

    try {
      const idToken = await authUser.getIdToken();
      const res = await fetch('/api/owner/student-sheet-seed', {
        headers: {
          Authorization: `Bearer ${idToken}`,
        },
      });
      const json = await res.json();
      if (!res.ok || !json.success || !Array.isArray(json.records)) {
        throw new Error(json.error || 'Could not load official student sheet seed.');
      }

      const existingIds = new Set(existingList.map((r) => r.id));
      const missingRows = json.records.filter((r: StudentLedgerRecord) => !existingIds.has(r.id));

      if (missingRows.length === 0) {
        showTempSaved('All 59 official sheet rows are already synced.');
        setSeeding(false);
        return;
      }

      const batch = writeBatch(db);
      for (const row of missingRows) {
        const clean = sanitizeRecordPayload(row, row.srNo || 1);
        const docRef = doc(db, 'student_records', row.id);
        batch.set(docRef, {
          ...clean,
          ownerUid: authUser.uid,
          ownerEmail: OWNER_EMAIL,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }

      await batch.commit();
      showTempSaved(`Synced ${missingRows.length} student records from the official sheet.`);
    } catch (err: any) {
      setSyncNotice(err?.message || 'Unable to sync student records.');
    } finally {
      setSeeding(false);
    }
  };

  const formatAuthFailureMessage = (err: any): string => {
    const code = err?.code || '';
    const host = typeof window !== 'undefined' ? window.location.hostname : 'this domain';
    if (code === 'auth/popup-blocked') {
      return 'Your browser blocked the Google Sign-In popup. Allow popups for this site, or click "Use Redirect Login" below.';
    }
    if (code === 'auth/popup-closed-by-user') {
      return 'The Google Sign-In window was closed before completing login. If your browser blocks popups inside frames, click "Use Redirect Login" or "Open in Full Window" below.';
    }
    if (code === 'auth/cancelled-popup-request') {
      return 'Another Google Sign-In window is already open or was interrupted. Please click Sign in again.';
    }
    if (code === 'auth/unauthorized-domain') {
      return `Google Sign-In is not yet enabled on "${host}". Please open the app via its AI Studio URL or add "${host}" to Firebase Authentication -> Settings -> Authorized domains.`;
    }
    if (code === 'auth/web-storage-unsupported' || code === 'auth/operation-not-supported-in-this-environment') {
      return 'Browser storage/cookies are restricted in this frame. Click "Open in Full Window" below and sign in there.';
    }
    if (code === 'auth/network-request-failed') {
      return 'Network error while reaching Google Sign-In. Check your internet connection and verify your Windows 7 system date & time are accurate.';
    }
    return err?.message || 'Sign-in failed. Please try again or use Redirect Sign-In.';
  };

  const handleOwnerSignIn = async () => {
    setSigningIn(true);
    setAuthError('');
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err: any) {
      setAuthError(formatAuthFailureMessage(err));
    } finally {
      setSigningIn(false);
    }
  };

  const handleOwnerRedirectSignIn = async () => {
    setSigningIn(true);
    setAuthError('');
    try {
      await signInWithRedirect(auth, googleProvider);
    } catch (err: any) {
      setAuthError(formatAuthFailureMessage(err));
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    autoSeedAttemptedRef.current = false;
    setRecords([]);
    setEditingModalRecord(null);
    setIsCreatingNew(false);
    setDeleteConfirmId(null);
    setShowPasswords(false);
    setSearchQuery('');
    Object.keys(saveTimersRef.current).forEach((k) => clearTimeout(saveTimersRef.current[k]));
    saveTimersRef.current = {};
    await signOut(auth);
  };

  const persistRowUpdate = async (record: StudentLedgerRecord) => {
    if (!authUser || !isVerifiedOwner) return;
    const path = `student_records/${record.id}`;
    try {
      const clean = sanitizeRecordPayload(record, record.srNo);
      await updateDoc(doc(db, 'student_records', record.id), {
        ...clean,
        updatedAt: serverTimestamp(),
      });
      showTempSaved(`Saved Row #${clean.srNo} (${clean.studentName})`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg.includes('offline') || msg.includes('unavailable')) {
        setSyncNotice('Changes queued or paused while offline. Reconnect and verify Row #' + record.srNo + '.');
        return;
      }
      try {
        handleFirestoreError(err, OperationType.UPDATE, path);
      } catch (wrapped) {
        setSyncNotice(wrapped instanceof Error ? wrapped.message : 'Unable to save row update.');
      }
    }
  };

  const handleInlineFieldChange = (
    recordId: string,
    patch: Partial<StudentLedgerRecord>,
    immediate: boolean = false
  ) => {
    const baseRow = recordsRef.current.find((r) => r.id === recordId);
    if (!baseRow) return;
    const mergedRow: StudentLedgerRecord = { ...baseRow, ...patch };

    setRecords((prev) => prev.map((row) => (row.id === recordId ? mergedRow : row)));

    if (saveTimersRef.current[recordId]) {
      clearTimeout(saveTimersRef.current[recordId]);
    }

    if (immediate) {
      persistRowUpdate(mergedRow);
    } else {
      saveTimersRef.current[recordId] = setTimeout(() => {
        const latest = recordsRef.current.find((r) => r.id === recordId) || mergedRow;
        persistRowUpdate(latest);
      }, 650);
    }
  };

  const handleOpenAddModal = () => {
    const nextSr = records.reduce((max, r) => Math.max(max, r.srNo), 0) + 1;
    setIsCreatingNew(true);
    setEditingModalRecord({
      id: `student_${Date.now()}`,
      srNo: nextSr,
      studentName: '',
      trackingId: '',
      username: '',
      password: '',
      programClass: 'B.A',
      challanNo: '',
      courseCode: '',
      semesterTerm: 'Autumn',
      semesterNumber: '1st',
      feeAmount: 0,
      feePaid: 0,
      admissionStatus: 'Pending',
      resultStatus: '',
      remarks: '',
    });
  };

  const handleSaveModalRecord = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingModalRecord || !authUser || !isVerifiedOwner) return;

    const clean = sanitizeRecordPayload(editingModalRecord, editingModalRecord.srNo);
    const docId = editingModalRecord.id;
    const path = `student_records/${docId}`;

    try {
      if (isCreatingNew) {
        await setDoc(doc(db, 'student_records', docId), {
          ...clean,
          ownerUid: authUser.uid,
          ownerEmail: OWNER_EMAIL,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        showTempSaved(`Added Student #${clean.srNo} (${clean.studentName})`);
      } else {
        await updateDoc(doc(db, 'student_records', docId), {
          ...clean,
          updatedAt: serverTimestamp(),
        });
        showTempSaved(`Updated Student #${clean.srNo} (${clean.studentName})`);
      }
      setEditingModalRecord(null);
      setIsCreatingNew(false);
    } catch (err) {
      handleFirestoreError(err, isCreatingNew ? OperationType.CREATE : OperationType.UPDATE, path);
    }
  };

  const handleDeleteRow = async (record: StudentLedgerRecord) => {
    if (!authUser || !isVerifiedOwner) return;
    const path = `student_records/${record.id}`;
    try {
      await deleteDoc(doc(db, 'student_records', record.id));
      setDeleteConfirmId(null);
      showTempSaved(`Deleted Row #${record.srNo} (${record.studentName})`);
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  };

  const handleCopyCredentials = async (row: StudentLedgerRecord) => {
    const text = `Student: ${row.studentName}\nUsername: ${row.username || 'N/A'}\nPassword: ${row.password || 'N/A'}\nTracking ID: ${row.trackingId || 'N/A'}`;
    const ok = await safeCopyToClipboard(text);
    if (ok) {
      setCopiedId(row.id);
      setTimeout(() => setCopiedId(''), 1800);
    }
  };

  // Computed Filtering & Live Formulas
  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return records.filter((r) => {
      const unpaid = computeUnpaidFee(r.feeAmount, r.feePaid);

      if (quickFilter === 'unpaid' && unpaid <= 0) return false;
      if (quickFilter === 'cleared' && !(r.feeAmount > 0 && unpaid === 0)) return false;
      if (
        quickFilter === 'adm-pending' &&
        !(r.admissionStatus === 'Pending' || r.admissionStatus === 'Applied' || r.admissionStatus === 'Objection')
      )
        return false;
      if (
        quickFilter === 'confirmed' &&
        !(r.admissionStatus === 'Confirmed' || r.admissionStatus === 'Verified')
      )
        return false;
      if (quickFilter === 'pass' && r.resultStatus !== 'Pass') return false;
      if (quickFilter === 'fail-reappear' && r.resultStatus !== 'Fail' && r.resultStatus !== 'Reappear')
        return false;

      if (classFilter !== 'All' && r.programClass.toLowerCase() !== classFilter.toLowerCase()) return false;
      if (termFilter !== 'All' && r.semesterTerm !== termFilter) return false;

      if (!q) return true;
      return (
        String(r.srNo).includes(q) ||
        r.studentName.toLowerCase().includes(q) ||
        r.trackingId.toLowerCase().includes(q) ||
        r.username.toLowerCase().includes(q) ||
        r.challanNo.toLowerCase().includes(q) ||
        r.courseCode.toLowerCase().includes(q) ||
        r.programClass.toLowerCase().includes(q) ||
        r.remarks.toLowerCase().includes(q)
      );
    });
  }, [records, searchQuery, quickFilter, classFilter, termFilter]);

  const allSummary = useMemo(() => computeSheetSummary(records), [records]);
  const viewSummary = useMemo(() => computeSheetSummary(filteredRecords), [filteredRecords]);

  if (boundaryError) {
    throw boundaryError;
  }

  // 1. Auth Loading Screen
  if (!authReady) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-sm">
        <RefreshCw className="w-8 h-8 text-emerald-700 animate-spin mx-auto mb-3" />
        <p className="text-sm font-semibold text-slate-700">Verifying portal access...</p>
      </div>
    );
  }

  // 2. Owner-Only Gate (No unauthenticated or non-owner access)
  if (!authUser || !isVerifiedOwner) {
    return (
      <div className="max-w-2xl mx-auto my-6 bg-white rounded-3xl border border-slate-200 shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-indigo-950 text-white p-8 text-center space-y-3 border-b-4 border-amber-400">
          <div className="w-14 h-14 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center mx-auto shadow-md">
            <Lock className="w-7 h-7" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif">
            Students Detail AIOU — Owner Vault
          </h2>
          <p className="text-emerald-100 text-xs sm:text-sm max-w-lg mx-auto leading-relaxed">
            Private student portal credentials, tracking IDs, challans, and fee records are encrypted and strictly restricted to the authorized portal owner only.
          </p>
        </div>

        <div className="p-8 space-y-5 text-center">
          {authUser && !isVerifiedOwner && (
            <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 text-left space-y-2">
              <div className="flex items-center gap-2 text-rose-800 font-bold text-sm">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>Access Denied for {authUser.email}</span>
              </div>
              <p className="text-xs text-rose-700">
                This signed-in Google account is not authorized to view, edit, or export student records. Please sign out and log in with the registered owner Google account.
              </p>
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1.5 bg-rose-700 hover:bg-rose-800 text-white font-bold px-3.5 py-2 rounded-lg text-xs transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out & Switch Account</span>
              </button>
            </div>
          )}

          {authError && (
            <div className="bg-amber-50 border border-amber-200 text-amber-900 rounded-xl p-3 text-xs font-semibold">
              {authError}
            </div>
          )}

          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-5 text-left space-y-2 text-xs text-slate-700">
            <div className="font-bold text-slate-900 flex items-center gap-2 text-sm">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              <span>Protected Capabilities (Owner Only):</span>
            </div>
            <ul className="space-y-1 list-disc list-inside text-slate-600">
              <li>Live inline edit & update for all AIOU student rows, tracking IDs, CMS logins, and remarks</li>
              <li>Automated fee ledger formulas (UnPaid = Amount − Paid, Grand Totals, Collection %, Pass Rate %)</li>
              <li>Real-time filtering by Fee Due, Admission Status, Class, Semester, and Pass/Fail/Reappear</li>
              <li>One-click export to Colorful Excel (.xlsx with live Excel formulas), PDF, and high-res JPG</li>
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              disabled={signingIn}
              onClick={handleOwnerSignIn}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-emerald-800 hover:bg-emerald-700 disabled:opacity-60 text-white font-bold px-7 py-3.5 rounded-xl text-sm shadow-md transition-all cursor-pointer"
            >
              <LogIn className="w-4 h-4 text-amber-300" />
              <span>{signingIn ? 'Opening Google Sign-In...' : 'Sign in with Google (Owner Access)'}</span>
            </button>

            <button
              type="button"
              disabled={signingIn}
              onClick={handleOwnerRedirectSignIn}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 disabled:opacity-60 text-slate-800 font-bold px-5 py-3.5 rounded-xl text-xs sm:text-sm border border-slate-300 transition-all cursor-pointer"
              title="Use full-page Google redirect login if popups are blocked on Windows 7 Chrome, Edge, or Firefox"
            >
              <RefreshCw className="w-4 h-4 text-emerald-700" />
              <span>Use Redirect Login</span>
            </button>
          </div>

          {(isInIframe || authError) && typeof window !== 'undefined' && (
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <p className="text-xs font-bold text-blue-950">
                  Popup blocked or using Windows 7 / preview frame?
                </p>
                <p className="text-[11px] text-blue-800">
                  Opening the portal in its own browser window allows Google Sign-In without iframe cookie restrictions.
                </p>
              </div>
              <a
                href={window.location.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 bg-blue-700 hover:bg-blue-800 text-white font-bold px-4 py-2 rounded-lg text-xs whitespace-nowrap shrink-0"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open in Full Window</span>
              </a>
            </div>
          )}
        </div>
      </div>
    );
  }

  // 3. Authenticated Owner Spreadsheet Workspace
  return (
    <div className="space-y-5">
      {/* Top Executive Header & Export Controls */}
      <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-indigo-950 text-white rounded-2xl p-5 sm:p-6 border border-emerald-800 shadow-lg space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-emerald-200 font-semibold">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>Owner Verified: {authUser.email}</span>
              <span aria-hidden="true">·</span>
              <span>Private Real-Time Database</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-white mt-1">
              Students Detail AIOU — Live Ledger & Status Sheet
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleOpenAddModal}
              className="inline-flex items-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold px-3.5 py-2 rounded-lg text-xs transition-colors whitespace-nowrap shrink-0 shadow-xs"
            >
              <Plus className="w-4 h-4" />
              <span>Add Student</span>
            </button>

            <button
              type="button"
              onClick={() => exportStudentsToExcel(filteredRecords)}
              className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-3.5 py-2 rounded-lg text-xs transition-colors whitespace-nowrap shrink-0 border border-emerald-400"
              title="Download colorful Excel (.xlsx) with live SUM, UnPaid, and COUNTIF formulas"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Excel (.xlsx)</span>
            </button>

            <button
              type="button"
              onClick={() => exportStudentsToPDF(filteredRecords, viewSummary, showPasswords)}
              className="inline-flex items-center gap-1.5 bg-rose-600 hover:bg-rose-500 text-white font-bold px-3.5 py-2 rounded-lg text-xs transition-colors whitespace-nowrap shrink-0 border border-rose-400"
              title="Download Landscape Colorful PDF Report"
            >
              <FileText className="w-4 h-4" />
              <span>PDF</span>
            </button>

            <button
              type="button"
              onClick={() => exportStudentsToJPG(filteredRecords, viewSummary, showPasswords)}
              className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-3.5 py-2 rounded-lg text-xs transition-colors whitespace-nowrap shrink-0 border border-indigo-400"
              title="Download High-Resolution Colorful Sheet JPG Image"
            >
              <ImageIcon className="w-4 h-4" />
              <span>JPG Image</span>
            </button>

            <button
              type="button"
              onClick={() => seedOfficialRows(records)}
              disabled={seeding}
              className="inline-flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-60 text-slate-100 font-semibold px-3 py-2 rounded-lg text-xs transition-colors whitespace-nowrap shrink-0 border border-slate-600"
              title="Sync any missing rows from your 59 official sheet students"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${seeding ? 'animate-spin' : ''}`} />
              <span>{seeding ? 'Syncing...' : 'Sync 59 Rows'}</span>
            </button>

            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-slate-200 font-semibold px-3 py-2 rounded-lg text-xs transition-colors whitespace-nowrap shrink-0 border border-slate-700"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Lock / Sign Out</span>
            </button>
          </div>
        </div>

        {(saveBanner || syncNotice) && (
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            {saveBanner && (
              <div className="inline-flex items-center gap-1.5 bg-emerald-900/90 border border-emerald-500 text-emerald-100 text-xs font-semibold px-3 py-1.5 rounded-lg">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
                <span>{saveBanner}</span>
              </div>
            )}
            {syncNotice && (
              <div className="inline-flex items-center gap-1.5 bg-rose-900/90 border border-rose-500 text-rose-100 text-xs font-semibold px-3 py-1.5 rounded-lg">
                <AlertTriangle className="w-3.5 h-3.5 text-rose-300" />
                <span>{syncNotice}</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Live Formula Summary KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-1 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Total Students (=COUNTA)</span>
            <Users className="w-4 h-4 text-emerald-700" />
          </div>
          <div className="text-2xl font-bold font-mono tabular-nums text-slate-900">
            {viewSummary.totalStudents}
            {filteredRecords.length !== records.length && (
              <span className="text-xs font-normal text-slate-500 ml-1">/ {allSummary.totalStudents}</span>
            )}
          </div>
          <div className="text-[11px] text-emerald-700 font-medium">
            {viewSummary.confirmedCount} Confirmed · {viewSummary.pendingCount + viewSummary.appliedCount} Active
          </div>
        </div>

        <div className="bg-blue-50 rounded-xl border border-blue-200 p-4 space-y-1 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-semibold text-blue-800">
            <span>Fee Amount (=SUM)</span>
            <Calculator className="w-4 h-4 text-blue-700" />
          </div>
          <div className="text-2xl font-bold font-mono tabular-nums text-blue-950">
            Rs {viewSummary.totalFeeAmount.toLocaleString()}
          </div>
          <div className="text-[11px] text-blue-700 font-medium">
            Total Billed Ledger
          </div>
        </div>

        <div className="bg-emerald-50 rounded-xl border border-emerald-200 p-4 space-y-1 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-semibold text-emerald-800">
            <span>Fee Paid (=SUM)</span>
            <Wallet className="w-4 h-4 text-emerald-700" />
          </div>
          <div className="text-2xl font-bold font-mono tabular-nums text-emerald-950">
            Rs {viewSummary.totalFeePaid.toLocaleString()}
          </div>
          <div className="text-[11px] text-emerald-700 font-semibold">
            Collection Rate: {viewSummary.collectionPercent}%
          </div>
        </div>

        <div className="bg-rose-50 rounded-xl border border-rose-200 p-4 space-y-1 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-semibold text-rose-800">
            <span>UnPaid (=Amt−Paid)</span>
            <AlertTriangle className="w-4 h-4 text-rose-700" />
          </div>
          <div className="text-2xl font-bold font-mono tabular-nums text-rose-900">
            Rs {viewSummary.totalFeeUnpaid.toLocaleString()}
          </div>
          <div className="text-[11px] text-rose-700 font-semibold">
            {viewSummary.unpaidStudentsCount} Students with Due Fee
          </div>
        </div>

        <div className="col-span-2 lg:col-span-1 bg-amber-50 rounded-xl border border-amber-200 p-4 space-y-1 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-semibold text-amber-900">
            <span>Results (=COUNTIF)</span>
            <CheckCircle2 className="w-4 h-4 text-amber-700" />
          </div>
          <div className="text-lg font-bold font-mono tabular-nums text-slate-900">
            <span className="text-emerald-700">{viewSummary.passCount}P</span>
            <span className="mx-1.5 text-slate-400">/</span>
            <span className="text-rose-700">{viewSummary.failCount}F</span>
            <span className="mx-1.5 text-slate-400">/</span>
            <span className="text-amber-700">{viewSummary.reappearCount}R</span>
          </div>
          <div className="text-[11px] text-amber-900 font-semibold">
            Pass Rate: {viewSummary.passRatePercent}%
          </div>
        </div>
      </div>

      {/* Filter & Status Checking Toolbar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3 shadow-2xs">
        <div className="flex flex-col lg:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search student name, username, tracking ID, challan no, course code, or remarks..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs sm:text-sm text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-emerald-600 focus:bg-white"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={classFilter}
              onChange={(e) => setClassFilter(e.target.value)}
              aria-label="Filter by Class"
              className="bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-emerald-600"
            >
              <option value="All">All Classes</option>
              {CLASS_OPTIONS.map((cls) => (
                <option key={cls} value={cls}>
                  {cls}
                </option>
              ))}
            </select>

            <select
              value={termFilter}
              onChange={(e) => setTermFilter(e.target.value)}
              aria-label="Filter by Semester Term"
              className="bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-emerald-600"
            >
              <option value="All">All Semesters</option>
              <option value="Spring">Spring</option>
              <option value="Autumn">Autumn</option>
            </select>

            <button
              type="button"
              onClick={() => setShowPasswords((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                showPasswords
                  ? 'bg-indigo-700 text-white border-indigo-800'
                  : 'bg-slate-50 text-slate-700 border-slate-300 hover:bg-slate-100'
              }`}
            >
              {showPasswords ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>{showPasswords ? 'Hide Passwords' : 'Show Passwords'}</span>
            </button>
          </div>
        </div>

        {/* Interactive Status Filter Segmented Controls */}
        <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
          {(
            [
              { id: 'all', label: `All (${allSummary.totalStudents})` },
              { id: 'unpaid', label: `UnPaid Due (${allSummary.unpaidStudentsCount})` },
              { id: 'cleared', label: 'Fee Cleared' },
              { id: 'adm-pending', label: `Pending / Objection (${allSummary.pendingCount + allSummary.appliedCount + allSummary.objectionCount})` },
              { id: 'confirmed', label: `Confirmed (${allSummary.confirmedCount})` },
              { id: 'pass', label: `Pass (${allSummary.passCount})` },
              { id: 'fail-reappear', label: `Fail / Reappear (${allSummary.failCount + allSummary.reappearCount})` },
            ] as Array<{ id: QuickFilter; label: string }>
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setQuickFilter(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                quickFilter === tab.id
                  ? 'bg-slate-900 text-white shadow-2xs'
                  : 'text-slate-700 hover:text-slate-950 hover:bg-white/70'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Colorful Spreadsheet Table */}
      <div className="bg-white rounded-2xl border border-slate-300 shadow-sm overflow-hidden">
        {loadingRecords ? (
          <div className="p-10 text-center space-y-2">
            <RefreshCw className="w-7 h-7 text-emerald-700 animate-spin mx-auto" />
            <p className="text-xs font-semibold text-slate-600">Loading your protected student ledger...</p>
          </div>
        ) : filteredRecords.length === 0 ? (
          <div className="p-10 text-center space-y-3">
            <p className="text-sm font-bold text-slate-800">
              {records.length === 0
                ? 'Your sheet currently has no saved rows yet.'
                : 'No student rows match the current search or status filter.'}
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {records.length === 0 ? (
                <button
                  type="button"
                  onClick={() => seedOfficialRows(records)}
                  className="bg-emerald-700 hover:bg-emerald-600 text-white font-bold px-4 py-2 rounded-lg text-xs"
                >
                  Load 59 Official Sheet Records
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setQuickFilter('all');
                    setClassFilter('All');
                    setTermFilter('All');
                  }}
                  className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-4 py-2 rounded-lg text-xs"
                >
                  Reset Filters
                </button>
              )}
              <button
                type="button"
                onClick={handleOpenAddModal}
                className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold px-4 py-2 rounded-lg text-xs"
              >
                + Add New Student Row
              </button>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto max-h-[70vh]">
            <table className="w-full border-collapse text-xs text-left">
              <thead className="sticky top-0 z-20 text-white">
                {/* Group Headers Matching Official Sheet */}
                <tr className="text-[11px] font-bold tracking-wide text-center">
                  <th colSpan={8} className="bg-slate-900 py-1.5 px-2 border border-slate-700">
                    STUDENT PORTAL CREDENTIALS &amp; COURSE RECORD
                  </th>
                  <th colSpan={2} className="bg-amber-800 py-1.5 px-2 border border-amber-700">
                    Semmester
                  </th>
                  <th colSpan={3} className="bg-blue-900 py-1.5 px-2 border border-blue-700">
                    Fee Status (PKR)
                  </th>
                  <th rowSpan={2} className="bg-purple-900 py-2 px-2.5 border border-purple-700 min-w-[125px]">
                    Admission Status
                  </th>
                  <th colSpan={3} className="bg-rose-900 py-1.5 px-2 border border-rose-700">
                    Result Status
                  </th>
                  <th rowSpan={2} className="bg-slate-800 py-2 px-2.5 border border-slate-700 min-w-[180px]">
                    Remarks
                  </th>
                  <th rowSpan={2} className="bg-slate-950 py-2 px-2.5 border border-slate-700 min-w-[96px]">
                    Actions
                  </th>
                </tr>

                {/* Sub-Column Headers */}
                <tr className="text-[11px] font-bold whitespace-nowrap">
                  <th className="bg-slate-800 py-2 px-2 text-center border border-slate-700 sticky left-0 z-30 min-w-[50px]">
                    Sr. No
                  </th>
                  <th className="bg-emerald-900 py-2 px-2.5 border border-emerald-700 sticky left-[50px] z-30 min-w-[175px]">
                    Student&apos;s Name
                  </th>
                  <th className="bg-emerald-800 py-2 px-2.5 border border-emerald-700 min-w-[125px]">
                    Tracking ID
                  </th>
                  <th className="bg-indigo-900 py-2 px-2.5 border border-indigo-700 min-w-[125px]">
                    Username:
                  </th>
                  <th className="bg-indigo-800 py-2 px-2.5 border border-indigo-700 min-w-[120px]">
                    Password:
                  </th>
                  <th className="bg-teal-900 py-2 px-2.5 border border-teal-700 min-w-[110px]">
                    Class
                  </th>
                  <th className="bg-teal-800 py-2 px-2.5 border border-teal-700 min-w-[120px]">
                    Challan No
                  </th>
                  <th className="bg-teal-900 py-2 px-2.5 border border-teal-700 min-w-[130px]">
                    Course Code
                  </th>
                  <th className="bg-amber-700 py-2 px-2 text-center border border-amber-600 min-w-[100px]">
                    Spring/Autumn
                  </th>
                  <th className="bg-amber-700 py-2 px-2 text-center border border-amber-600 min-w-[115px]">
                    1st/2nd/3rd/4th/Add
                  </th>
                  <th className="bg-blue-800 py-2 px-2 text-right border border-blue-700 min-w-[92px]">
                    Amount
                  </th>
                  <th className="bg-emerald-700 py-2 px-2 text-right border border-emerald-600 min-w-[92px]">
                    Paid
                  </th>
                  <th className="bg-rose-700 py-2 px-2 text-right border border-rose-600 min-w-[96px]">
                    UnPaid (=F)
                  </th>
                  <th className="bg-emerald-800 py-2 px-2 text-center border border-emerald-700 min-w-[54px]">
                    Pass
                  </th>
                  <th className="bg-red-800 py-2 px-2 text-center border border-red-700 min-w-[54px]">
                    Fail
                  </th>
                  <th className="bg-amber-600 py-2 px-2 text-center border border-amber-500 min-w-[68px]">
                    Reapper
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200">
                {filteredRecords.map((row, idx) => {
                  const unpaid = computeUnpaidFee(row.feeAmount, row.feePaid);
                  const zebraBg = idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/90';

                  return (
                    <tr key={row.id} className={`${zebraBg} hover:bg-emerald-50/40 transition-colors`}>
                      {/* Sr. No */}
                      <td
                        className={`py-1.5 px-2 text-center font-mono font-bold text-slate-700 border-r border-slate-200 sticky left-0 z-10 ${
                          idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'
                        }`}
                      >
                        {row.srNo}
                      </td>

                      {/* Student Name */}
                      <td
                        className={`py-1 px-1.5 border-r border-slate-200 sticky left-[50px] z-10 ${
                          idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'
                        }`}
                      >
                        <input
                          type="text"
                          value={row.studentName}
                          onChange={(e) => handleInlineFieldChange(row.id, { studentName: e.target.value })}
                          className="w-full px-1.5 py-1 rounded bg-transparent hover:bg-white focus:bg-white border border-transparent focus:border-emerald-500 font-semibold text-slate-900 focus:outline-hidden"
                          aria-label={`Student Name row ${row.srNo}`}
                        />
                      </td>

                      {/* Tracking ID */}
                      <td className="py-1 px-1.5 border-r border-slate-200">
                        <input
                          type="text"
                          value={row.trackingId}
                          placeholder="Tracking ID"
                          onChange={(e) => handleInlineFieldChange(row.id, { trackingId: e.target.value })}
                          className="w-full px-1.5 py-1 rounded font-mono text-slate-800 bg-transparent hover:bg-white focus:bg-white border border-transparent focus:border-emerald-500 focus:outline-hidden"
                        />
                      </td>

                      {/* Username */}
                      <td className="py-1 px-1.5 border-r border-slate-200">
                        <input
                          type="text"
                          value={row.username}
                          placeholder="Username"
                          onChange={(e) => handleInlineFieldChange(row.id, { username: e.target.value })}
                          className="w-full px-1.5 py-1 rounded font-mono font-semibold text-indigo-950 bg-transparent hover:bg-white focus:bg-white border border-transparent focus:border-indigo-500 focus:outline-hidden"
                        />
                      </td>

                      {/* Password */}
                      <td className="py-1 px-1.5 border-r border-slate-200">
                        <input
                          type={showPasswords ? 'text' : 'password'}
                          value={row.password}
                          placeholder="Password"
                          onChange={(e) => handleInlineFieldChange(row.id, { password: e.target.value })}
                          className="w-full px-1.5 py-1 rounded font-mono text-slate-800 bg-transparent hover:bg-white focus:bg-white border border-transparent focus:border-indigo-500 focus:outline-hidden"
                        />
                      </td>

                      {/* Class */}
                      <td className="py-1 px-1.5 border-r border-slate-200">
                        <select
                          value={CLASS_OPTIONS.includes(row.programClass) ? row.programClass : row.programClass ? 'Custom' : ''}
                          onChange={(e) => {
                            const val = e.target.value;
                            if (val !== 'Custom') {
                              handleInlineFieldChange(row.id, { programClass: val }, true);
                            }
                          }}
                          className="w-full px-1.5 py-1 rounded text-xs font-medium text-teal-950 bg-teal-50/70 border border-teal-200 focus:outline-hidden focus:ring-1 focus:ring-teal-600"
                        >
                          <option value="">Select Class</option>
                          {CLASS_OPTIONS.map((cls) => (
                            <option key={cls} value={cls}>
                              {cls}
                            </option>
                          ))}
                        </select>
                      </td>

                      {/* Challan No */}
                      <td className="py-1 px-1.5 border-r border-slate-200">
                        <input
                          type="text"
                          value={row.challanNo}
                          placeholder="Challan #"
                          onChange={(e) => handleInlineFieldChange(row.id, { challanNo: e.target.value })}
                          className="w-full px-1.5 py-1 rounded font-mono text-slate-800 bg-transparent hover:bg-white focus:bg-white border border-transparent focus:border-teal-500 focus:outline-hidden"
                        />
                      </td>

                      {/* Course Code */}
                      <td className="py-1 px-1.5 border-r border-slate-200">
                        <input
                          type="text"
                          value={row.courseCode}
                          placeholder="e.g. 8601,8602"
                          onChange={(e) => handleInlineFieldChange(row.id, { courseCode: e.target.value })}
                          className="w-full px-1.5 py-1 rounded font-mono text-slate-800 bg-transparent hover:bg-white focus:bg-white border border-transparent focus:border-teal-500 focus:outline-hidden"
                        />
                      </td>

                      {/* Semester Term */}
                      <td className="py-1 px-1.5 border-r border-slate-200">
                        <select
                          value={row.semesterTerm}
                          onChange={(e) =>
                            handleInlineFieldChange(
                              row.id,
                              { semesterTerm: e.target.value as StudentLedgerRecord['semesterTerm'] },
                              true
                            )
                          }
                          className={`w-full px-1 py-1 rounded text-xs font-semibold border focus:outline-hidden ${
                            row.semesterTerm === 'Spring'
                              ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
                              : row.semesterTerm === 'Autumn'
                              ? 'bg-amber-50 text-amber-900 border-amber-300'
                              : 'bg-white text-slate-500 border-slate-200'
                          }`}
                        >
                          <option value="">—</option>
                          <option value="Spring">Spring</option>
                          <option value="Autumn">Autumn</option>
                        </select>
                      </td>

                      {/* Semester Number */}
                      <td className="py-1 px-1.5 border-r border-slate-200">
                        <select
                          value={row.semesterNumber}
                          onChange={(e) =>
                            handleInlineFieldChange(
                              row.id,
                              { semesterNumber: e.target.value as StudentLedgerRecord['semesterNumber'] },
                              true
                            )
                          }
                          className="w-full px-1 py-1 rounded text-xs font-medium bg-amber-50/50 text-slate-800 border border-amber-200 focus:outline-hidden"
                        >
                          {SEMESTER_NUMBERS.map((num) => (
                            <option key={num || 'empty'} value={num}>
                              {num || '—'}
                            </option>
                          ))}
                        </select>
                      </td>

                      {/* Fee Amount */}
                      <td className="py-1 px-1.5 border-r border-slate-200">
                        <input
                          type="number"
                          min={0}
                          value={row.feeAmount || ''}
                          placeholder="0"
                          onChange={(e) =>
                            handleInlineFieldChange(row.id, {
                              feeAmount: Math.max(0, Number(e.target.value) || 0),
                            })
                          }
                          className="w-full px-1.5 py-1 text-right font-mono tabular-nums font-semibold text-blue-950 bg-blue-50/40 rounded border border-transparent focus:border-blue-500 focus:bg-white focus:outline-hidden"
                        />
                      </td>

                      {/* Fee Paid */}
                      <td className="py-1 px-1.5 border-r border-slate-200">
                        <input
                          type="number"
                          min={0}
                          value={row.feePaid || ''}
                          placeholder="0"
                          onChange={(e) =>
                            handleInlineFieldChange(row.id, {
                              feePaid: Math.max(0, Number(e.target.value) || 0),
                            })
                          }
                          className="w-full px-1.5 py-1 text-right font-mono tabular-nums font-semibold text-emerald-900 bg-emerald-50/50 rounded border border-transparent focus:border-emerald-500 focus:bg-white focus:outline-hidden"
                        />
                      </td>

                      {/* Auto Formula UnPaid */}
                      <td
                        className={`py-1.5 px-2 text-right font-mono tabular-nums font-bold border-r border-slate-200 ${
                          unpaid > 0
                            ? 'bg-rose-100 text-rose-800'
                            : row.feeAmount > 0
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'text-slate-400'
                        }`}
                        title="Auto Formula: Amount - Paid"
                      >
                        {unpaid > 0
                          ? unpaid.toLocaleString()
                          : row.feeAmount > 0
                          ? 'Cleared'
                          : '0'}
                      </td>

                      {/* Admission Status */}
                      <td className="py-1 px-1.5 border-r border-slate-200">
                        <select
                          value={row.admissionStatus}
                          onChange={(e) =>
                            handleInlineFieldChange(
                              row.id,
                              { admissionStatus: e.target.value as StudentLedgerRecord['admissionStatus'] },
                              true
                            )
                          }
                          className={`w-full px-1.5 py-1 rounded text-xs font-bold border focus:outline-hidden ${
                            row.admissionStatus === 'Confirmed' || row.admissionStatus === 'Verified'
                              ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                              : row.admissionStatus === 'Objection' || row.admissionStatus === 'Cancelled'
                              ? 'bg-rose-100 text-rose-900 border-rose-300'
                              : row.admissionStatus === 'Applied'
                              ? 'bg-blue-100 text-blue-900 border-blue-300'
                              : row.admissionStatus === 'Pending'
                              ? 'bg-amber-100 text-amber-900 border-amber-300'
                              : 'bg-white text-slate-600 border-slate-200'
                          }`}
                        >
                          {ADMISSION_STATUSES.map((st) => (
                            <option key={st || 'empty'} value={st}>
                              {st || '—'}
                            </option>
                          ))}
                        </select>
                      </td>

                      {/* Result Status 3-Column Clickable Selectors */}
                      <td className="py-1 px-1 text-center border-r border-slate-200">
                        <button
                          type="button"
                          onClick={() =>
                            handleInlineFieldChange(
                              row.id,
                              { resultStatus: row.resultStatus === 'Pass' ? '' : 'Pass' },
                              true
                            )
                          }
                          className={`w-full py-1 rounded font-bold text-[11px] transition-colors border ${
                            row.resultStatus === 'Pass'
                              ? 'bg-emerald-600 text-white border-emerald-700'
                              : 'bg-white text-slate-400 border-slate-200 hover:bg-emerald-50 hover:text-emerald-700'
                          }`}
                        >
                          {row.resultStatus === 'Pass' ? 'PASS' : '—'}
                        </button>
                      </td>

                      <td className="py-1 px-1 text-center border-r border-slate-200">
                        <button
                          type="button"
                          onClick={() =>
                            handleInlineFieldChange(
                              row.id,
                              { resultStatus: row.resultStatus === 'Fail' ? '' : 'Fail' },
                              true
                            )
                          }
                          className={`w-full py-1 rounded font-bold text-[11px] transition-colors border ${
                            row.resultStatus === 'Fail'
                              ? 'bg-rose-600 text-white border-rose-700'
                              : 'bg-white text-slate-400 border-slate-200 hover:bg-rose-50 hover:text-rose-700'
                          }`}
                        >
                          {row.resultStatus === 'Fail' ? 'FAIL' : '—'}
                        </button>
                      </td>

                      <td className="py-1 px-1 text-center border-r border-slate-200">
                        <button
                          type="button"
                          onClick={() =>
                            handleInlineFieldChange(
                              row.id,
                              { resultStatus: row.resultStatus === 'Reappear' ? '' : 'Reappear' },
                              true
                            )
                          }
                          className={`w-full py-1 rounded font-bold text-[11px] transition-colors border ${
                            row.resultStatus === 'Reappear'
                              ? 'bg-amber-500 text-slate-950 border-amber-600'
                              : 'bg-white text-slate-400 border-slate-200 hover:bg-amber-50 hover:text-amber-700'
                          }`}
                        >
                          {row.resultStatus === 'Reappear' ? 'REAP' : '—'}
                        </button>
                      </td>

                      {/* Remarks */}
                      <td className="py-1 px-1.5 border-r border-slate-200">
                        <input
                          type="text"
                          value={row.remarks}
                          placeholder="Add remarks..."
                          onChange={(e) => handleInlineFieldChange(row.id, { remarks: e.target.value })}
                          className="w-full px-1.5 py-1 rounded text-slate-700 bg-transparent hover:bg-white focus:bg-white border border-transparent focus:border-slate-400 focus:outline-hidden"
                        />
                      </td>

                      {/* Row Actions */}
                      <td className="py-1 px-1.5 text-center whitespace-nowrap">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleCopyCredentials(row)}
                            title="Copy Student Credentials"
                            className="p-1.5 rounded hover:bg-slate-200 text-slate-600 hover:text-slate-900"
                          >
                            {copiedId === row.id ? (
                              <Check className="w-3.5 h-3.5 text-emerald-700" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setIsCreatingNew(false);
                              setEditingModalRecord({ ...row });
                            }}
                            title="Open Row Form Editor"
                            className="p-1.5 rounded hover:bg-blue-100 text-blue-700"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          {deleteConfirmId === row.id ? (
                            <button
                              type="button"
                              onClick={() => handleDeleteRow(row)}
                              className="px-2 py-1 rounded bg-rose-600 text-white font-bold text-[10px]"
                            >
                              Confirm
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setDeleteConfirmId(row.id)}
                              title="Delete Student Row"
                              className="p-1.5 rounded hover:bg-rose-100 text-rose-600"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>

              {/* Bottom Formula Totals Row */}
              <tfoot className="bg-emerald-950 text-white font-bold text-xs sticky bottom-0 z-20">
                <tr>
                  <td className="py-2.5 px-2 text-center border-r border-emerald-800">SUM</td>
                  <td className="py-2.5 px-2.5 border-r border-emerald-800">
                    {viewSummary.totalStudents} Students (=COUNTA)
                  </td>
                  <td colSpan={8} className="py-2.5 px-2.5 text-emerald-200 border-r border-emerald-800">
                    Live Auto-Formulas Active · UnPaid = Amount − Paid
                  </td>
                  <td className="py-2.5 px-2 text-right font-mono tabular-nums text-amber-300 border-r border-emerald-800">
                    {viewSummary.totalFeeAmount.toLocaleString()}
                  </td>
                  <td className="py-2.5 px-2 text-right font-mono tabular-nums text-emerald-300 border-r border-emerald-800">
                    {viewSummary.totalFeePaid.toLocaleString()}
                  </td>
                  <td className="py-2.5 px-2 text-right font-mono tabular-nums text-rose-300 border-r border-emerald-800">
                    {viewSummary.totalFeeUnpaid.toLocaleString()}
                  </td>
                  <td className="py-2.5 px-2 text-center border-r border-emerald-800">
                    {viewSummary.confirmedCount} Conf.
                  </td>
                  <td className="py-2.5 px-2 text-center font-mono text-emerald-300 border-r border-emerald-800">
                    {viewSummary.passCount}
                  </td>
                  <td className="py-2.5 px-2 text-center font-mono text-rose-300 border-r border-emerald-800">
                    {viewSummary.failCount}
                  </td>
                  <td className="py-2.5 px-2 text-center font-mono text-amber-300 border-r border-emerald-800">
                    {viewSummary.reappearCount}
                  </td>
                  <td colSpan={2} className="py-2.5 px-2.5 text-emerald-200">
                    Collection: {viewSummary.collectionPercent}% · Pass: {viewSummary.passRatePercent}%
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        )}
      </div>

      {/* Add / Edit Single Student Modal */}
      {editingModalRecord && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 flex items-center justify-center p-4"
          onClick={() => {
            setEditingModalRecord(null);
            setIsCreatingNew(false);
          }}
        >
          <form
            onSubmit={handleSaveModalRecord}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200"
          >
            <div className="bg-emerald-950 text-white px-5 py-4 flex items-center justify-between">
              <h3 className="text-base font-bold font-serif">
                {isCreatingNew
                  ? `Add New Student Row (#${editingModalRecord.srNo})`
                  : `Edit Student #${editingModalRecord.srNo} — ${editingModalRecord.studentName}`}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setEditingModalRecord(null);
                  setIsCreatingNew(false);
                }}
                className="p-1.5 rounded-lg hover:bg-emerald-800 text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Sr. No</label>
                <input
                  type="number"
                  min={1}
                  max={9999}
                  required
                  value={editingModalRecord.srNo}
                  onChange={(e) =>
                    setEditingModalRecord({
                      ...editingModalRecord,
                      srNo: Math.max(1, Number(e.target.value) || 1),
                    })
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Student&apos;s Name *</label>
                <input
                  type="text"
                  required
                  maxLength={120}
                  value={editingModalRecord.studentName}
                  onChange={(e) =>
                    setEditingModalRecord({ ...editingModalRecord, studentName: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Tracking ID</label>
                <input
                  type="text"
                  maxLength={60}
                  value={editingModalRecord.trackingId}
                  onChange={(e) =>
                    setEditingModalRecord({ ...editingModalRecord, trackingId: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Class</label>
                <select
                  value={editingModalRecord.programClass}
                  onChange={(e) =>
                    setEditingModalRecord({ ...editingModalRecord, programClass: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                >
                  <option value="">Select Class</option>
                  {CLASS_OPTIONS.map((cls) => (
                    <option key={cls} value={cls}>
                      {cls}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">CMS Username</label>
                <input
                  type="text"
                  maxLength={60}
                  value={editingModalRecord.username}
                  onChange={(e) =>
                    setEditingModalRecord({ ...editingModalRecord, username: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">CMS Password</label>
                <input
                  type="text"
                  maxLength={60}
                  value={editingModalRecord.password}
                  onChange={(e) =>
                    setEditingModalRecord({ ...editingModalRecord, password: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Challan No</label>
                <input
                  type="text"
                  maxLength={60}
                  value={editingModalRecord.challanNo}
                  onChange={(e) =>
                    setEditingModalRecord({ ...editingModalRecord, challanNo: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Course Code(s)</label>
                <input
                  type="text"
                  maxLength={120}
                  placeholder="e.g. 8601, 8602, 8603"
                  value={editingModalRecord.courseCode}
                  onChange={(e) =>
                    setEditingModalRecord({ ...editingModalRecord, courseCode: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Semester Term</label>
                <select
                  value={editingModalRecord.semesterTerm}
                  onChange={(e) =>
                    setEditingModalRecord({
                      ...editingModalRecord,
                      semesterTerm: e.target.value as StudentLedgerRecord['semesterTerm'],
                    })
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                >
                  {SEMESTER_TERMS.map((t) => (
                    <option key={t || 'none'} value={t}>
                      {t || 'Select Spring / Autumn'}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Semester Number</label>
                <select
                  value={editingModalRecord.semesterNumber}
                  onChange={(e) =>
                    setEditingModalRecord({
                      ...editingModalRecord,
                      semesterNumber: e.target.value as StudentLedgerRecord['semesterNumber'],
                    })
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                >
                  {SEMESTER_NUMBERS.map((n) => (
                    <option key={n || 'none'} value={n}>
                      {n || 'Select Semester'}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Fee Amount (PKR)</label>
                <input
                  type="number"
                  min={0}
                  max={10000000}
                  value={editingModalRecord.feeAmount}
                  onChange={(e) =>
                    setEditingModalRecord({
                      ...editingModalRecord,
                      feeAmount: Math.max(0, Number(e.target.value) || 0),
                    })
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  Fee Paid (PKR) — UnPaid Auto: Rs{' '}
                  {computeUnpaidFee(
                    editingModalRecord.feeAmount,
                    editingModalRecord.feePaid
                  ).toLocaleString()}
                </label>
                <input
                  type="number"
                  min={0}
                  max={10000000}
                  value={editingModalRecord.feePaid}
                  onChange={(e) =>
                    setEditingModalRecord({
                      ...editingModalRecord,
                      feePaid: Math.max(0, Number(e.target.value) || 0),
                    })
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Admission Status</label>
                <select
                  value={editingModalRecord.admissionStatus}
                  onChange={(e) =>
                    setEditingModalRecord({
                      ...editingModalRecord,
                      admissionStatus: e.target.value as StudentLedgerRecord['admissionStatus'],
                    })
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                >
                  {ADMISSION_STATUSES.map((st) => (
                    <option key={st || 'none'} value={st}>
                      {st || 'Select Status'}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Result Status</label>
                <select
                  value={editingModalRecord.resultStatus}
                  onChange={(e) =>
                    setEditingModalRecord({
                      ...editingModalRecord,
                      resultStatus: e.target.value as StudentLedgerRecord['resultStatus'],
                    })
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                >
                  <option value="">Not Declared</option>
                  <option value="Pass">Pass</option>
                  <option value="Fail">Fail</option>
                  <option value="Reappear">Reappear</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="font-bold text-slate-700 block mb-1">Remarks</label>
                <input
                  type="text"
                  maxLength={300}
                  value={editingModalRecord.remarks}
                  onChange={(e) =>
                    setEditingModalRecord({ ...editingModalRecord, remarks: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
            </div>

            <div className="px-5 py-4 bg-slate-50 border-t border-slate-200 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setEditingModalRecord(null);
                  setIsCreatingNew(false);
                }}
                className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 font-semibold text-xs hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm"
              >
                {isCreatingNew ? 'Save Student Row' : 'Save Updates'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

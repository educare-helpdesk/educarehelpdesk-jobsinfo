import { initializeApp } from 'firebase/app';
import {
  initializeAuth,
  getAuth,
  GoogleAuthProvider,
  indexedDBLocalPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
  inMemoryPersistence,
  browserPopupRedirectResolver,
  Auth,
} from 'firebase/auth';
import {
  initializeFirestore,
  getFirestore,
  memoryLocalCache,
  doc,
  getDocFromServer,
  Firestore,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

export const OWNER_EMAIL = 'knusrat28@gmail.com';

const app = initializeApp(firebaseConfig);

function createFirestoreInstance(): Firestore {
  try {
    const isBrowser = typeof window !== 'undefined';
    return initializeFirestore(
      app,
      isBrowser
        ? {
            experimentalAutoDetectLongPolling: true,
            experimentalLongPollingOptions: { timeoutSeconds: 25 },
            localCache: memoryLocalCache(),
          }
        : {
            localCache: memoryLocalCache(),
          },
      firebaseConfig.firestoreDatabaseId
    );
  } catch {
    return getFirestore(app, firebaseConfig.firestoreDatabaseId);
  }
}

function createAuthInstance(): Auth {
  if (typeof window === 'undefined') {
    return getAuth(app);
  }
  try {
    return initializeAuth(app, {
      persistence: [
        indexedDBLocalPersistence,
        browserLocalPersistence,
        browserSessionPersistence,
        inMemoryPersistence,
      ],
      popupRedirectResolver: browserPopupRedirectResolver,
    });
  } catch {
    return getAuth(app);
  }
}

export const db: Firestore = createFirestoreInstance();
export const auth: Auth = createAuthInstance();
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export function isRunningInIframe(): boolean {
  try {
    return typeof window !== 'undefined' && window.self !== window.top;
  } catch {
    return true;
  }
}

export function formatFirebaseAuthError(
  err: unknown,
  options?: { allowRedirectHint?: boolean; context?: 'portal' | 'google-forms' }
): string {
  const anyErr = err as { code?: string; message?: string } | null | undefined;
  const code = anyErr?.code || '';
  const rawMessage = anyErr?.message || '';
  const host = typeof window !== 'undefined' ? window.location.hostname : 'this domain';
  const redirectHint = options?.allowRedirectHint
    ? ' You can also click "Use Redirect Login" or "Open in Full Window".'
    : ' Click "Open in Full Window" to sign in outside the preview frame.';

  if (code === 'auth/popup-blocked') {
    return `Your browser blocked the Google Sign-In popup. Allow popups for this site and try again.${redirectHint}`;
  }
  if (code === 'auth/popup-closed-by-user') {
    return `The Google Sign-In window was closed before finishing login. If popups are blocked in this browser frame, try again in a full window.${redirectHint}`;
  }
  if (code === 'auth/cancelled-popup-request') {
    return 'Another Google Sign-In window is already open or was interrupted. Please close it and click Sign in again.';
  }
  if (code === 'auth/unauthorized-domain') {
    return `Google Sign-In is not authorized on "${host}". Open the app using its main link or add "${host}" in Firebase Console → Authentication → Settings → Authorized domains.`;
  }
  if (code === 'auth/operation-not-allowed') {
    return 'Google Sign-In is currently disabled for this project. Please enable the Google provider in Firebase Console → Authentication → Sign-in method.';
  }
  if (
    code === 'auth/web-storage-unsupported' ||
    code === 'auth/operation-not-supported-in-this-environment'
  ) {
    return 'Browser storage or cookies are restricted in this frame. Click "Open in Full Window" and sign in there.';
  }
  if (code === 'auth/network-request-failed') {
    return 'Network error while reaching Google Sign-In. Check your internet connection and verify your device date & time are accurate.';
  }
  if (code === 'auth/user-mismatch') {
    return `Please select your signed-in owner Google account (${OWNER_EMAIL}) so your portal session stays active.`;
  }
  if (code === 'auth/user-disabled') {
    return 'This Google account has been disabled in Firebase Authentication.';
  }
  if (code === 'auth/account-exists-with-different-credential') {
    return 'An account already exists with this email using a different sign-in method.';
  }
  if (code === 'auth/invalid-api-key' || code === 'auth/app-not-authorized') {
    return 'Firebase authentication configuration is invalid or restricted for this origin. Please verify project settings in Firebase Console.';
  }
  if (code === 'auth/internal-error') {
    return 'Google Sign-In encountered a temporary browser error. Try again, or open the app in a full browser window.';
  }
  if (
    options?.context === 'google-forms' &&
    /access_denied|403|not.*verified|consent/i.test(rawMessage)
  ) {
    return `Google Forms access was denied. Make sure ${OWNER_EMAIL} is added under Test Users on the Google Cloud OAuth Consent Screen and allow the requested Google Forms permissions.`;
  }
  return rawMessage || 'Google Sign-In failed. Please try again.';
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

let connectionCheckStarted = false;

async function testConnection() {
  if (typeof window === 'undefined') return;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return;

  const probe = () => getDocFromServer(doc(db, 'test', 'connection'));

  try {
    await probe();
  } catch (firstError) {
    const msg = (firstError instanceof Error ? firstError.message : String(firstError)).toLowerCase();
    if (msg.includes('the client is offline') || msg.includes('unavailable') || msg.includes('timeout')) {
      await new Promise((resolve) => setTimeout(resolve, 2500));
      if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
      try {
        await probe();
      } catch (retryError) {
        const retryMsg = (retryError instanceof Error ? retryError.message : String(retryError)).toLowerCase();
        if (retryMsg.includes('the client is offline') || retryMsg.includes('unavailable')) {
          console.warn(
            'Firestore backend is temporarily unreachable; the app will reconnect automatically when the network stabilizes.'
          );
        }
      }
    }
  }
}

if (typeof window !== 'undefined' && !connectionCheckStarted) {
  connectionCheckStarted = true;
  const runProbe = () => {
    setTimeout(() => {
      void testConnection();
    }, 300);
  };
  if (document.readyState === 'complete') {
    runProbe();
  } else {
    window.addEventListener('load', runProbe, { once: true });
  }
}

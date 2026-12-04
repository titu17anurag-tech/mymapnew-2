import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import {
  User,
  getRedirectResult,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  signOut,
} from 'firebase/auth';
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';

interface AuthContextValue {
  user: User | null;
  authReady: boolean;
  authLoading: boolean;
  authError: string | null;
  canTryRedirectFallback: boolean;
  isInIframe: boolean;
  clearAuthError: () => void;
  signInWithGoogle: () => Promise<User | null>;
  signInWithGoogleRedirect: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function checkIsInIframe(): boolean {
  try {
    return typeof window !== 'undefined' && window.self !== window.top;
  } catch {
    return true;
  }
}

function formatGoogleAuthError(err: unknown): {
  message: string;
  suggestRedirect: boolean;
  ignore?: boolean;
} {
  const code = (err as { code?: string })?.code || '';
  const rawMessage = err instanceof Error ? err.message : String(err || '');

  switch (code) {
    case 'auth/cancelled-popup-request':
      return {
        message: '',
        suggestRedirect: false,
        ignore: true,
      };
    case 'auth/popup-closed-by-user':
      return {
        message: 'Sign-in window was closed before completing login. Please try again.',
        suggestRedirect: true,
      };
    case 'auth/popup-blocked':
      return {
        message: 'Pop-up was blocked by your browser. Allow pop-ups or use Redirect Sign-In below.',
        suggestRedirect: true,
      };
    case 'auth/unauthorized-domain':
      return {
        message: `Domain "${typeof window !== 'undefined' ? window.location.hostname : ''}" is not authorized for Google Sign-In. Open from the authorized app URL or add this domain in Firebase Auth settings.`,
        suggestRedirect: false,
      };
    case 'auth/operation-not-allowed':
      return {
        message: 'Google Sign-In is not enabled in Firebase Authentication for this project.',
        suggestRedirect: false,
      };
    case 'auth/network-request-failed':
      return {
        message: 'Network error contacting Google Sign-In. Check your internet connection or disable ad-blockers and try again.',
        suggestRedirect: true,
      };
    case 'auth/internal-error':
    case 'auth/operation-not-supported-in-this-environment':
    case 'auth/web-storage-unsupported':
      return {
        message: 'Browser privacy or third-party cookie settings blocked the Google Sign-In popup. Try Redirect Sign-In or open in a new browser tab.',
        suggestRedirect: true,
      };
    default:
      return {
        message: code
          ? `Could not complete Google Sign-In (${code}). Try Redirect Sign-In or open in a new tab.`
          : `Could not complete Google Sign-In${rawMessage ? `: ${rawMessage}` : '. Please try again.'}`,
        suggestRedirect: true,
      };
  }
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [canTryRedirectFallback, setCanTryRedirectFallback] = useState(false);
  const signingInRef = useRef(false);
  const isInIframe = checkIsInIframe();

  useEffect(() => {
    let active = true;

    // Complete pending redirect sign-in if returning from signInWithRedirect fallback
    getRedirectResult(auth).catch((err: unknown) => {
      if (!active) return;
      const formatted = formatGoogleAuthError(err);
      if (!formatted.ignore && formatted.message) {
        console.error('Google redirect sign-in error:', err);
        setAuthError(formatted.message);
        setCanTryRedirectFallback(formatted.suggestRedirect);
      }
    });

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (!active) return;
      setUser(firebaseUser);
      setAuthReady(true);

      if (firebaseUser) {
        setAuthError(null);
        setCanTryRedirectFallback(false);
      }

      if (firebaseUser && firebaseUser.emailVerified && firebaseUser.email) {
        const userPath = `users/${firebaseUser.uid}`;
        try {
          const userRef = doc(db, 'users', firebaseUser.uid);
          const snap = await getDoc(userRef);
          if (!snap.exists()) {
            await setDoc(userRef, {
              uid: firebaseUser.uid,
              displayName: (firebaseUser.displayName || 'Customer').slice(0, 120),
              email: firebaseUser.email.slice(0, 254),
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          }
        } catch (err) {
          console.error('Failed to sync user profile:', err);
          if (err instanceof Error && err.message.includes('Missing or insufficient permissions')) {
            handleFirestoreError(err, OperationType.WRITE, userPath);
          }
        }
      }
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const signInWithGoogle = async (): Promise<User | null> => {
    if (signingInRef.current) return null;
    signingInRef.current = true;
    setAuthError(null);
    setCanTryRedirectFallback(false);
    setAuthLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      return result.user;
    } catch (err: unknown) {
      console.error('Google Sign-In failed:', err);
      const formatted = formatGoogleAuthError(err);
      if (!formatted.ignore) {
        setAuthError(formatted.message);
        setCanTryRedirectFallback(formatted.suggestRedirect);
      }
      return null;
    } finally {
      signingInRef.current = false;
      setAuthLoading(false);
    }
  };

  const signInWithGoogleRedirect = async (): Promise<void> => {
    setAuthError(null);
    setAuthLoading(true);
    try {
      await signInWithRedirect(auth, googleProvider);
    } catch (err: unknown) {
      console.error('Google Redirect Sign-In failed:', err);
      const formatted = formatGoogleAuthError(err);
      setAuthError(formatted.message || 'Could not start redirect Google Sign-In.');
      setAuthLoading(false);
    }
  };

  const logout = async (): Promise<void> => {
    setAuthError(null);
    setCanTryRedirectFallback(false);
    await signOut(auth);
  };

  const clearAuthError = () => {
    setAuthError(null);
    setCanTryRedirectFallback(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        authReady,
        authLoading,
        authError,
        canTryRedirectFallback,
        isInIframe,
        clearAuthError,
        signInWithGoogle,
        signInWithGoogleRedirect,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return ctx;
}

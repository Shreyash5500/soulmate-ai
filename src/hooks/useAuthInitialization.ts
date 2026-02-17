import { onAuthStateChanged } from 'firebase/auth';
import { useEffect, useState } from 'react';
import { getAuthInstance, initFirebase } from '../firebase/initFirebase';
import { useAuthStore } from '../store/authStore';

const AUTH_INIT_TIMEOUT = 5000; // 5 second timeout

export function useAuthInitialization() {
  const setUser = useAuthStore((s) => s.setUser);
  const [authInitialized, setAuthInitialized] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    let timeoutId: ReturnType<typeof setTimeout> | null = null;
    let unsubscribe: (() => void) | null = null;

    const initializeAuth = async () => {
      try {
        console.log('🔥 Starting Firebase initialization...');
        
        // Initialize Firebase
        await initFirebase();
        console.log('✅ Firebase initialized successfully');

        // Get the properly initialized auth instance
        const auth = getAuthInstance();
        
        // Timeout mechanism
        timeoutId = setTimeout(() => {
          if (!mounted) return;
          console.warn('⏱️ Auth initialization timeout (5s) - continuing without auth');
          if (!authInitialized && mounted) {
            setAuthInitialized(true);
          }
        }, AUTH_INIT_TIMEOUT);

        // Listen to auth state
        unsubscribe = onAuthStateChanged(auth, async (user) => {
          if (!mounted) return;

          if (timeoutId) {
            clearTimeout(timeoutId);
            timeoutId = null;
          }

          try {
            if (user) {
              const token = await user.getIdToken();
              console.log('✅ User authenticated:', user.uid);
              setUser({
                uid: user.uid,
                email: user.email || null,
                token,
              });
            } else {
              console.log('ℹ️ No user authenticated');
              setUser(null);
            }
          } catch (err) {
            console.error('❌ Auth state error:', err);
            setUser(null);
          } finally {
            if (mounted) {
              setAuthInitialized(true);
            }
          }
        }, (error) => {
          console.error('❌ Auth listener error:', error);
          if (mounted) {
            setAuthError(error.message);
            setAuthInitialized(true);
          }
        });
      } catch (error: any) {
        console.error('❌ Firebase init error:', error);
        if (mounted) {
          setAuthError(error.message || 'Failed to initialize Firebase');
          // Still allow app to continue
          setAuthInitialized(true);
        }
      }
    };

    // Delay initialization slightly to ensure React is ready
    const initDelay: ReturnType<typeof setTimeout> = setTimeout(() => {
      if (mounted) {
        initializeAuth();
      }
    }, 100);

    return () => {
      mounted = false;
      if (initDelay) clearTimeout(initDelay);
      if (timeoutId) clearTimeout(timeoutId);
      if (unsubscribe) unsubscribe();
    };
  }, [setUser]);

  // TEMPORARY FIX: Always return as initialized to unblock UI
  return { authInitialized: true, authError };
}

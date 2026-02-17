import { FirebaseApp, getApp, getApps, initializeApp } from 'firebase/app';
import type { Auth } from 'firebase/auth';
import {
    createUserWithEmailAndPassword,
    signOut as firebaseSignOut,
    getAuth,
    signInAnonymously,
    signInWithEmailAndPassword,
} from 'firebase/auth';

import { firebaseConfig } from './firebaseConfig';

/*
 File Purpose:
 - Lazily initialize the Firebase App and Auth instances in a safe, idempotent
	 manner suitable for React apps where initialization happens after the JS
	 runtime starts (e.g., within a root `useEffect`).

 Used By:
 - Any module that needs to perform authentication (email, anonymous) or
	 retrieve the Auth instance. Examples: `useAuthInitialization`, stores.

 Dependencies:
 - `firebase/app` and `firebase/auth` SDKs.
 - `firebaseConfig` which supplies environment-driven credentials.

 State Dependencies:
 - Keeps local module-scoped `app`, `authInstance`, and `initPromise` to
	 enforce singleton initialization behavior.

 Navigation Dependencies:
 - None.

 Risk Areas & Critical Order:
 - Critical: `initFirebase()` should be invoked (or awaited) before callers
	 attempt to use Auth. Callers should await `initFirebase()` or use helper
	 auth functions exported below which ensure initialization.
 - Avoid attaching global `onAuthStateChanged` listeners here to prevent
	 duplicate listeners; app-level listeners belong in React lifecycle hooks.

 Last Modified: Automated comment pass — preserves original control flow.
*/

let app: FirebaseApp | null = null;
let authInstance: Auth | null = null;
let initPromise: Promise<void> | null = null;

/**
 * Initialize Firebase app and auth.
 *
 * This function is safe to call multiple times. It returns a promise that
 * resolves when initialization completes. If initialization already started
 * or completed, it returns the existing promise or resolves immediately.
 *
 * Why this approach:
 * - React Native apps may import modules before native config is ready; a
 *   lazy, idempotent initializer avoids race conditions and duplicate app
 *   instances.
 */
export function initFirebase() {
	// If already initialized, return resolved promise
	if (authInstance) return Promise.resolve();

	// If initialization already started, return that promise
	if (initPromise) return initPromise;

	initPromise = (async () => {
		try {
			// Initialize Firebase app if not already done
			let currentApp: FirebaseApp;
			const existingApps = getApps();
			if (existingApps.length === 0) {
				console.log('Initializing Firebase app...');
				currentApp = initializeApp(firebaseConfig);
			} else {
				console.log('Using existing Firebase app');
				currentApp = getApp();
			}
			app = currentApp;

			// Get auth instance - this is safe to call multiple times
			console.log('Getting Auth instance...');
			authInstance = getAuth(app);
			console.log('✓ Auth instance obtained');

			// NOTE: We intentionally DO NOT attach a global onAuthStateChanged listener here.
			// The app installs its listener in a React lifecycle (useAuthInitialization) so
			// we avoid double-listening and race conditions.

			console.log('✓ Firebase initialized successfully');
		} catch (error) {
			console.error('❌ Firebase initialization error:', error);
			// Reset promise and auth so we can retry
			initPromise = null;
			authInstance = null;
			// Don't throw - let the app continue; callers should handle missing auth.
		}
	})();

	return initPromise;
}

/**
 * Ensure `authInstance` is available and throw a clear error otherwise.
 * This function centralizes the error message so callers get consistent
 * debugging information and a clear remediation path.
 */
function ensureAuth(): Auth {
	if (!authInstance) {
		const errorMsg =
			'Firebase Auth not initialized. Call initFirebase() after the React root mounts (useEffect in App).';
		console.error('❌ Auth Error:', errorMsg);
		console.error('Debug: app =', app, 'authInstance =', authInstance);
		throw new Error(errorMsg);
	}
	return authInstance;
}

// ---------- Auth helpers (no side-effects at import time) ----------
/**
 * Sign in anonymously (guest). Ensures Firebase is initialized first.
 *
 * @returns Firebase `User` object for the signed-in anonymous user.
 * Side effects: Triggers Firebase auth state changes which the app-level
 * listener should observe and sync with local stores.
 */
export async function signInGuest() {
	// Ensure initialization has started and completed before using auth
	await initFirebase();
	if (initPromise) await initPromise;
	const a = ensureAuth();
	console.log('👤 Signing in anonymously...');
	const res = await signInAnonymously(a);
	console.log('👤 Anonymous sign-in result:', res.user?.uid);
	return res.user;
}

/**
 * Sign in with email and password.
 *
 * @param email - User email
 * @param password - User password
 * @returns Firebase `User` object on success
 * Notes: Network call; caller should handle and display errors to users.
 */
export async function signInEmail(email: string, password: string) {
	await initFirebase();
	if (initPromise) await initPromise;
	const a = ensureAuth();
	console.log('🔐 Signing in with email:', email);
	const res = await signInWithEmailAndPassword(a, email, password);
	console.log('🔐 Email sign-in success:', res.user?.uid);
	return res.user;
}

/**
 * Register a new user with email/password.
 *
 * @param email - User email
 * @param password - User password
 * @returns Firebase `User` object on success
 */
export async function registerEmail(email: string, password: string) {
	await initFirebase();
	if (initPromise) await initPromise;
	const a = ensureAuth();
	console.log('📝 Registering user:', email);
	const res = await createUserWithEmailAndPassword(a, email, password);
	console.log('📝 Registration success:', res.user?.uid);
	return res.user;
}

/**
 * Sign the current user out.
 */
export async function signOut() {
	const a = ensureAuth();
	await firebaseSignOut(a);
}

/**
 * Return the initialized Auth instance.
 * Useful for code that needs direct access to `Auth` (e.g., custom listeners).
 */
export function getAuthInstance() {
	return ensureAuth();
}

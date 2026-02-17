import { create } from 'zustand';

/*
 File Purpose:
 - Provide a minimalist auth store (Zustand) holding the current user.
 - This store is intentionally small: authentication lifecycle and listeners
   are handled by Firebase integration; the store only mirrors authenticated
   user details for component consumption.

 Used By:
 - UI components that need the current user's `uid` or email for display and
   decision-making (e.g., profile, avatar sync).

 Dependencies:
 - `zustand` for the lightweight state container.

 State Dependencies:
 - None external. The app-level auth listener should call `setUser` when
   Firebase auth state changes.

 Navigation Dependencies:
 - None.

 Risk Areas:
 - This store intentionally does not store sensitive tokens long-term.
 - Keep updates minimal to avoid unnecessary re-renders across the app.

*/

type AuthUser = { uid: string; email?: string | null; token?: string } | null;

type AuthState = {
  // Current authenticated user, or `null` when signed out
  user: AuthUser;
  // Set the user object (typically called from auth listener)
  setUser: (u: AuthUser) => void;
  // Clear user (signed out)
  clear: () => void;
};

/**
 * `useAuthStore`
 *
 * A tiny store that exposes the current authenticated user. We prefer a
 * targeted store over global context to minimize re-renders and make the
 * store easy to reason about in code and tests.
 */
export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  // Simple setter; callers should pass a minimal user object to avoid storing
  // large payloads in reactive state.
  setUser: (u) => set({ user: u }),
  // Clear user on sign-out.
  clear: () => set({ user: null }),
}));

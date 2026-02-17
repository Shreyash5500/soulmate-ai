/*
 File Purpose:
 - Provide a single, environment-driven Firebase configuration object for
   initializing the Firebase SDK. This file intentionally contains no runtime
   side-effects (no initialization) so it is safe to import from anywhere.

 Used By:
 - `src/firebase/initFirebase.ts` which reads this config to call `initializeApp`.

 Dependencies:
 - Relies on Expo/Metro environment variables prefixed with `EXPO_PUBLIC_`.

 State Dependencies:
 - None. This is a pure configuration object.

 Navigation Dependencies:
 - None.

 Risk Areas:
 - Missing or incorrect environment variables will cause Firebase init to
   fail at runtime. Environment values should be provided through `app.json` /
   Expo config or CI environment settings. Keep secrets out of the repo.

 Last Modified: Automated comment pass — preserves original exported shape.
*/

// Expose a simple object with fallback to empty strings to avoid undefined values
// during local development. The init function enforces correctness at runtime.
export const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY || "",
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN || "",
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID || "",
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET || "",
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "",
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID || "",
};

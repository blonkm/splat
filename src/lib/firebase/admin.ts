
import admin from 'firebase-admin';

// This function initializes and returns the Firebase Admin app instance.
// It ensures that the app is initialized only once (singleton pattern).
export function getFirebaseAdminApp() {
  // If the app is already initialized, return it.
  if (admin.apps.length > 0) {
    return admin.app();
  }

  // Initialize without explicit credentials.
  // This is the standard practice for environments like Firebase App Hosting and Cloud Functions,
  // where credentials are automatically provided by the environment via the default service account.
  admin.initializeApp();

  // Return the initialized app.
  return admin.app();
}

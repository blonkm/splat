
import admin from 'firebase-admin';

// This function initializes and returns the Firebase Admin app instance.
// It ensures that the app is initialized only once (singleton pattern).
export function getFirebaseAdminApp() {
  // If the app is already initialized, return it.
  if (admin.apps.length > 0) {
    return admin.app();
  }

  // Initialize without explicit credentials. 
  // This is the standard for environments like Firebase App Hosting, 
  // where credentials are automatically provided via the environment.
  admin.initializeApp();
  console.log("Firebase Admin: Initialized using default environment credentials.");

  // Return the initialized app.
  return admin.app();
}

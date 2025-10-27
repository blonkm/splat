
import admin from 'firebase-admin';

// This function initializes and returns the Firebase Admin App instance.
// It relies on Google Cloud's Application Default Credentials (ADC)
// which are automatically available in App Hosting.
export function getFirebaseAdminApp() {
  // If the default app is already initialized, return it.
  if (admin.apps.length > 0 && admin.apps[0]) {
    return admin.apps[0];
  }

  // Initialize the SDK. The SDK will automatically find the credentials from the environment.
  try {
    admin.initializeApp();
    console.log('Firebase Admin SDK initialized successfully using Application Default Credentials.');
    return admin.app();
  } catch (error: any) {
    console.error('Firebase Admin SDK initialization error:', error);
    // In case of error, we throw a more specific message to aid debugging.
    throw new Error(`Firebase Admin SDK initialization failed: ${error.message}`);
  }
}

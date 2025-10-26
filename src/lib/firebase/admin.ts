
import admin from 'firebase-admin';
import fs from 'fs';
import path from 'path';

// This function initializes and returns the Firebase Admin app instance.
// It ensures that the app is initialized only once (singleton pattern).
export function getFirebaseAdminApp() {
  // If the app is already initialized, return it.
  if (admin.apps.length > 0) {
    return admin.app();
  }

  // Determine the path to the service account key file.
  // path.resolve() creates an absolute path from the project's root directory.
  const keyFilePath = path.resolve('./service-account-key.json');

  // Check if the service account key file exists at the determined path.
  if (fs.existsSync(keyFilePath)) {
    try {
      // The file exists, so we read it and initialize the admin app with the credential.
      const serviceAccount = JSON.parse(fs.readFileSync(keyFilePath, 'utf8'));
      
      // Initialize with the explicit credential from the file.
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
      });

      // Log the service account email for diagnostics.
      console.log(`Firebase Admin: Successfully initialized with service account from key file: ${serviceAccount.client_email}`);

    } catch (e: any) {
      // This block catches errors during file reading, parsing, or initialization.
      console.error("Firebase Admin: Error initializing with service-account-key.json.", e.message);
      // Fallback to default initialization if file-based init fails.
      admin.initializeApp();
      console.warn("Firebase Admin: Falling back to default initialization.");
    }
  } else {
    // The service account key file was not found.
    // Initialize without explicit credentials. This is the standard for environments
    // like Firebase App Hosting where credentials are automatically provided.
    admin.initializeApp();
    console.warn(`Firebase Admin: service-account-key.json not found at ${keyFilePath}. Using default environment credentials.`);
  }

  // Return the initialized app.
  return admin.app();
}

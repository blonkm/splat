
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

  // Determine the path to the service account key.
  const keyFilePath = path.resolve('./service-account-key.json');

  // Check if the service account key file exists.
  if (fs.existsSync(keyFilePath)) {
    // If the file exists, initialize the app with the service account credential.
    const serviceAccount = JSON.parse(fs.readFileSync(keyFilePath, 'utf8'));
    console.log(`Firebase Admin: Initializing with service account: ${serviceAccount.client_email}`);
    
    try {
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
      });
    } catch (error: any) {
      console.error('Firebase Admin: Error initializing with service account credentials:', error.message);
      // Fallback in case of cert error, though unlikely if file is valid.
      admin.initializeApp();
    }

  } else {
    // If the file does not exist, try to initialize without explicit credentials.
    // This is the standard practice for environments like Firebase App Hosting and Cloud Functions,
    // where credentials are automatically provided by the environment (Application Default Credentials).
    console.log('Firebase Admin: service-account-key.json not found. Attempting to initialize with default credentials...');
    admin.initializeApp();
  }

  // Return the initialized app.
  return admin.app();
}

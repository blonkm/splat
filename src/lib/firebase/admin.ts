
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
    console.log('Firebase Admin: Initializing with service-account-key.json...');
    const serviceAccount = JSON.parse(fs.readFileSync(keyFilePath, 'utf8'));
    
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });

  } else {
    // If the file does not exist, try to initialize without explicit credentials.
    // This is the standard practice for environments like Firebase App Hosting and Cloud Functions,
    // where credentials are automatically provided by the environment (Application Default Credentials).
    console.log('Firebase Admin: service-account-key.json not found. Initializing with default credentials...');
    admin.initializeApp();
  }

  // Return the initialized app.
  return admin.app();
}

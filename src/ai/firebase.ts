
import { initializeApp, getApps, App, cert } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

const getFirebaseAdminApp = (): App => {
    const apps = getApps();
    if (apps.length > 0) {
        return apps[0]!;
    }
    
    // In a real deployed environment (like Cloud Run), service account credentials
    // would be automatically discovered. For local development, you need to
    // point to a service account JSON file.
    if (process.env.GOOGLE_APPLICATION_CREDENTIALS) {
       return initializeApp({
         credential: cert(process.env.GOOGLE_APPLICATION_CREDENTIALS)
       });
    }

    // Fallback for environments where ADC is set up without the explicit env var
    return initializeApp();
};


export const adminApp = getFirebaseAdminApp();
export const adminAuth = getAuth(adminApp);

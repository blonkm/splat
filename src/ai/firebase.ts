
'use server';

require('dotenv').config({ path: './.env' });
import { initializeApp, getApps, App, cert } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import * as fs from 'fs';
import * as path from 'path';

const getFirebaseAdminApp = (): App => {
    const apps = getApps();
    if (apps.length > 0) {
        return apps[0]!;
    }
    
    // Pad naar de service account key in de root van het project
    const serviceAccountPath = path.resolve('./service-account-key.json');

    // Controleer of het service account bestand bestaat voor lokale ontwikkeling
    if (fs.existsSync(serviceAccountPath)) {
       try {
        console.log("Service account key gevonden, initialiseren met credentials...");
        return initializeApp({
          credential: cert(serviceAccountPath)
        });
       } catch (e) {
         console.error('Kon de Firebase Admin SDK niet initialiseren met de service-account-key.json.', e);
         // Fallback naar standaard ADC als de key ongeldig is
       }
    }

    // Fallback voor productieomgevingen (zoals App Hosting) waar Application Default Credentials (ADC) worden gebruikt.
    console.log("Geen service account key gevonden. Initialiseren met Application Default Credentials (ADC)...");
    return initializeApp();
};


export const adminApp = getFirebaseAdminApp();
export const adminAuth = getAuth(adminApp);

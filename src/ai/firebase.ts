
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
    console.log(`Zoeken naar service account key op: ${serviceAccountPath}`);


    // Controleer of het service account bestand bestaat voor lokale ontwikkeling
    if (fs.existsSync(serviceAccountPath)) {
       try {
        console.log("Service account key gevonden, initialiseren met credentials...");
        return initializeApp({
          credential: cert(serviceAccountPath)
        });
       } catch (e) {
         console.error('Kon de Firebase Admin SDK niet initialiseren met de service-account-key.json. Zorg ervoor dat het bestand geldig is.', e);
         // Als het bestand er wel is, maar ongeldig, willen we niet doorgaan naar ADC.
         // Gooi een duidelijke fout.
         throw new Error('De service-account-key.json is gevonden maar kon niet worden verwerkt. Controleer of het JSON-formaat correct is.');
       }
    }

    // Fallback voor productieomgevingen (zoals App Hosting) waar Application Default Credentials (ADC) worden gebruikt.
    console.log("Geen service-account-key.json gevonden. Probeert te initialiseren met Application Default Credentials (ADC)...");
    try {
        return initializeApp();
    } catch (e) {
        console.error('Initialisatie met zowel service-account-key.json als ADC is mislukt. Zorg ervoor dat een van beide correct is geconfigureerd.', e);
        throw new Error('Kan geen verbinding maken met Firebase Admin. Controleer de server-side configuratie.');
    }
};


export const adminApp = getFirebaseAdminApp();
export const adminAuth = getAuth(adminApp);


'use server';

import { initializeApp, getApps, App, cert } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import * as fs from 'fs';
import * as path from 'path';

const getFirebaseAdminApp = (): App => {
    const apps = getApps();
    if (apps.length > 0) {
        return apps[0]!;
    }
    
    // Het pad wordt opgebouwd vanaf de huidige werkdirectory van de server.
    // Dit is de hoofdmap van uw project.
    const serviceAccountPath = path.resolve(process.cwd(), 'service-account-key.json');
    console.log(`[Firebase Admin] Zoeken naar service account key op het absolute pad: ${serviceAccountPath}`);

    // Controleer of het service account bestand bestaat op de verwachte locatie.
    if (fs.existsSync(serviceAccountPath)) {
       try {
        console.log("[Firebase Admin] Service account key gevonden, initialiseren met deze credentials...");
        return initializeApp({
          credential: cert(serviceAccountPath)
        });
       } catch (e) {
         console.error('[Firebase Admin] De service-account-key.json is gevonden, maar kon niet worden verwerkt. Zorg ervoor dat de inhoud van het JSON-bestand geldig is.', e);
         // Gooi een duidelijke fout om te voorkomen dat de app doorgaat met een foute configuratie.
         throw new Error('De service-account-key.json is ongeldig. Controleer het bestand in de Google Cloud Console.');
       }
    }

    // Fallback voor productieomgevingen (zoals App Hosting) waar Application Default Credentials (ADC) worden gebruikt.
    console.log("[Firebase Admin] Geen service-account-key.json gevonden op de verwachte locatie. Probeert te initialiseren met Application Default Credentials (ADC)...");
    try {
        // In een live omgeving (zoals App Hosting) zal dit automatisch werken.
        // In een lokale omgeving zonder service account, zal dit mislukken voor admin-taken.
        return initializeApp();
    } catch (e) {
        console.error('[Firebase Admin] Initialisatie met zowel service-account-key.json als ADC is mislukt. Zorg ervoor dat een van beide correct is geconfigureerd.', e);
        throw new Error('Kan geen verbinding maken met Firebase Admin. Controleer de server-side configuratie en de locatie van service-account-key.json.');
    }
};


export const adminApp = getFirebaseAdminApp();
export const adminAuth = getAuth(adminApp);


require('dotenv').config({ path: './.env' });
import { initializeApp, getApps, App, cert } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

const getFirebaseAdminApp = (): App => {
    const apps = getApps();
    if (apps.length > 0) {
        return apps[0]!;
    }
    
    // In een echte productieomgeving (zoals Cloud Run) worden service account credentials
    // automatisch gevonden. Voor lokale ontwikkeling moet u verwijzen naar een
    // service account JSON-bestand via een omgevingsvariabele.
    if (process.env.GOOGLE_APPLICATION_CREDENTIALS) {
       try {
        // Probeer eerst te initialiseren met de expliciete credential.
        // Dit is de meest betrouwbare methode voor lokale ontwikkeling.
        return initializeApp({
          credential: cert(process.env.GOOGLE_APPLICATION_CREDENTIALS)
        });
       } catch (e) {
         console.error('Kon de Firebase Admin SDK niet initialiseren met GOOGLE_APPLICATION_CREDENTIALS.', e);
         // Als dit mislukt, val dan door naar de standaard initialisatie.
         // Dit kan werken in omgevingen waar Application Default Credentials (ADC)
         // op een andere manier zijn geconfigureerd (bijv. via `gcloud auth application-default login`).
       }
    }

    // Fallback voor omgevingen waar ADC is ingesteld zonder de expliciete env-variabele,
    // of als de GOOGLE_APPLICATION_CREDENTIALS variabele is ingesteld maar ongeldig is.
    // Dit zal de fout veroorzaken die u ziet als er geen credentials worden gevonden.
    return initializeApp();
};


export const adminApp = getFirebaseAdminApp();
export const adminAuth = getAuth(adminApp);

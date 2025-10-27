
import { NextResponse } from 'next/server';

// Dit is de interne URL op Google Cloud voor het opvragen van metadata.
const METADATA_URL = "http://metadata.google.internal/computeMetadata/v1/instance/service-accounts/default/email";
const METADATA_HEADERS = { "Metadata-Flavor": "Google" };

/**
 * API route om de actieve service account e-mail op te halen.
 * Dit werkt alleen wanneer de applicatie op Google Cloud (zoals Firebase App Hosting) draait.
 */
export async function GET() {
  try {
    // Probeer het standaard service account e-mailadres op te halen van de metadata server.
    const response = await fetch(METADATA_URL, {
      headers: METADATA_HEADERS,
      cache: 'no-store', // Zorg ervoor dat we altijd een verse waarde krijgen
    });

    if (response.ok) {
      const email = await response.text();
      return NextResponse.json({ email: email.trim() });
    }
    
    // Als de metadata server een fout teruggeeft, geef dit door.
    const errorText = await response.text();
    return NextResponse.json({ error: `Metadata server error (status ${response.status}): ${errorText}` }, { status: response.status });

  } catch (error: any) {
    // Dit gebeurt meestal als de metadata server niet bereikbaar is (bv. bij lokaal draaien).
    // Of als er een netwerkprobleem is.
    if (error.cause && typeof error.cause === 'object' && 'code' in error.cause) {
      if (error.cause.code === 'ENOTFOUND' || error.cause.code === 'EAI_AGAIN') {
        return NextResponse.json({ 
          error: "Metadata server niet gevonden. Dit is normaal bij lokaal ontwikkelen.",
          detail: "De server draait waarschijnlijk niet op Google Cloud."
        }, { status: 500 });
      }
    }
    
    return NextResponse.json({ error: 'Een onbekende fout is opgetreden bij het ophalen van het service account.', detail: error.message }, { status: 500 });
  }
}

// Belangrijk voor serverless functies om dynamische rendering af te dwingen.
export const dynamic = 'force-dynamic';

    
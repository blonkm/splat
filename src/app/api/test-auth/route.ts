
import { NextResponse } from 'next/server';

// This is a special endpoint for diagnostic purposes.
// It tries to perform an admin action (getting a user by UID)
// to verify if the server's service account has the correct IAM permissions.

export async function GET(request: Request) {
  
  return NextResponse.json(
      { 
          success: false,
          error: "Admin SDK is momenteel uitgeschakeld vanwege een initialisatiefout. Deze test kan niet worden uitgevoerd.",
          isPermissionError: true
      },
      { status: 500 }
  );
  
}

// Enforce dynamic rendering
export const dynamic = 'force-dynamic';

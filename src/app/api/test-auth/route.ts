
import { NextResponse } from 'next/server';
import admin from 'firebase-admin';
import { getAuth, UserRecord } from 'firebase-admin/auth';

// --- BEGIN INLINE IMPLEMENTATION ---
// We define this function directly inside this file to bypass any potential
// caching issues with the external `admin.ts` module.

/**
 * Initializes and returns the Firebase Admin App instance using default credentials.
 * This is the robust method for environments like App Hosting.
 */
function getFirebaseAdminAppInline() {
  // If the default app is already initialized, return it.
  if (admin.apps.length > 0 && admin.apps[0]) {
    return admin.apps[0];
  }

  // Initialize the SDK. The SDK will automatically find credentials from the environment.
  admin.initializeApp();
  console.log('Firebase Admin SDK initialized successfully via inline function.');
  return admin.app();
}
// --- END INLINE IMPLEMENTATION ---


// This is a special endpoint for diagnostic purposes.
// It tries to perform an admin action (getting a user by UID)
// to verify if the server's service account has the correct IAM permissions.

export async function GET(request: Request) {
  const userUid = request.headers.get('x-user-uid');
  if (!userUid) {
    return NextResponse.json(
      { 
        success: false, 
        error: "User UID not provided in 'x-user-uid' header. Cannot perform test.",
        isPermissionError: false
      }, 
      { status: 400 }
    );
  }

  try {
    // Step 1: Attempt to initialize the Admin SDK
    let adminApp;
    try {
      adminApp = getFirebaseAdminAppInline();
    } catch (initError: any) {
      // Catch specific initialization errors
      console.error("CRITICAL: Firebase Admin SDK initialization failed inside the test API route.", initError);
      return NextResponse.json(
        {
          success: false,
          error: `CRITICAL: Firebase Admin SDK initialization failed: ${initError.message}`,
          isPermissionError: false,
          detail: initError,
        },
        { status: 500 }
      );
    }

    // Step 2: Attempt to perform the admin action
    const auth = getAuth(adminApp);
    const userRecord: UserRecord = await auth.getUser(userUid);

    // If we get here, everything worked.
    return NextResponse.json({
      success: true,
      message: `Successfully fetched user data for UID ${userUid}. Admin permissions are working correctly.`,
      email: userRecord.email,
    });

  } catch (error: any) {
    // Catch errors from the auth.getUser() call
    const isPermissionError = error.code === 'auth/insufficient-permission' || (error.errorInfo && error.errorInfo.code === 'auth/insufficient-permission');
    
    console.error(`Admin SDK action failed:`, error);
    
    return NextResponse.json(
      { 
        success: false, 
        error: `Admin SDK error: ${error.message}`,
        isPermissionError: isPermissionError,
        detail: error
      },
      { status: 500 }
    );
  }
}

// Enforce dynamic rendering
export const dynamic = 'force-dynamic';

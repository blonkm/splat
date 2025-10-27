
import { NextResponse } from 'next/server';
import { getFirebaseAdminApp } from '@/lib/firebase/admin';
import { getAuth as getAdminAuth } from 'firebase-admin/auth';
import { headers } from 'next/headers';

// This is a special endpoint for diagnostic purposes.
// It tries to perform an admin action (getting a user by UID)
// to verify if the server's service account has the correct IAM permissions.

export async function GET(request: Request) {
  // We need a UID to test. We'll try to get it from a header,
  // but this endpoint is primarily for checking permissions, not for a specific user.
  const headersList = headers();
  const userUid = headersList.get('x-user-uid');

  if (!userUid) {
    return NextResponse.json({ 
        success: false, 
        error: "Client did not provide a user UID in the 'x-user-uid' header." 
    }, { status: 400 });
  }

  try {
    const adminApp = getFirebaseAdminApp();
    const adminAuth = getAdminAuth(adminApp);

    // The test: try to get a user record. This requires 'firebaseauth.users.get' permission,
    // which is part of the 'Firebase Authentication Admin' role.
    const userRecord = await adminAuth.getUser(userUid);

    // If we get here, it means the permission is granted.
    return NextResponse.json({
      success: true,
      message: `Successfully fetched admin user record for UID: ${userRecord.uid}. Permissions seem correct.`,
      email: userRecord.email,
    });

  } catch (error: any) {
    console.error(`API Test-Auth Error for UID ${userUid}:`, error);
    
    // Provide a detailed error message back to the client for diagnosis.
    const errorMessage = error.code === 'auth/user-not-found' 
      ? `The user with UID '${userUid}' was not found in Firebase Auth, but the lookup attempt itself was permitted.`
      : `Admin SDK error: ${error.message} (Code: ${error.code})`;

    const isPermissionError = error.message?.includes('insufficient permission');

    return NextResponse.json(
        { 
            success: false,
            error: errorMessage,
            isPermissionError: isPermissionError
        },
        { status: 500 }
    );
  }
}

// Enforce dynamic rendering
export const dynamic = 'force-dynamic';


import { NextResponse } from 'next/server';
import { getFirebaseAdminApp } from '@/lib/firebase/admin';
import { getAuth, UserRecord } from 'firebase-admin/auth';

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
    const adminApp = getFirebaseAdminApp();
    const auth = getAuth(adminApp);

    // Attempt to get a user record. This requires admin permissions.
    const userRecord: UserRecord = await auth.getUser(userUid);

    return NextResponse.json({
      success: true,
      message: `Successfully fetched user data for UID ${userUid}.`,
      email: userRecord.email,
    });
  } catch (error: any) {
    const isPermissionError = error.code === 'auth/insufficient-permission' || (error.errorInfo && error.errorInfo.code === 'auth/insufficient-permission');
    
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

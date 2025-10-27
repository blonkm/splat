
import { NextResponse } from 'next/server';
import admin from 'firebase-admin';
import { getAuth } from 'firebase-admin/auth';

// --- BEGIN INLINE IMPLEMENTATION ---
function getFirebaseAdminAppInline() {
  if (admin.apps.length > 0 && admin.apps[0]) {
    return admin.apps[0];
  }
  admin.initializeApp();
  return admin.app();
}
// --- END INLINE IMPLEMENTATION ---

export async function POST(
    request: Request,
    { params }: { params: { uid: string } }
) {
  const { uid } = params;
  const { role } = await request.json();

  if (!uid || !role) {
    return NextResponse.json({ error: 'UID and role are required.' }, { status: 400 });
  }

  try {
    const adminApp = getFirebaseAdminAppInline();
    const auth = getAuth(adminApp);

    // Set the custom claim for the user
    await auth.setCustomUserClaims(uid, { role });
    
    // Retrieve the user to confirm the claim is set
    const userRecord = await auth.getUser(uid);

    return NextResponse.json({
      message: `Successfully set role for user ${uid}.`,
      customClaims: userRecord.customClaims,
    });
  } catch (error: any) {
    console.error(`API Error - Failed to set role for user ${uid}:`, error);

    let errorMessage = `Server-side error setting user role: ${error.message}`;
    if (error.code === 'auth/insufficient-permission') {
        errorMessage = 'The server has insufficient permissions to set user roles. Please ensure the service account has the "Firebase Authentication Admin" role.';
    } else if (error.message.includes('initialization failed')) {
        errorMessage = `Firebase Admin SDK initialization failed: ${error.message}`;
    }
    
    return NextResponse.json(
        { error: errorMessage, detail: error.message },
        { status: 500 }
    );
  }
}

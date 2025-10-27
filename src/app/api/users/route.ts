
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

export async function GET() {
  try {
    const adminApp = getFirebaseAdminAppInline();
    const auth = getAuth(adminApp);

    const listUsersResult = await auth.listUsers();
    const users = listUsersResult.users.map(user => ({
      ...user.toJSON(),
      // Ensure customClaims is part of the output, even if undefined
      customClaims: user.customClaims
    }));

    return NextResponse.json(users);
  } catch (error: any) {
    console.error('API Error - Failed to list users:', error);
    
    let errorMessage = 'Server-side error fetching users.';
    if (error.code === 'auth/insufficient-permission') {
        errorMessage = 'The server has insufficient permissions to list users. Please ensure the service account has the "Firebase Authentication Admin" role.';
    } else if (error.message.includes('initialization failed')) {
        errorMessage = `Firebase Admin SDK initialization failed: ${error.message}`;
    }

    return NextResponse.json(
      { error: errorMessage, detail: error.message }, 
      { status: 500 }
    );
  }
}

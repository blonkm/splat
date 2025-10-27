
import { NextResponse } from 'next/server';
import { getFirebaseAdminApp } from '@/lib/firebase/admin';
import { getAuth } from 'firebase-admin/auth';

export async function GET() {
  try {
    const adminApp = getFirebaseAdminApp();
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

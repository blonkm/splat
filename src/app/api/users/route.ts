
import { NextResponse } from 'next/server';
import { getFirebaseAdminApp } from '@/lib/firebase/admin';
import { getAuth } from 'firebase-admin/auth';

export async function GET() {
  try {
    const adminApp = getFirebaseAdminApp();
    const auth = getAuth(adminApp);

    const listUsersResult = await auth.listUsers();
    const users = listUsersResult.users;

    return NextResponse.json(users);
  } catch (error: any) {
    console.error('API Error - Failed to list users:', error);
    return NextResponse.json(
      { error: 'Server-side error fetching users: ' + error.message }, 
      { status: 500 }
    );
  }
}

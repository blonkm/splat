
import { NextResponse } from 'next/server';
import { getFirebaseAdminApp } from '@/lib/firebase/admin';
import { getAuth } from 'firebase-admin/auth';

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
    const adminApp = getFirebaseAdminApp();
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
    return NextResponse.json(
        { error: 'Server-side error setting user role: ' + error.message },
        { status: 500 }
    );
  }
}

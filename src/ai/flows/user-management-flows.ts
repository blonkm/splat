
'use server';

import { adminAuth } from '../firebase';

/**
 * @fileOverview User management server actions for Firebase Authentication.
 *
 * - listUsers: A server action to list all users.
 * - setUserRole: A server action to set a custom role for a user.
 */

interface ListUsersResult {
    users: {
        uid: string;
        email?: string | null;
        displayName?: string | null;
        photoURL?: string | null;
        disabled: boolean;
        customClaims?: { [key: string]: any } | null;
    }[];
}

interface SetUserRoleInput {
    uid: string;
    role: 'docent' | 'examenfunctionaris';
}

interface SetUserRoleResult {
    status: string;
    message?: string;
}


/**
 * Lists all users from Firebase Authentication.
 * This is a privileged operation and should only be exposed to authorized users.
 */
export async function listUsers(): Promise<ListUsersResult> {
    try {
        const userRecords = await adminAuth.listUsers();
        const users = userRecords.users.map(user => ({
            uid: user.uid,
            email: user.email,
            displayName: user.displayName,
            photoURL: user.photoURL,
            disabled: user.disabled,
            customClaims: user.customClaims,
        }));
        return { users };
    } catch (error: any) {
        console.error('Error listing users:', error);
        throw new Error('Failed to list users from Firebase Authentication.');
    }
}

/**
 * Sets a custom role for a user in Firebase Authentication.
 * This is a privileged operation.
 */
export async function setUserRole({ uid, role }: SetUserRoleInput): Promise<SetUserRoleResult> {
    try {
        // Retrieve existing claims to avoid overwriting them
        const user = await adminAuth.getUser(uid);
        const existingClaims = user.customClaims || {};

        await adminAuth.setCustomUserClaims(uid, { ...existingClaims, role });
        
        return { status: 'success', message: `Role '${role}' set for user ${uid}` };
    } catch (error: any) {
        console.error(`Error setting role for user ${uid}:`, error);
        throw new Error(`Failed to set role for user. Reason: ${error.message}`);
    }
}

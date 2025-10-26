'use server';

import { adminAuth } from '../firebase';
import { z } from 'zod';

/**
 * @fileOverview User management server actions for Firebase Authentication.
 *
 * - listUsers: A server action to list all users.
 * - setUserRole: A server action to set a custom role for a user.
 */

// Schema for listUsers output
export const ListUsersOutputSchema = z.object({
    users: z.array(z.object({
        uid: z.string(),
        email: z.string().optional().nullable(),
        displayName: z.string().optional().nullable(),
        photoURL: z.string().optional().nullable(),
        disabled: z.boolean(),
        customClaims: z.record(z.any()).optional().nullable(),
    })),
});
export type ListUsersResult = z.infer<typeof ListUsersOutputSchema>;

// Schema for setUserRole input
export const SetUserRoleInputSchema = z.object({
    uid: z.string().describe('The UID of the user to modify.'),
    role: z.enum(['docent', 'examenfunctionaris']).describe('The role to assign to the user.'),
});
export type SetUserRoleInput = z.infer<typeof SetUserRoleInputSchema>;

export const SetUserRoleOutputSchema = z.object({
    status: z.string(),
    message: z.string().optional(),
});
export type SetUserRoleResult = z.infer<typeof SetUserRoleOutputSchema>;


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

// This file is intentionally left blank to disable the Firebase Admin SDK.
// The previous implementation caused a persistent initialization error.

// We will re-implement this with a more robust strategy.
export function getFirebaseAdminApp() {
  throw new Error("Firebase Admin SDK is currently disabled due to a persistent initialization issue. This functionality needs to be re-implemented.");
}

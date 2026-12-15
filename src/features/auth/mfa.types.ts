export type MfaPurpose = "ENROLLMENT" | "SIGN_IN";
export interface MfaChallenge { purpose: MfaPurpose; mfaRequired: true; portal: "platform"; expiresAt: string }
export interface MfaEnrollment { uri: string; enrollmentExpiresAt: string }
export interface MfaResult { recoveryCodes?: string[] }

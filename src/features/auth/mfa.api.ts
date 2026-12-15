import { apiRequest } from "@/lib/api/api-client";
import type { LoginInput } from "./auth.types";
import type { MfaChallenge, MfaEnrollment, MfaResult } from "./mfa.types";
const post = <T,>(path: string, body: unknown) => apiRequest<T>(`/auth/mfa/${path}`, { method: "POST", body, refreshOnUnauthorized: false });
export const mfaLogin = (input: LoginInput) => post<MfaChallenge | MfaResult>("platform/login", input);
export const mfaEnroll = () => post<MfaEnrollment>("enroll", {});
export const mfaConfirm = (input: { code: string; rememberDevice: boolean }) => post<MfaResult>("enroll/confirm", input);
export const mfaVerify = (input: { code: string; method: "TOTP" | "RECOVERY"; rememberDevice: boolean }) => post<MfaResult>("verify", input);

export interface Replacement { approval: string; uri: string; expiresAt: string }
export const requestRecoveryEmail = () => post<{ expiresAt: string }>("recovery/email/request", {});
export const verifyRecoveryEmail = (code: string) => post<Replacement>("recovery/email/verify", { code });
export const beginSelfRecovery = (code: string, method: "TOTP" | "RECOVERY") => post<Replacement>("recovery/self", { code, method });
export const confirmRecovery = (approval: string, code: string) => post<{ recoveryCodes: string[]; signInRequired: true }>("recovery/confirm", { approval, code });

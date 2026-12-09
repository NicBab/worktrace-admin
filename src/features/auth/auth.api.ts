"use client";
import { apiRequest, apiRequestVoid } from "@/lib/api/api-client";
import type { LoginInput, PlatformSession, PlatformAdminRole } from "./auth.types";
type Grant = { id: string; role: PlatformAdminRole; user: PlatformSession["user"] };
export async function getPlatformSession(signal?: AbortSignal): Promise<PlatformSession> {
  const grant = await apiRequest<Grant>("/platform-admin/auth/me", { ...(signal ? { signal } : {}) });
  return { user: grant.user, platformAdmin: { id: grant.id, role: grant.role } };
}
export async function loginPlatformAdmin(input: LoginInput): Promise<PlatformSession> {
  await apiRequest<Grant>("/platform-admin/auth/login", { method: "POST", body: { email: input.email.trim().toLowerCase(), password: input.password }, refreshOnUnauthorized: false });
  return getPlatformSession();
}
export async function logoutPlatformAdmin(): Promise<void> {
  // Refresh an expired access token before the authenticated logout mutation.
  await getPlatformSession();
  await apiRequestVoid("/platform-admin/auth/logout", { method: "POST", body: {}, refreshOnUnauthorized: false });
}

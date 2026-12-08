"use client";
import { useState } from "react";
import { apiRequest } from "@/lib/api/api-client";
import { getApiErrorMessage } from "@/lib/api/api-error";
import { usePlatformSession } from "@/features/auth/PlatformSessionProvider";
import type { PlatformUserDetail } from "../user.types";

type Action = "REVOKE_SESSIONS" | "SUSPEND" | "REACTIVATE";
export function UserAccountControls({ user, onChanged }: { user: PlatformUserDetail; onChanged: () => void }) {
  const { session } = usePlatformSession();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  if (session?.platformAdmin.role !== "SUPER_ADMIN" || session.user.id === user.id) return null;
  async function execute(action: Action, label: string) {
    if (busy || !window.confirm(`${label} for ${user.email}? All existing sessions will be revoked. Billing and memberships will not change.`)) return;
    setBusy(true); setError("");
    try {
      await apiRequest(`/platform/users/${encodeURIComponent(user.id)}/account-action`, { method: "POST", body: { action, confirmed: true } });
      onChanged();
    } catch (err) { setError(getApiErrorMessage(err, "Account action failed.")); }
    finally { setBusy(false); }
  }
  const button = "rounded-lg border border-zinc-300 px-4 py-2 text-sm font-semibold disabled:opacity-50";
  return <section className="space-y-3 rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
    <h2 className="font-semibold text-zinc-900">Account controls</h2>
    <p className="text-sm text-zinc-500">Manage account access without changing memberships or subscriptions. Platform administrator accounts are protected.</p>
    <div className="flex flex-wrap gap-2">
      <button type="button" className={button} disabled={busy} onClick={() => void execute("REVOKE_SESSIONS", "Revoke all sessions")}>Revoke all sessions</button>
      <button type="button" className={button} disabled={busy} onClick={() => void execute(user.isActive ? "SUSPEND" : "REACTIVATE", user.isActive ? "Suspend account" : "Reactivate account")}>{user.isActive ? "Suspend account" : "Reactivate account"}</button>
    </div>
    {busy && <p role="status" className="text-sm">Applying account action…</p>}
    {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
  </section>;
}

import Link from "next/link";
import { AdminShell } from "@/components/layout/AdminShell";
export default function Page(){return <AdminShell activeSection="security" title="Settings" description="Manage your account."><div className="space-y-4 p-4"><h1 className="text-2xl font-semibold">Settings</h1><p className="text-sm">Manage your account settings.</p><Link className="block rounded-lg border p-4" href="/account/security">Account security — password, authenticator and devices</Link></div></AdminShell>;}

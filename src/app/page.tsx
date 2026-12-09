import {
  AdminShell,
} from "@/components/layout/AdminShell";

import Link from "next/link";

//************************************************************** */

export default function AdminOverviewPage() {
  return (
    <AdminShell
      activeSection="overview"
      title="Platform Overview"
      description="Organization growth, user accounts, and platform metrics."
    >
      <section className="rounded-xl border border-zinc-200 bg-white p-6"><h2 className="font-semibold">Platform administration</h2><p className="mt-2 text-sm text-zinc-600">Live directories are available. Dashboard analytics and billing are not connected yet.</p><div className="mt-4 flex flex-wrap gap-4 text-sm text-blue-700"><Link href="/organizations">Organizations</Link><Link href="/users">Users</Link><Link href="/audit">Audit logs</Link></div></section>
    </AdminShell>
  );
}

//************************************************************** */
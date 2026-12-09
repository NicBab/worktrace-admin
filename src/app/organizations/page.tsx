import {
  AdminShell,
} from "@/components/layout/AdminShell";

import { LiveDirectory } from "@/features/live/LiveDirectory";

//************************************************************** */

export default function AdminOrganizationsPage() {
  return (
    <AdminShell
      activeSection="organizations"
      title="Organizations"
      description="Review organizations, membership counts, and account status across Worktrace."
    >
      <LiveDirectory kind="organizations" />
    </AdminShell>
  );
}

//************************************************************** */
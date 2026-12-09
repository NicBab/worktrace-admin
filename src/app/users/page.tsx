import {
  AdminShell,
} from "@/components/layout/AdminShell";

import { LiveDirectory } from "@/features/live/LiveDirectory";

//************************************************************** */

export default function AdminUsersPage() {
  return (
    <AdminShell
      activeSection="users"
      title="Users"
      description="Review user accounts, email verification, and organization memberships across Worktrace."
    >
      <LiveDirectory kind="users" />
    </AdminShell>
  );
}

//************************************************************** */
import {
  AdminShell,
} from "@/components/layout/AdminShell";

import { LiveDirectory } from "@/features/live/LiveDirectory";

//************************************************************** */

export default function AdminAuditPage() {
  return (
    <AdminShell
      activeSection="audit"
      title="Audit Logs"
      description="Review recorded activity across organizations and unassigned audit events."
    >
      <LiveDirectory kind="audit-logs" />
    </AdminShell>
  );
}

//************************************************************** */
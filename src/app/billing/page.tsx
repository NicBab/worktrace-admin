import { AdminShell } from "@/components/layout/AdminShell";
import { AdminBilling } from "@/features/billing/components/AdminBilling";

export default function AdminBillingPage() {
  return <AdminShell activeSection="billing" title="Billing" description="Platform subscriptions, recurring revenue, and payment activity.">
    <AdminBilling />
  </AdminShell>;
}

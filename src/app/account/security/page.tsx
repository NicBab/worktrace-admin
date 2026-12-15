import { AdminShell } from "@/components/layout/AdminShell";
import { SecurityPanel } from "@/features/account-security/SecurityPanel";
export default function Page(){return <AdminShell activeSection="security" title="Account Security" description="Manage your sign-in methods."><SecurityPanel /></AdminShell>;}

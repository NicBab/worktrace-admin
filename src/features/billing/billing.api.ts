import { apiRequest } from "@/lib/api/api-client";
import type { PlatformDateRangeInput } from "@/features/dashboard/dashboard.types";
import type { PlatformBillingOverview } from "./billing.types";

export function getPlatformBilling(range: PlatformDateRangeInput, signal: AbortSignal) {
  const query = new URLSearchParams({ from: range.from, before: range.before });
  return apiRequest<PlatformBillingOverview>(`/platform/billing/overview?${query}`, { signal });
}

import { ApiError } from "./api-error";

// Development-only fixture adapter. No network or persistent writes.
export function previewData(path: string, method: string): unknown {
  const url = new URL(path, "http://preview.invalid");
  const route = url.pathname;
  const now = new Date().toISOString();
  const range = { from: url.searchParams.get("from") ?? now.slice(0,10), before: url.searchParams.get("before") ?? now.slice(0,10), timezone: "UTC" };
  if (method.toUpperCase() !== "GET") throw new ApiError(400, { success: false, message: "Writes are disabled in local preview." });
  if (route === "/platform/me") return { user: { id: "preview", email: "preview@example.invalid", firstName: "Preview", lastName: "Administrator", emailVerifiedAt: null }, platformAdmin: { id: "preview", role: "ADMIN" } };
  if (route === "/platform/overview") return { generatedAt: now, range, organizations: { total: 0, active: 0, archived: 0, newInRange: 0 }, users: { total: 0, enabled: 0, verified: 0, newInRange: 0 }, memberships: { active: 0 }, billing: { status: "NOT_CONFIGURED", provider: null, activeSubscriptions: null, trialingSubscriptions: null, pastDueSubscriptions: null, monthlyRecurringRevenue: null, collectedPayments: null, failedPayments: null, currency: null, message: "Preview only; billing not connected." } };
  if (route === "/platform/growth") return { generatedAt: now, range, interval: "DAY", basis: "RETAINED_REGISTRATIONS", description: "No live data in preview", points: [] };
  if (route === "/platform/billing/overview") throw new ApiError(503, { success: false, message: "Stripe is not connected in preview." });
  if (["/platform/organizations", "/platform/users", "/platform/audit"].includes(route)) return { items: [], pagination: { page: Number(url.searchParams.get("page") ?? 1), pageSize: Number(url.searchParams.get("pageSize") ?? 25), totalItems: 0, totalPages: 1, hasNextPage: false, hasPreviousPage: false } };
  throw new ApiError(404, { success: false, message: "No preview record exists." });
}

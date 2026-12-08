"use client";

import { useState } from "react";
import { createDashboardRange, DashboardDateRange } from "@/features/dashboard/components/DashboardDateRange";
import { BillingOverview } from "./BillingOverview";

export function AdminBilling() {
  const [range, setRange] = useState(() => createDashboardRange());
  const [version, setVersion] = useState(0);
  return <div className="space-y-6">
    <DashboardDateRange key={`${range.from}:${range.before}`} range={range} isFetching={false} onChange={setRange} onRefresh={() => setVersion(v => v + 1)} />
    <BillingOverview key={version} range={range} />
  </div>;
}

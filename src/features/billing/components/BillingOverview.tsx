"use client";

import { useEffect, useState } from "react";
import { Loader2, RefreshCw } from "lucide-react";
import { usePlatformSession } from "@/features/auth/PlatformSessionProvider";
import { ApiError, getApiErrorMessage } from "@/lib/api/api-error";
import type { PlatformDateRangeInput } from "@/features/dashboard/dashboard.types";
import { getPlatformBilling } from "../billing.api";
import type { PlatformBillingOverview } from "../billing.types";

function money(amount: number, currency: string) {
  const formatter = new Intl.NumberFormat(undefined, { style: "currency", currency: currency.toUpperCase() });
  // Stripe uses two decimal units for ISK and UGX despite their display conventions.
  const digits = ["isk", "ugx"].includes(currency.toLowerCase()) ? 2 : formatter.resolvedOptions().maximumFractionDigits ?? 2;
  return formatter.format(amount / 10 ** digits);
}

function Metric({ label, value }: { label: string; value: string | number }) {
  return <section className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
    <h3 className="text-sm font-medium text-zinc-500">{label}</h3>
    <p className="mt-3 break-words text-2xl font-bold tabular-nums text-zinc-900">{typeof value === "number" ? value.toLocaleString() : value}</p>
  </section>;
}

export function BillingOverview({ range, compact = false }: { range: PlatformDateRangeInput; compact?: boolean }) {
  const { reloadSession } = usePlatformSession();
  const [version, setVersion] = useState(0);
  const [result, setResult] = useState<{ key: string; data?: PlatformBillingOverview; error?: string } | null>(null);
  const { from, before } = range;
  const key = `${from}:${before}:${version}`;
  const current = result?.key === key ? result : null;
  useEffect(() => {
    const controller = new AbortController();
    getPlatformBilling({ from, before }, controller.signal).then(data => {
      if (!controller.signal.aborted) setResult({ key, data });
    }, (error: unknown) => {
      if (controller.signal.aborted) return;
      setResult({ key, error: getApiErrorMessage(error, "Unable to load Stripe billing metrics.") });
      if (error instanceof ApiError && [401, 403].includes(error.status)) void reloadSession();
    });
    return () => controller.abort();
  }, [from, before, key, reloadSession]);
  const data = current?.data;
  return <section className="space-y-4">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div><h2 className="text-lg font-semibold text-zinc-900">Stripe billing</h2>
        {data && <p className="text-xs text-zinc-500">Environment: {data.mode} · Snapshot {new Date(data.asOf).toLocaleString()}</p>}
      </div>
      <button type="button" disabled={!current} onClick={() => setVersion(v => v + 1)} className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-700 disabled:opacity-50"><RefreshCw className="h-4 w-4" /> Refresh billing</button>
    </div>
    {!current ? <p role="status" className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-white p-6 text-sm text-zinc-500"><Loader2 className="h-4 w-4 animate-spin" /> Loading Stripe metrics…</p> : current.error ? <p role="alert" className="rounded-xl border border-red-200 bg-white p-5 text-sm text-red-700">{current.error}</p> : data && <>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <Metric label="Active subscriptions" value={data.counts.active} />
        <Metric label="Trialing subscriptions" value={data.counts.trialing} />
        <Metric label="Past-due subscriptions" value={data.counts.pastDue} />
        {!compact && <><Metric label="Canceled (mapped)" value={data.counts.canceled} /><Metric label="Unpaid subscriptions" value={data.counts.unpaid} /><Metric label="Other subscription statuses" value={data.counts.other} /><Metric label="Exempt mapped subscriptions" value={data.counts.exempt} /><Metric label="Open invoices" value={data.counts.outstandingInvoices} /><Metric label="Attempted open invoices" value={data.counts.attemptedOpenInvoices} /></>}
      </div>
      {data.currencies.length === 0 && <p className="rounded-xl border border-zinc-200 bg-white p-5 text-sm text-zinc-500">No monetary activity or active recurring prices returned for mapped customers.</p>}
      {data.currencies.map(c => <div key={c.currency} className="space-y-3">
        <h3 className="text-sm font-semibold text-zinc-700">{c.currency.toUpperCase()}</h3>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <Metric label="Current MRR" value={money(c.monthlyRecurringRevenue, c.currency)} />
          <Metric label="Current ARR" value={money(c.annualRecurringRevenue, c.currency)} />
          <Metric label="Gross collected (period)" value={money(c.grossCollected, c.currency)} />
          <Metric label="Refunds (period)" value={money(c.refunds, c.currency)} />
          <Metric label="Net collected (period)" value={money(c.netCollected, c.currency)} />
          <Metric label="Current outstanding invoices" value={money(c.outstandingInvoiceAmount, c.currency)} />
        </div>
      </div>)}
      <p className="text-xs leading-5 text-zinc-500">Collections and refunds follow the selected UTC date range. Recurring revenue and open invoices are current snapshots, not historical values. MRR uses active contracted prices before discounts; net collections exclude refunds but not processing fees. Counts cover mapped subscriptions only.</p>
    </>}
  </section>;
}

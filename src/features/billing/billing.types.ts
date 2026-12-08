import type { PlatformDateRangeInput } from "@/features/dashboard/dashboard.types";

export type PlatformBillingCurrency = {
  currency: string;
  grossCollected: number;
  refunds: number;
  netCollected: number;
  monthlyRecurringRevenue: number;
  annualRecurringRevenue: number;
  outstandingInvoiceAmount: number;
};

export type PlatformBillingOverview = {
  mode: string;
  period: PlatformDateRangeInput;
  asOf: string;
  counts: {
    active: number; trialing: number; pastDue: number; canceled: number;
    unpaid: number; other: number; exempt: number;
    outstandingInvoices: number; attemptedOpenInvoices: number;
  };
  currencies: PlatformBillingCurrency[];
};

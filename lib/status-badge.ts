import type { InvoiceState } from "./types";

type StatusTone = "neutral" | "info" | "success" | "warning" | "danger";

export type StatusBadgeConfig = {
  label: string;
  tone: StatusTone;
  accessibleName: string;
};

const invoiceLabels: Record<InvoiceState, string> = {
  pending: "Pending",
  paid: "Paid",
  expired: "Expired",
  settled: "Settled",
  failed: "Failed",
};

const statusLabels: Record<string, string> = {
  ...invoiceLabels,
  submitted: "Submitted",
  processing: "Processing",
  reconciled: "Reconciled",
  released: "Released",
  disputed: "Disputed",
  cancelled: "Cancelled",
  rejected: "Rejected",
  verified: "Verified",
  unverified: "Unverified",
  active: "Active",
  inactive: "Inactive",
};

const statusTones: Record<string, StatusTone> = {
  pending: "warning",
  processing: "info",
  submitted: "info",
  paid: "success",
  settled: "success",
  reconciled: "success",
  released: "success",
  verified: "success",
  active: "success",
  expired: "danger",
  failed: "danger",
  rejected: "danger",
  disputed: "danger",
  cancelled: "neutral",
  unverified: "warning",
  inactive: "neutral",
};

function normalizeStatus(value: string) {
  return value.trim().toLowerCase().replace(/[\s_]+/g, "-");
}

function humanizeStatus(value: string) {
  return value
    .trim()
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export function getStatusBadgeConfig(state: InvoiceState | string): StatusBadgeConfig {
  const normalized = normalizeStatus(state);
  const fallbackLabel = humanizeStatus(state) || "Unknown";
  const label = statusLabels[normalized] ?? fallbackLabel;
  const tone = statusTones[normalized] ?? "neutral";

  return {
    label,
    tone,
    accessibleName: `${label} status`,
  };
}

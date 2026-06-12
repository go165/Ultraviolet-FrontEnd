import type { InvoiceState } from "../lib/types";
import { getStatusBadgeConfig } from "../lib/status-badge";

export function StatusBadge({ state }: { state: InvoiceState | string }) {
  const badge = getStatusBadgeConfig(state);

  return (
    <span className={`status status-${badge.tone}`} aria-label={badge.accessibleName} title={badge.label}>
      {badge.label}
    </span>
  );
}

import { formatAtomicParts } from "../lib/money";

type AmountDisplayProps = {
  atomicValue: string;
  assetCode?: string;
  assetIssuer?: string | null;
  showIssuer?: boolean;
};

export function AmountDisplay({ atomicValue, assetCode = "USDC", assetIssuer, showIssuer = false }: AmountDisplayProps) {
  const amount = formatAtomicParts(atomicValue, assetCode, assetIssuer);

  return (
    <span className="amount-display" aria-label={`${amount.canonical} ${amount.assetLabel}`}>
      <span className="amount-display-primary">
        <span className="amount-display-value">{amount.display}</span>
        <span className="amount-display-asset">{amount.assetLabel}</span>
      </span>
      <span className="amount-display-canonical">Exact: {amount.canonical}</span>
      {showIssuer && amount.issuerLabel ? <span className="amount-display-issuer">{amount.issuerLabel}</span> : null}
    </span>
  );
}

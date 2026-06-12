import { PayWithFreighter } from "../../../components/PayWithFreighter";
import { StatusBadge } from "../../../components/StatusBadge";
import { Timeline } from "../../../components/Timeline";
import { apiGet } from "../../../lib/api";
import { formatAtomic } from "../../../lib/money";
import type { TimelineItemInput } from "../../../lib/timeline";
import type { Invoice } from "../../../lib/types";

export const dynamic = "force-dynamic";

export default async function PayPage({ params }: { params: Promise<{ publicId: string }> }) {
  const { publicId } = await params;
  const invoice = await apiGet<Invoice>(`/v1/public/invoices/${encodeURIComponent(publicId)}`);
  const timelineItems: TimelineItemInput[] = [
    {
      id: "created",
      title: "Invoice created",
      status: "complete",
      timestamp: invoice.created_at,
      description: "The backend issued this checkout request.",
      metadata: [{ label: "Invoice", value: invoice.invoice_number }],
    },
    {
      id: "checkout",
      title: "Checkout available",
      status: invoice.state === "pending" ? "current" : "complete",
      timestamp: null,
      description: "Customer can sign and submit the Stellar payment from this page.",
      metadata: [{ label: "Network", value: invoice.network_passphrase }],
    },
    {
      id: "payment",
      title: "Payment confirmed",
      status: invoice.paid_at ? "complete" : invoice.state === "failed" || invoice.state === "expired" ? "failed" : "pending",
      timestamp: invoice.paid_at,
      description: "Backend reconciliation confirms the payment before the UI treats it as paid.",
    },
    {
      id: "settlement",
      title: "Merchant settlement",
      status: invoice.settled_at ? "complete" : invoice.state === "failed" ? "failed" : "pending",
      timestamp: invoice.settled_at,
      description: "Merchant settlement is displayed only after backend state changes.",
    },
  ];

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">{invoice.description}</h1>
          <p className="muted">Invoice {invoice.invoice_number}</p>
        </div>
        <StatusBadge state={invoice.state} />
      </div>

      <div className="split">
        <section className="panel">
          <dl className="kv">
            <div>
              <dt>Amount</dt>
              <dd>{formatAtomic(invoice.gross_amount_atomic)} USDC</dd>
            </div>
            <div>
              <dt>Memo</dt>
              <dd className="mono">{invoice.payment_memo}</dd>
            </div>
            <div>
              <dt>Treasury</dt>
              <dd className="mono">{invoice.treasury_account}</dd>
            </div>
            <div>
              <dt>Network</dt>
              <dd>{invoice.network_passphrase}</dd>
            </div>
            <div>
              <dt>Expires</dt>
              <dd>{new Date(invoice.expires_at).toLocaleString()}</dd>
            </div>
          </dl>
        </section>

        <PayWithFreighter publicId={invoice.public_id} networkPassphrase={invoice.network_passphrase} />
      </div>

      <section className="panel">
        <h2 className="section-title">Payment timeline</h2>
        <Timeline items={timelineItems} label="Payment timeline" />
      </section>
    </section>
  );
}

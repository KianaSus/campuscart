import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  CheckCircle2,
  Copy,
  Check,
  AlertCircle,
  ArrowRight,
} from "lucide-react";
import { useStore } from "../context/StoreContext";
import { formatIDR, formatOrderDate } from "../utils/format";
import { PageContainer } from "../components/layout/PageContainer";
import { EmptyState } from "../components/ui/EmptyState";
import { OrderStatusBadge } from "../components/ui/Badge";

export function OrderSuccessPage() {
  const { orderId } = useParams<{ orderId: string }>();
  const { getOrderById } = useStore();
  const [copied, setCopied] = useState(false);

  const order = orderId ? getOrderById(orderId) : null;

  if (!order) {
    return (
      <PageContainer className="py-12 sm:py-16">
        <div className="mx-auto max-w-xl">
          <EmptyState
            icon={<AlertCircle className="h-6 w-6" aria-hidden="true" />}
            title="Order not found"
            description="We couldn't find that demo order in this browser. Check your order history to view saved demo orders."
            action={
              <Link
                to="/orders"
                className="inline-flex min-h-[44px] items-center justify-center rounded-control bg-primary px-6 py-2.5 text-sm font-medium text-white hover:bg-primary-hover"
              >
                View my orders
              </Link>
            }
          />
        </div>
      </PageContainer>
    );
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(order.reference);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <PageContainer className="py-12 sm:py-16">
      <div className="mx-auto max-w-xl rounded-card border border-border bg-surface p-6 shadow-card sm:p-8">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-soft text-success">
            <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
          </div>
          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
            ORDER CONFIRMED
          </p>
          <h1 className="mt-2 text-[26px] font-bold tracking-tight text-ink sm:text-[30px]">
            Your demo order is placed!
          </h1>
          <p className="mt-2 text-sm text-muted">
            This is a simulated classroom demo order. No real payment was
            collected.
          </p>

          {/* Copyable Reference */}
          <div className="mt-6 flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-2.5">
            <span className="text-xs text-muted">Order ref:</span>
            <code className="font-mono text-sm font-semibold text-ink">
              {order.reference}
            </code>
            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copy order reference"
              className="ml-1 inline-flex items-center gap-1 rounded-lg border border-border bg-surface px-2 py-1 text-xs font-medium text-ink transition-colors hover:bg-primary-soft hover:text-primary"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Copy
                </>
              )}
            </button>
          </div>
        </div>

        {/* Summary Details */}
        <div className="mt-8 space-y-4 border-t border-border pt-6 text-sm">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <p className="text-xs text-muted">Status</p>
              <div className="mt-1">
                <OrderStatusBadge status={order.status} />
              </div>
            </div>
            <div>
              <p className="text-xs text-muted">Placed on</p>
              <p className="mt-1 font-medium text-ink">
                {formatOrderDate(order.createdAt)}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted">Fulfillment</p>
              <p className="mt-1 font-medium text-ink">{order.fulfillment}</p>
              <p className="text-xs text-muted">{order.deliveryDetails}</p>
            </div>
            <div>
              <p className="text-xs text-muted">Payment</p>
              <p className="mt-1 font-medium text-ink">{order.paymentMethod}</p>
              <p className="text-xs text-muted">Simulation only</p>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-background/60 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              Items ({order.items.reduce((s, i) => s + i.quantity, 0)})
            </p>
            <ul className="mt-2.5 space-y-2">
              {order.items.map((item) => (
                <li
                  key={item.productId}
                  className="flex items-center justify-between gap-2 text-sm"
                >
                  <span className="truncate text-ink">
                    {item.name}{" "}
                    <span className="text-muted">× {item.quantity}</span>
                  </span>
                  <span className="shrink-0 font-medium text-ink tabular-price">
                    {formatIDR(item.unitPrice * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex items-center justify-between border-t border-border pt-3 text-base font-bold text-ink">
              <span>Total</span>
              <span className="tabular-price">{formatIDR(order.total)}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            to="/orders"
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-control bg-primary px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
          >
            View my orders
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to="/shop"
            className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-control border border-border bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-background"
          >
            Continue shopping
          </Link>
        </div>
      </div>
    </PageContainer>
  );
}

import { Link } from "react-router-dom";
import { ClipboardList, MapPin, Truck } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useStore } from "../context/StoreContext";
import { formatIDR, formatOrderDate } from "../utils/format";
import { PageContainer } from "../components/layout/PageContainer";
import { EmptyState } from "../components/ui/EmptyState";
import { OrderStatusBadge } from "../components/ui/Badge";

export function OrdersPage() {
  const { user } = useAuth();
  const { getUserOrders } = useStore();

  const orders = user ? getUserOrders(user.id) : [];

  return (
    <PageContainer className="py-10 sm:py-12">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h1 className="text-[28px] font-bold tracking-tight text-ink sm:text-[34px]">
            My orders
          </h1>
          <p className="mt-1 text-sm text-muted">
            Track your simulated CampusCart orders and pickup status.
          </p>
        </div>
        {orders.length > 0 && (
          <p className="text-sm text-muted">
            {orders.length} {orders.length === 1 ? "order" : "orders"}
          </p>
        )}
      </div>

      <div className="mt-8">
        {orders.length === 0 ? (
          <div className="mx-auto max-w-xl">
            <EmptyState
              icon={<ClipboardList className="h-6 w-6" aria-hidden="true" />}
              title="No orders yet"
              description="Once you place a demo order at checkout, your order reference and status updates will appear here."
              action={
                <Link
                  to="/shop"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-control bg-primary px-6 py-2.5 text-sm font-medium text-white hover:bg-primary-hover"
                >
                  Browse products
                </Link>
              }
            />
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => {
              const totalItems = order.items.reduce(
                (sum, item) => sum + item.quantity,
                0
              );
              return (
                <article
                  key={order.id}
                  className="rounded-card border border-border bg-surface p-5 shadow-card sm:p-6"
                >
                  <div className="flex flex-col gap-3 border-b border-border/80 pb-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <code className="rounded-md bg-background px-2 py-0.5 font-mono text-sm font-semibold text-ink">
                          {order.reference}
                        </code>
                        <OrderStatusBadge status={order.status} />
                      </div>
                      <p className="mt-1.5 text-xs text-muted">
                        Placed on {formatOrderDate(order.createdAt)} ·{" "}
                        {totalItems} {totalItems === 1 ? "item" : "items"}
                      </p>
                    </div>

                    <div className="sm:text-right">
                      <p className="text-xs text-muted">Order total</p>
                      <p className="text-lg font-bold text-ink tabular-price">
                        {formatIDR(order.total)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 grid gap-4 md:grid-cols-12">
                    <div className="md:col-span-7">
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                        Items
                      </p>
                      <ul className="mt-2 space-y-1.5 text-sm">
                        {order.items.map((item) => (
                          <li
                            key={item.productId}
                            className="flex items-center justify-between gap-2"
                          >
                            <span className="truncate text-ink">
                              {item.name}{" "}
                              <span className="text-muted">
                                × {item.quantity}
                              </span>
                            </span>
                            <span className="shrink-0 font-medium text-ink tabular-price">
                              {formatIDR(item.unitPrice * item.quantity)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl bg-background/70 p-3.5 text-xs md:col-span-5">
                      <p className="flex items-center gap-1.5 font-semibold text-ink">
                        {order.fulfillment === "Campus Pickup" ? (
                          <MapPin
                            className="h-3.5 w-3.5 text-primary"
                            aria-hidden="true"
                          />
                        ) : (
                          <Truck
                            className="h-3.5 w-3.5 text-primary"
                            aria-hidden="true"
                          />
                        )}
                        {order.fulfillment}
                      </p>
                      <p className="mt-1 text-muted">{order.deliveryDetails}</p>
                      <p className="mt-2 border-t border-border/80 pt-2 text-muted">
                        Payment: {order.paymentMethod} (Simulation only)
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </PageContainer>
  );
}

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  ClipboardList,
  Package,
  Store,
  ShoppingBag,
  LogOut,
  RotateCcw,
  ShieldAlert,
} from "lucide-react";
import type { OrderStatus } from "../types";
import { useAuth } from "../context/AuthContext";
import { useStore } from "../context/StoreContext";
import { useToast } from "../context/ToastContext";
import { formatIDR, formatOrderDate } from "../utils/format";
import { Badge, OrderStatusBadge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { ConfirmModal } from "../components/ui/ConfirmModal";
import { EmptyState } from "../components/ui/EmptyState";

type AdminTab = "overview" | "orders" | "products";

const ORDER_STATUSES: OrderStatus[] = [
  "Processing",
  "Ready for Pickup",
  "Completed",
];

export function AdminDashboardPage() {
  const { user, isAdmin, logout } = useAuth();
  const {
    products,
    orders,
    updateOrderStatus,
    toggleProductAvailability,
    resetDemoData,
  } = useStore();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  if (!isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background p-4">
        <div className="w-full max-w-md rounded-card border border-border bg-surface p-8 text-center shadow-card">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FEF6E7] text-warning">
            <ShieldAlert className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="mt-4 text-xl font-bold text-ink">
            Admin demo access required
          </h1>
          <p className="mt-2 text-sm text-muted">
            Sign in with the admin demo account (
            <code className="font-mono text-xs text-ink">
              admin@campuscart.demo
            </code>{" "}
            / <code className="font-mono text-xs text-ink">admin123</code>) to
            view the store overview and manage demo orders.
          </p>
          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
            <Button
              onClick={() => {
                logout();
                navigate("/login", { state: { from: "/admin" } });
              }}
            >
              Sign in as Admin
            </Button>
            <Link
              to="/"
              className="inline-flex min-h-[44px] items-center justify-center rounded-control border border-border bg-surface px-4 text-sm font-medium text-ink hover:bg-background"
            >
              Back to store
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const totalSales = orders.reduce((sum, order) => sum + order.total, 0);
  const availableCount = products.filter((p) => p.available).length;

  const handleStatusChange = (
    orderId: string,
    reference: string,
    nextStatus: OrderStatus
  ) => {
    updateOrderStatus(orderId, nextStatus);
    showToast(`Order ${reference} updated to ${nextStatus}.`, "success");
  };

  const handleToggleProduct = (
    productId: string,
    productName: string,
    nextAvailable: boolean
  ) => {
    toggleProductAvailability(productId, nextAvailable);
    showToast(
      `${productName} marked as ${nextAvailable ? "Available" : "Unavailable"}.`,
      "info"
    );
  };

  const handleConfirmReset = () => {
    resetDemoData();
    setConfirmResetOpen(false);
    showToast("Demo data has been reset to initial seed state.", "info");
    navigate("/");
  };

  const handleLogout = () => {
    logout();
    showToast("Signed out of admin demo.", "info");
    navigate("/");
  };

  const navItems: Array<{
    id: AdminTab;
    label: string;
    icon: typeof LayoutDashboard;
  }> = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "orders", label: "Orders", icon: ClipboardList },
    { id: "products", label: "Products", icon: Package },
  ];

  const renderOrdersTable = () => {
    if (orders.length === 0) {
      return (
        <EmptyState
          icon={<ClipboardList className="h-6 w-6" aria-hidden="true" />}
          title="No demo orders yet"
          description="Place a simulated order using the student demo account and it will appear here immediately."
          action={
            <Link
              to="/shop"
              className="inline-flex min-h-[44px] items-center justify-center rounded-control bg-primary px-5 text-sm font-medium text-white hover:bg-primary-hover"
            >
              View Store
            </Link>
          }
        />
      );
    }

    return (
      <div className="overflow-hidden rounded-card border border-border bg-surface shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-background/80 text-xs font-semibold uppercase tracking-wider text-muted">
                <th className="px-5 py-3.5">Order ref</th>
                <th className="px-5 py-3.5">Customer</th>
                <th className="px-5 py-3.5">Date</th>
                <th className="px-5 py-3.5">Total</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5">Update status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/80">
              {orders.map((order) => (
                <tr
                  key={order.id}
                  className="transition-colors hover:bg-background/40"
                >
                  <td className="px-5 py-4">
                    <code className="font-mono text-xs font-semibold text-ink">
                      {order.reference}
                    </code>
                    <p className="mt-0.5 text-xs text-muted">
                      {order.items.reduce((s, i) => s + i.quantity, 0)} items ·{" "}
                      {order.fulfillment}
                    </p>
                  </td>
                  <td className="px-5 py-4">
                    <p className="font-medium text-ink">{order.customerName}</p>
                    <p className="text-xs text-muted">{order.phone}</p>
                  </td>
                  <td className="px-5 py-4 text-xs text-muted">
                    {formatOrderDate(order.createdAt)}
                  </td>
                  <td className="px-5 py-4 font-semibold text-ink tabular-price">
                    {formatIDR(order.total)}
                  </td>
                  <td className="px-5 py-4">
                    <OrderStatusBadge status={order.status} />
                  </td>
                  <td className="px-5 py-4">
                    <label htmlFor={`status-${order.id}`} className="sr-only">
                      Status for order {order.reference}
                    </label>
                    <select
                      id={`status-${order.id}`}
                      value={order.status}
                      onChange={(e) =>
                        handleStatusChange(
                          order.id,
                          order.reference,
                          e.target.value as OrderStatus
                        )
                      }
                      className="h-9 rounded-[10px] border border-border bg-surface px-2.5 text-xs font-medium text-ink focus:border-primary focus:outline-none"
                    >
                      {ORDER_STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const renderProductsPanel = () => (
    <div className="overflow-hidden rounded-card border border-border bg-surface shadow-card">
      <div className="divide-y divide-border/80">
        {products.map((product) => (
          <div
            key={product.id}
            className="flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-center gap-3.5">
              <img
                src={product.image}
                alt={product.name}
                className="h-12 w-14 shrink-0 rounded-lg border border-border bg-background object-cover"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-ink">
                  {product.name}
                </p>
                <p className="text-xs text-muted tabular-price">
                  {product.category} · {formatIDR(product.price)} · Stock:{" "}
                  {product.stock}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 sm:justify-end">
              <Badge tone={product.available ? "success" : "danger"}>
                {product.available ? "Available" : "Unavailable"}
              </Badge>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() =>
                  handleToggleProduct(
                    product.id,
                    product.name,
                    !product.available
                  )
                }
              >
                {product.available ? "Mark unavailable" : "Mark available"}
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background lg:flex">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-border bg-surface lg:flex">
        <div className="flex h-[72px] items-center gap-2.5 border-b border-border px-6">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white">
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-bold text-ink">CampusCart</p>
            <p className="text-[11px] font-medium text-primary">Admin demo</p>
          </div>
        </div>

        <nav aria-label="Admin navigation" className="flex-1 space-y-1 p-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-primary-soft text-primary"
                    : "text-muted hover:bg-background hover:text-ink"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {item.label}
              </button>
            );
          })}

          <div className="my-3 border-t border-border" />

          <Link
            to="/"
            className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-background hover:text-ink"
          >
            <Store className="h-4 w-4" aria-hidden="true" />
            View Store
          </Link>
        </nav>

        <div className="border-t border-border p-4">
          <p className="truncate text-xs font-medium text-ink">{user?.name}</p>
          <p className="truncate text-xs text-muted">{user?.email}</p>
          <button
            type="button"
            onClick={handleLogout}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-control border border-border px-3 py-2 text-xs font-medium text-ink transition-colors hover:bg-background"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            Sign out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top bar (mobile + desktop header) */}
        <header className="sticky top-0 z-30 border-b border-border bg-surface">
          <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-3 px-4 sm:px-6 lg:h-[72px] lg:px-8">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white lg:hidden">
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              </span>
              <h1 className="text-lg font-bold tracking-tight text-ink sm:text-xl">
                Store overview
              </h1>
              <Badge tone="primary">Admin demo</Badge>
            </div>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => setConfirmResetOpen(true)}
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Reset demo data</span>
                <span className="sm:hidden">Reset</span>
              </Button>
              <Link
                to="/"
                className="inline-flex h-9 items-center gap-1.5 rounded-[10px] border border-border bg-surface px-3 text-xs font-medium text-ink hover:bg-background lg:hidden"
              >
                <Store className="h-3.5 w-3.5" aria-hidden="true" />
                Store
              </Link>
            </div>
          </div>

          {/* Mobile Tab Strip */}
          <div className="flex items-center gap-1 overflow-x-auto border-t border-border px-4 py-2 lg:hidden">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "bg-primary-soft text-primary"
                      : "text-muted hover:bg-background hover:text-ink"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={handleLogout}
              className="ml-auto shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium text-muted hover:text-danger"
            >
              Sign out
            </button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-8 sm:px-6 lg:px-8">
          {/* Metric Cards */}
          <section aria-label="Key store metrics" className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-card border border-border bg-surface p-5 shadow-card">
              <p className="text-xs font-medium text-muted">Total orders</p>
              <p className="mt-2 text-2xl font-bold text-ink tabular-price">
                {orders.length}
              </p>
              <p className="mt-1 text-xs text-muted">
                Recorded in this browser
              </p>
            </div>

            <div className="rounded-card border border-border bg-surface p-5 shadow-card">
              <p className="text-xs font-medium text-muted">Demo sales</p>
              <p className="mt-2 text-2xl font-bold text-ink tabular-price">
                {formatIDR(totalSales)}
              </p>
              <p className="mt-1 text-xs text-muted">
                Simulated revenue only
              </p>
            </div>

            <div className="rounded-card border border-border bg-surface p-5 shadow-card">
              <p className="text-xs font-medium text-muted">Products</p>
              <p className="mt-2 text-2xl font-bold text-ink tabular-price">
                {products.length}
              </p>
              <p className="mt-1 text-xs text-muted">
                {availableCount} available · {products.length - availableCount}{" "}
                unavailable
              </p>
            </div>
          </section>

          {/* Tab Content */}
          {activeTab === "overview" && (
            <div className="mt-8 space-y-8">
              <section>
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-ink">
                    Recent orders
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab("orders")}
                    className="text-xs font-medium text-primary hover:text-primary-hover"
                  >
                    Manage all orders
                  </button>
                </div>
                {renderOrdersTable()}
              </section>

              <section>
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-ink">
                    Product availability
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab("products")}
                    className="text-xs font-medium text-primary hover:text-primary-hover"
                  >
                    View all products
                  </button>
                </div>
                {renderProductsPanel()}
              </section>
            </div>
          )}

          {activeTab === "orders" && (
            <section className="mt-8">
              <h2 className="mb-4 text-lg font-semibold text-ink">
                All demo orders
              </h2>
              {renderOrdersTable()}
            </section>
          )}

          {activeTab === "products" && (
            <section className="mt-8">
              <h2 className="mb-4 text-lg font-semibold text-ink">
                Product availability
              </h2>
              {renderProductsPanel()}
            </section>
          )}
        </main>
      </div>

      <ConfirmModal
        open={confirmResetOpen}
        title="Reset demo data?"
        description="This will clear all demo orders, carts, and active demo sessions in this browser, and restore the original seed products."
        confirmLabel="Reset demo data"
        destructive
        onConfirm={handleConfirmReset}
        onCancel={() => setConfirmResetOpen(false)}
      />
    </div>
  );
}

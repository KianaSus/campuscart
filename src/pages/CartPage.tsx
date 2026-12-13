import { Link, useNavigate } from "react-router-dom";
import {
  Minus,
  Plus,
  Trash2,
  ShoppingCart,
  ArrowRight,
  Package,
} from "lucide-react";
import { useCart } from "../context/CartContext";
import { useStore } from "../context/StoreContext";
import { useToast } from "../context/ToastContext";
import { formatIDR } from "../utils/format";
import { PageContainer } from "../components/layout/PageContainer";
import { EmptyState } from "../components/ui/EmptyState";
import { Button } from "../components/ui/Button";

export function CartPage() {
  const { items, itemCount, subtotal, updateQuantity, removeFromCart } =
    useCart();
  const { products } = useStore();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const productMap = new Map(products.map((p) => [p.id, p]));
  const enrichedItems = items
    .map((item) => {
      const product = productMap.get(item.productId);
      return product ? { item, product } : null;
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  if (enrichedItems.length === 0) {
    return (
      <PageContainer className="py-12 sm:py-16">
        <div className="mx-auto max-w-xl">
          <EmptyState
            icon={<ShoppingCart className="h-6 w-6" aria-hidden="true" />}
            title="Your cart is waiting."
            description="Add a few campus essentials and they will appear here."
            action={
              <Link
                to="/shop"
                className="inline-flex min-h-[44px] items-center justify-center rounded-control bg-primary px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
              >
                Browse products
              </Link>
            }
          />
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer className="py-10 sm:py-12">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h1 className="text-[28px] font-bold tracking-tight text-ink sm:text-[34px]">
          Your cart
        </h1>
        <p className="text-sm text-muted">
          {itemCount} {itemCount === 1 ? "item" : "items"}
        </p>
      </div>

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
        {/* Main Column — Cart Items */}
        <div className="space-y-4 lg:col-span-8">
          {enrichedItems.map(({ item, product }) => {
            const lineTotal = product.price * item.quantity;
            return (
              <div
                key={product.id}
                className="flex flex-col gap-4 rounded-card border border-border bg-surface p-4 shadow-card sm:flex-row sm:items-center"
              >
                {/* Thumbnail */}
                <div className="h-24 w-full shrink-0 overflow-hidden rounded-xl bg-background sm:h-20 sm:w-24">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display =
                        "none";
                    }}
                  />
                </div>

                {/* Details */}
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                    {product.category}
                  </p>
                  <h2 className="mt-0.5 truncate text-base font-semibold text-ink">
                    {product.name}
                  </h2>
                  <p className="mt-1 text-sm text-muted tabular-price">
                    {formatIDR(product.price)} each
                  </p>
                  {!product.available && (
                    <p className="mt-1 text-xs font-medium text-danger">
                      Currently marked unavailable
                    </p>
                  )}
                </div>

                {/* Stepper & Line Total */}
                <div className="flex items-center justify-between gap-4 border-t border-border/70 pt-3 sm:border-t-0 sm:pt-0">
                  <div className="inline-flex items-center rounded-control border border-border bg-background">
                    <button
                      type="button"
                      aria-label={`Decrease quantity of ${product.name}`}
                      disabled={item.quantity <= 1}
                      onClick={() => {
                        const res = updateQuantity(product, item.quantity - 1);
                        if (!res.ok) showToast(res.error, "error");
                      }}
                      className="flex h-9 w-9 items-center justify-center rounded-l-control text-ink transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:text-muted/50"
                    >
                      <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <span
                      aria-label={`Quantity: ${item.quantity}`}
                      className="min-w-[2.25rem] text-center text-sm font-semibold text-ink tabular-price"
                    >
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      aria-label={`Increase quantity of ${product.name}`}
                      disabled={item.quantity >= product.stock}
                      onClick={() => {
                        const res = updateQuantity(product, item.quantity + 1);
                        if (!res.ok) showToast(res.error, "error");
                      }}
                      className="flex h-9 w-9 items-center justify-center rounded-r-control text-ink transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:text-muted/50"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="text-right">
                    <p className="text-base font-bold text-ink tabular-price">
                      {formatIDR(lineTotal)}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        removeFromCart(product.id);
                        showToast(`Removed ${product.name} from cart.`, "info");
                      }}
                      className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-muted transition-colors hover:text-danger"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Side Column — Sticky Order Summary */}
        <aside className="rounded-card border border-border bg-surface p-6 shadow-card lg:sticky lg:top-24 lg:col-span-4">
          <h2 className="text-lg font-semibold text-ink">Order summary</h2>

          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <dt className="text-muted">Subtotal ({itemCount} items)</dt>
              <dd className="font-medium text-ink tabular-price">
                {formatIDR(subtotal)}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-muted">Fulfillment</dt>
              <dd className="text-xs text-muted">Calculated at checkout</dd>
            </div>
            <div className="flex items-center justify-between border-t border-border pt-3">
              <dt className="text-base font-semibold text-ink">Estimated total</dt>
              <dd className="text-lg font-bold text-ink tabular-price">
                {formatIDR(subtotal)}
              </dd>
            </div>
          </dl>

          <div className="mt-6 space-y-3">
            <Button
              type="button"
              fullWidth
              onClick={() => navigate("/checkout")}
            >
              Continue to checkout
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Link
              to="/shop"
              className="inline-flex min-h-[40px] w-full items-center justify-center rounded-control border border-border bg-surface px-4 text-sm font-medium text-ink transition-colors hover:bg-background"
            >
              Continue shopping
            </Link>
          </div>

          <p className="mt-4 flex items-center gap-2 text-xs text-muted">
            <Package className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            Free Campus Pickup available at checkout.
          </p>
        </aside>
      </div>
    </PageContainer>
  );
}

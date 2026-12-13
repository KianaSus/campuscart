import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  MapPin,
  Truck,
  CreditCard,
  Wallet,
  ShieldAlert,
  ShoppingCart,
} from "lucide-react";
import type { FulfillmentMethod, PaymentMethod } from "../types";
import {
  CAMPUS_PICKUP_LOCATION,
  STANDARD_DELIVERY_FEE,
} from "../data/seedData";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useStore } from "../context/StoreContext";
import { useToast } from "../context/ToastContext";
import { formatIDR } from "../utils/format";
import { PageContainer } from "../components/layout/PageContainer";
import { EmptyState } from "../components/ui/EmptyState";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";

interface FormErrors {
  customerName?: string;
  phone?: string;
  deliveryDetails?: string;
}

export function CheckoutPage() {
  const { user } = useAuth();
  const { items, subtotal, refreshCart } = useCart();
  const { products, placeOrder } = useStore();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [customerName, setCustomerName] = useState(user?.name ?? "");
  const [phone, setPhone] = useState("");
  const [fulfillment, setFulfillment] =
    useState<FulfillmentMethod>("Campus Pickup");
  const [deliveryDetails, setDeliveryDetails] = useState("");
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>("Demo Payment");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);

  const productMap = new Map(products.map((p) => [p.id, p]));
  const enrichedItems = items
    .map((item) => {
      const product = productMap.get(item.productId);
      return product ? { item, product } : null;
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const deliveryFee =
    fulfillment === "Standard Delivery" ? STANDARD_DELIVERY_FEE : 0;
  const total = subtotal + deliveryFee;

  if (enrichedItems.length === 0) {
    return (
      <PageContainer className="py-12 sm:py-16">
        <div className="mx-auto max-w-xl">
          <EmptyState
            icon={<ShoppingCart className="h-6 w-6" aria-hidden="true" />}
            title="Your cart is empty."
            description="Add at least one product to your cart before proceeding to checkout."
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
      </PageContainer>
    );
  }

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (customerName.trim().length < 2) {
      next.customerName = "Please enter the recipient's full name.";
    }
    const cleanPhone = phone.replace(/[\s\-()]/g, "");
    if (cleanPhone.length < 8) {
      next.phone = "Please enter a valid phone number (at least 8 digits).";
    }
    if (
      fulfillment === "Standard Delivery" &&
      deliveryDetails.trim().length < 6
    ) {
      next.deliveryDetails =
        "Please enter your campus dorm or delivery address.";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || submitting) return;

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      showToast("Please complete the highlighted checkout fields.", "error");
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      const result = placeOrder(
        user,
        {
          customerName,
          phone,
          fulfillment,
          deliveryDetails:
            fulfillment === "Campus Pickup"
              ? CAMPUS_PICKUP_LOCATION
              : deliveryDetails,
          paymentMethod,
        },
        items
      );

      setSubmitting(false);

      if (!result.ok) {
        showToast(result.error, "error");
        return;
      }

      refreshCart();
      showToast("Demo order placed successfully!", "success");
      navigate(`/order-success/${result.order.id}`, { replace: true });
    }, 350);
  };

  return (
    <PageContainer className="py-10 sm:py-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[28px] font-bold tracking-tight text-ink sm:text-[34px]">
            Checkout
          </h1>
          <p className="mt-1 text-sm text-muted">
            Complete your simulated campus order below.
          </p>
        </div>
        <Badge tone="primary">Demo mode · Simulation only</Badge>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-8 grid items-start gap-8 lg:grid-cols-12"
      >
        {/* Left Column — Form Sections */}
        <div className="space-y-6 lg:col-span-7">
          {/* 1. Contact information */}
          <section className="rounded-card border border-border bg-surface p-6 shadow-card">
            <h2 className="text-base font-semibold text-ink">
              1. Contact information
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-sm font-medium text-ink"
                >
                  Full name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  autoComplete="name"
                  value={customerName}
                  onChange={(e) => {
                    setCustomerName(e.target.value);
                    if (errors.customerName)
                      setErrors((prev) => ({ ...prev, customerName: undefined }));
                  }}
                  placeholder="Alex Rivera"
                  aria-invalid={Boolean(errors.customerName)}
                  className={`mt-1.5 h-11 w-full rounded-control border bg-surface px-3.5 text-sm text-ink placeholder:text-muted/70 focus:outline-none ${
                    errors.customerName
                      ? "border-danger focus:border-danger"
                      : "border-border focus:border-primary"
                  }`}
                />
                {errors.customerName && (
                  <p className="mt-1.5 text-xs text-danger">
                    {errors.customerName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block text-sm font-medium text-ink"
                >
                  Phone number
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone)
                      setErrors((prev) => ({ ...prev, phone: undefined }));
                  }}
                  placeholder="0812-3456-7890"
                  aria-invalid={Boolean(errors.phone)}
                  className={`mt-1.5 h-11 w-full rounded-control border bg-surface px-3.5 text-sm text-ink placeholder:text-muted/70 focus:outline-none ${
                    errors.phone
                      ? "border-danger focus:border-danger"
                      : "border-border focus:border-primary"
                  }`}
                />
                {errors.phone && (
                  <p className="mt-1.5 text-xs text-danger">{errors.phone}</p>
                )}
              </div>
            </div>
          </section>

          {/* 2. Fulfillment & Delivery details */}
          <section className="rounded-card border border-border bg-surface p-6 shadow-card">
            <h2 className="text-base font-semibold text-ink">2. Fulfillment</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <label
                className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${
                  fulfillment === "Campus Pickup"
                    ? "border-primary bg-primary-soft/50"
                    : "border-border bg-surface hover:bg-background"
                }`}
              >
                <input
                  type="radio"
                  name="fulfillment"
                  value="Campus Pickup"
                  checked={fulfillment === "Campus Pickup"}
                  onChange={() => {
                    setFulfillment("Campus Pickup");
                    setErrors((prev) => ({
                      ...prev,
                      deliveryDetails: undefined,
                    }));
                  }}
                  className="mt-1 h-4 w-4 accent-primary"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 text-sm font-semibold text-ink">
                      <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                      Campus Pickup
                    </span>
                    <span className="text-xs font-semibold text-success">
                      Free
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-muted">
                    Collect at the main campus hub counter.
                  </p>
                </div>
              </label>

              <label
                className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${
                  fulfillment === "Standard Delivery"
                    ? "border-primary bg-primary-soft/50"
                    : "border-border bg-surface hover:bg-background"
                }`}
              >
                <input
                  type="radio"
                  name="fulfillment"
                  value="Standard Delivery"
                  checked={fulfillment === "Standard Delivery"}
                  onChange={() => setFulfillment("Standard Delivery")}
                  className="mt-1 h-4 w-4 accent-primary"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 text-sm font-semibold text-ink">
                      <Truck className="h-4 w-4 text-primary" aria-hidden="true" />
                      Standard Delivery
                    </span>
                    <span className="text-xs font-semibold text-ink tabular-price">
                      {formatIDR(STANDARD_DELIVERY_FEE)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-muted">
                    Deliver to your dorm or nearby address.
                  </p>
                </div>
              </label>
            </div>

            {/* Delivery details */}
            <div className="mt-5">
              {fulfillment === "Campus Pickup" ? (
                <div className="rounded-xl border border-border bg-background p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Pickup point
                  </p>
                  <p className="mt-1 text-sm font-semibold text-ink">
                    {CAMPUS_PICKUP_LOCATION}
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Show your demo order reference at the counter during campus
                    hours.
                  </p>
                </div>
              ) : (
                <div>
                  <label
                    htmlFor="checkout-address"
                    className="block text-sm font-medium text-ink"
                  >
                    Delivery address
                  </label>
                  <textarea
                    id="checkout-address"
                    rows={3}
                    value={deliveryDetails}
                    onChange={(e) => {
                      setDeliveryDetails(e.target.value);
                      if (errors.deliveryDetails)
                        setErrors((prev) => ({
                          ...prev,
                          deliveryDetails: undefined,
                        }));
                    }}
                    placeholder="Dormitory Building B, Room 304, Campus Street"
                    aria-invalid={Boolean(errors.deliveryDetails)}
                    className={`mt-1.5 w-full rounded-control border bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:outline-none ${
                      errors.deliveryDetails
                        ? "border-danger focus:border-danger"
                        : "border-border focus:border-primary"
                    }`}
                  />
                  {errors.deliveryDetails && (
                    <p className="mt-1.5 text-xs text-danger">
                      {errors.deliveryDetails}
                    </p>
                  )}
                </div>
              )}
            </div>
          </section>

          {/* 3. Payment (Simulated) */}
          <section className="rounded-card border border-border bg-surface p-6 shadow-card">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-ink">3. Payment</h2>
              <Badge tone="warning">Simulation only</Badge>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <label
                className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${
                  paymentMethod === "Demo Payment"
                    ? "border-primary bg-primary-soft/50"
                    : "border-border bg-surface hover:bg-background"
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="Demo Payment"
                  checked={paymentMethod === "Demo Payment"}
                  onChange={() => setPaymentMethod("Demo Payment")}
                  className="mt-1 h-4 w-4 accent-primary"
                />
                <div>
                  <span className="flex items-center gap-1.5 text-sm font-semibold text-ink">
                    <CreditCard
                      className="h-4 w-4 text-primary"
                      aria-hidden="true"
                    />
                    Demo Payment
                  </span>
                  <p className="mt-1 text-xs text-muted">
                    Simulation only — instant mock confirmation.
                  </p>
                </div>
              </label>

              <label
                className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${
                  paymentMethod === "Pay on Pickup"
                    ? "border-primary bg-primary-soft/50"
                    : "border-border bg-surface hover:bg-background"
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="Pay on Pickup"
                  checked={paymentMethod === "Pay on Pickup"}
                  onChange={() => setPaymentMethod("Pay on Pickup")}
                  className="mt-1 h-4 w-4 accent-primary"
                />
                <div>
                  <span className="flex items-center gap-1.5 text-sm font-semibold text-ink">
                    <Wallet
                      className="h-4 w-4 text-primary"
                      aria-hidden="true"
                    />
                    Pay on Pickup
                  </span>
                  <p className="mt-1 text-xs text-muted">
                    Simulation only — settle when collecting order.
                  </p>
                </div>
              </label>
            </div>
          </section>
        </div>

        {/* Right Column — Order Summary */}
        <aside className="rounded-card border border-border bg-surface p-6 shadow-card lg:sticky lg:top-24 lg:col-span-5">
          <h2 className="text-lg font-semibold text-ink">Order summary</h2>

          <ul className="mt-4 divide-y divide-border/80">
            {enrichedItems.map(({ item, product }) => (
              <li
                key={product.id}
                className="flex items-center justify-between gap-3 py-3 text-sm"
              >
                <div className="min-w-0">
                  <p className="truncate font-medium text-ink">
                    {product.name}
                  </p>
                  <p className="text-xs text-muted tabular-price">
                    {item.quantity} × {formatIDR(product.price)}
                  </p>
                </div>
                <span className="shrink-0 font-semibold text-ink tabular-price">
                  {formatIDR(product.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <dl className="mt-4 space-y-2.5 border-t border-border pt-4 text-sm">
            <div className="flex items-center justify-between">
              <dt className="text-muted">Subtotal</dt>
              <dd className="font-medium text-ink tabular-price">
                {formatIDR(subtotal)}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-muted">
                {fulfillment === "Campus Pickup"
                  ? "Campus Pickup"
                  : "Standard Delivery"}
              </dt>
              <dd className="font-medium text-ink tabular-price">
                {deliveryFee === 0 ? "Rp 0" : formatIDR(deliveryFee)}
              </dd>
            </div>
            <div className="flex items-center justify-between border-t border-border pt-3">
              <dt className="text-base font-semibold text-ink">Total</dt>
              <dd className="text-lg font-bold text-ink tabular-price">
                {formatIDR(total)}
              </dd>
            </div>
          </dl>

          <div className="mt-6">
            <Button
              type="submit"
              fullWidth
              loading={submitting}
              disabled={enrichedItems.length === 0}
            >
              Place demo order
            </Button>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-muted">
              <ShieldAlert className="h-3.5 w-3.5 text-warning" aria-hidden="true" />
              No real payment will be collected.
            </p>
          </div>
        </aside>
      </form>
    </PageContainer>
  );
}

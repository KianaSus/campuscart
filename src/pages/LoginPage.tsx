import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ShoppingBag, Info, UserCheck, ShieldCheck } from "lucide-react";
import { DEMO_ACCOUNTS } from "../services/authService";
import { useAuth } from "../context/AuthContext";
import { useStore } from "../context/StoreContext";
import { useToast } from "../context/ToastContext";
import * as cartService from "../services/cartService";
import { useCart } from "../context/CartContext";
import { PageContainer } from "../components/layout/PageContainer";
import { Button } from "../components/ui/Button";

interface LoginLocationState {
  from?: string;
  pendingProductId?: string;
}

export function LoginPage() {
  const { login } = useAuth();
  const { products } = useStore();
  const { refreshCart } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const state = (location.state as LoginLocationState | null) ?? null;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !password) {
      setError("Please enter both your email address and password.");
      return;
    }

    const result = login(email, password);
    if (!result.ok) {
      setError(result.error);
      return;
    }

    const signedInUser = result.session.user;

    // If user clicked "Add to cart" before signing in, fulfill it automatically
    if (state?.pendingProductId && signedInUser.role === "student") {
      const product = products.find((p) => p.id === state.pendingProductId);
      if (product) {
        const added = cartService.addItem(signedInUser.id, product);
        refreshCart();
        if (added.ok) {
          showToast(`Signed in and added ${product.name} to cart.`, "success");
          navigate(state.from || "/shop", { replace: true });
          return;
        }
      }
    }

    showToast(`Welcome back, ${signedInUser.name}!`, "success");
    if (signedInUser.role === "admin") {
      navigate("/admin", { replace: true });
    } else {
      navigate(state?.from || "/shop", { replace: true });
    }
  };

  const fillDemoAccount = (demoEmail: string, demoPass: string) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    setError(null);
  };

  return (
    <PageContainer className="py-12 sm:py-16">
      <div className="mx-auto max-w-md">
        <div className="rounded-card border border-border bg-surface p-6 shadow-card sm:p-8">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white">
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="text-base font-bold text-ink">CampusCart</span>
          </div>

          <h1 className="mt-6 text-[26px] font-bold tracking-tight text-ink">
            Welcome back
          </h1>
          <p className="mt-1.5 text-sm text-muted">
            Sign in to continue shopping with CampusCart.
          </p>

          {error && (
            <div
              role="alert"
              className="mt-5 rounded-control border border-danger/30 bg-[#FCEEEE] px-4 py-3 text-sm text-danger"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            <div>
              <label
                htmlFor="login-email"
                className="block text-sm font-medium text-ink"
              >
                Email address
              </label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@campuscart.demo"
                className="mt-1.5 h-11 w-full rounded-control border border-border bg-surface px-3.5 text-sm text-ink placeholder:text-muted/70 transition-colors focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-sm font-medium text-ink"
              >
                Password
              </label>
              <input
                id="login-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter demo password"
                className="mt-1.5 h-11 w-full rounded-control border border-border bg-surface px-3.5 text-sm text-ink placeholder:text-muted/70 transition-colors focus:border-primary focus:outline-none"
              />
            </div>

            <div className="pt-2">
              <Button type="submit" fullWidth>
                Sign in
              </Button>
            </div>
          </form>

          <p className="mt-5 text-center text-sm text-muted">
            New to CampusCart?{" "}
            <Link
              to="/register"
              className="font-medium text-primary hover:text-primary-hover"
            >
              Create an account
            </Link>
          </p>

          {/* Demo Accounts Box — always visible for presenter */}
          <div className="mt-6 rounded-xl border border-border bg-background p-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-ink">
                Demo accounts
              </h2>
              <span className="rounded-full bg-primary-soft px-2 py-0.5 text-[11px] font-medium text-primary">
                Demo mode
              </span>
            </div>

            <div className="mt-3 space-y-2.5">
              {DEMO_ACCOUNTS.map((acc) => {
                const Icon = acc.role === "admin" ? ShieldCheck : UserCheck;
                return (
                  <div
                    key={acc.id}
                    className="flex items-center justify-between gap-3 rounded-lg border border-border bg-surface p-3"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-ink">
                        <Icon
                          className="h-3.5 w-3.5 text-primary"
                          aria-hidden="true"
                        />
                        {acc.label}
                      </div>
                      <p className="mt-0.5 truncate font-mono text-xs text-muted">
                        {acc.email}
                      </p>
                      <p className="font-mono text-xs text-muted">
                        Password: <span className="text-ink">{acc.pass}</span>
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={() => fillDemoAccount(acc.email, acc.pass)}
                    >
                      Use
                    </Button>
                  </div>
                );
              })}
            </div>

            <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-muted">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
              Demo mode: sign-in is simulated and runs in this browser.
            </p>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}

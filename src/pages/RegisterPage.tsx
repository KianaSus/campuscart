import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Info, ShoppingBag } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { PageContainer } from "../components/layout/PageContainer";
import { Button } from "../components/ui/Button";

export function RegisterPage() {
  const { register } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const result = register(name, email, password);
    if (!result.ok) {
      setError(result.error);
      return;
    }

    showToast("Demo student profile created. You are now signed in!", "success");
    navigate("/shop", { replace: true });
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
            Create an account
          </h1>
          <p className="mt-1.5 text-sm text-muted">
            Set up a demo student profile to shop and track simulated orders.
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
                htmlFor="reg-name"
                className="block text-sm font-medium text-ink"
              >
                Full name
              </label>
              <input
                id="reg-name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jordan Pratama"
                className="mt-1.5 h-11 w-full rounded-control border border-border bg-surface px-3.5 text-sm text-ink placeholder:text-muted/70 focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="reg-email"
                className="block text-sm font-medium text-ink"
              >
                Email address
              </label>
              <input
                id="reg-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jordan@university.edu"
                className="mt-1.5 h-11 w-full rounded-control border border-border bg-surface px-3.5 text-sm text-ink placeholder:text-muted/70 focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="reg-password"
                className="block text-sm font-medium text-ink"
              >
                Password
              </label>
              <input
                id="reg-password"
                type="password"
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="mt-1.5 h-11 w-full rounded-control border border-border bg-surface px-3.5 text-sm text-ink placeholder:text-muted/70 focus:border-primary focus:outline-none"
              />
            </div>

            <div className="pt-2">
              <Button type="submit" fullWidth>
                Create demo account
              </Button>
            </div>
          </form>

          <p className="mt-5 text-center text-sm text-muted">
            Already have a demo account?{" "}
            <Link
              to="/login"
              className="font-medium text-primary hover:text-primary-hover"
            >
              Sign in
            </Link>
          </p>

          <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-border bg-background p-3.5 text-xs leading-relaxed text-muted">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <p>
              Demo mode: registration is simulated and stays local to this
              browser. No password is stored or sent to a server.
            </p>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}

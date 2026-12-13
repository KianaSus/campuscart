import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { RotateCcw, ShoppingBag } from "lucide-react";
import { useStore } from "../../context/StoreContext";
import { useToast } from "../../context/ToastContext";
import { ConfirmModal } from "../ui/ConfirmModal";
import { PageContainer } from "./PageContainer";

export function Footer() {
  const { resetDemoData } = useStore();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const handleConfirmReset = () => {
    resetDemoData();
    setConfirmOpen(false);
    showToast("Demo data has been reset to initial seed state.", "info");
    navigate("/");
  };

  return (
    <>
      <footer className="mt-16 border-t border-border bg-surface">
        <PageContainer className="py-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-soft text-primary">
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-ink">CampusCart</p>
                <p className="text-xs text-muted">
                  Demo storefront · Local browser simulation only
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-muted">
              <Link to="/shop" className="transition-colors hover:text-ink">
                Shop
              </Link>
              <Link to="/orders" className="transition-colors hover:text-ink">
                My Orders
              </Link>
              <Link to="/admin" className="transition-colors hover:text-ink">
                Admin Demo
              </Link>
              <button
                type="button"
                onClick={() => setConfirmOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs font-medium text-muted transition-colors hover:border-danger/40 hover:text-danger"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset demo data
              </button>
            </div>
          </div>
        </PageContainer>
      </footer>

      <ConfirmModal
        open={confirmOpen}
        title="Reset demo data?"
        description="This will clear all demo orders, carts, and your current sign-in session in this browser, and restore the original seed products."
        confirmLabel="Reset demo data"
        destructive
        onConfirm={handleConfirmReset}
        onCancel={() => setConfirmOpen(false)}
      />
    </>
  );
}

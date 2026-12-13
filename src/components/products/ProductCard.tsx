import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Plus,
  Check,
  BookOpen,
  Coffee,
  Backpack,
  Cpu,
  Package,
} from "lucide-react";
import type { Product } from "../../types";
import { formatIDR } from "../../utils/format";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import { useToast } from "../../context/ToastContext";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";

interface ProductCardProps {
  product: Product;
}

function CategoryFallbackIcon({ category }: { category: Product["category"] }) {
  switch (category) {
    case "Stationery":
      return <BookOpen className="h-10 w-10 text-primary/70" aria-hidden="true" />;
    case "Lifestyle":
      return <Coffee className="h-10 w-10 text-primary/70" aria-hidden="true" />;
    case "Bags":
      return <Backpack className="h-10 w-10 text-primary/70" aria-hidden="true" />;
    case "Electronics":
      return <Cpu className="h-10 w-10 text-primary/70" aria-hidden="true" />;
    default:
      return <Package className="h-10 w-10 text-primary/70" aria-hidden="true" />;
  }
}

export function ProductCard({ product }: ProductCardProps) {
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [imgFailed, setImgFailed] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const isOutOfStock = !product.available || product.stock <= 0;
  const isLowStock = product.available && product.stock > 0 && product.stock <= 5;

  const handleAdd = () => {
    if (isOutOfStock) return;

    if (!isAuthenticated) {
      showToast("Sign in with a demo account to add items to your cart.", "info");
      navigate("/login", {
        state: {
          from: location.pathname,
          pendingProductId: product.id,
        },
      });
      return;
    }

    const result = addToCart(product);
    if (result.ok) {
      setJustAdded(true);
      showToast(`Added ${product.name} to cart.`, "success");
      window.setTimeout(() => setJustAdded(false), 1100);
    } else {
      showToast(result.error, "error");
    }
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-card border border-border bg-surface shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-card-hover">
      {/* 4:3 Image with reliable fallback */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-background">
        {!imgFailed ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className={`h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02] ${
              isOutOfStock ? "opacity-60 grayscale-[35%]" : ""
            }`}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-primary-soft/60">
            <CategoryFallbackIcon category={product.category} />
          </div>
        )}

        {isOutOfStock && (
          <div className="absolute left-3 top-3">
            <Badge tone="danger">Out of stock</Badge>
          </div>
        )}
        {isLowStock && (
          <div className="absolute left-3 top-3">
            <Badge tone="warning">Only {product.stock} left</Badge>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-4">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-muted">
          {product.category}
        </span>
        <h3 className="mt-1 line-clamp-2 min-h-[2.75rem] text-[16px] font-semibold leading-snug text-ink">
          {product.name}
        </h3>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">
          {product.description}
        </p>

        <div className="mt-auto pt-4">
          <p className="text-[17px] font-bold text-ink tabular-price">
            {formatIDR(product.price)}
          </p>
          <div className="mt-3">
            <Button
              type="button"
              fullWidth
              disabled={isOutOfStock}
              onClick={handleAdd}
              variant={justAdded ? "secondary" : "primary"}
              className={
                justAdded
                  ? "border-primary/40 bg-primary-soft text-primary hover:bg-primary-soft"
                  : ""
              }
            >
              {isOutOfStock ? (
                "Out of stock"
              ) : justAdded ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  Added
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  Add to cart
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}

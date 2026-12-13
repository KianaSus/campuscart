import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, X, PackageSearch } from "lucide-react";
import { useStore } from "../context/StoreContext";
import { CATEGORIES } from "../data/seedData";
import { filterProducts, searchProducts } from "../services/productService";
import { PageContainer } from "../components/layout/PageContainer";
import { CategoryFilter } from "../components/products/CategoryFilter";
import { ProductCard } from "../components/products/ProductCard";
import { EmptyState } from "../components/ui/EmptyState";
import { Button } from "../components/ui/Button";

export function CatalogPage() {
  const { products } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCategory = searchParams.get("category") ?? "All items";
  const validInitialCategory = CATEGORIES.includes(
    initialCategory as (typeof CATEGORIES)[number]
  )
    ? initialCategory
    : "All items";

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<string>(validInitialCategory);

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    if (category === "All items") {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  const handleClearFilters = () => {
    setQuery("");
    handleCategoryChange("All items");
  };

  const filteredProducts = useMemo(() => {
    const byCategory = filterProducts(products, selectedCategory);
    return searchProducts(byCategory, query);
  }, [products, selectedCategory, query]);

  const hasActiveFilter = query.trim() !== "" || selectedCategory !== "All items";

  return (
    <PageContainer className="py-10 sm:py-12">
      {/* Page Header */}
      <div className="max-w-2xl">
        <h1 className="text-[28px] font-bold tracking-tight text-ink sm:text-[36px]">
          Shop campus essentials
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
          Practical picks for your everyday campus routine.
        </p>
      </div>

      {/* Controls */}
      <div className="mt-8 flex flex-col gap-4 rounded-card border border-border bg-surface p-4 shadow-card sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <label htmlFor="catalog-search" className="sr-only">
              Search products
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              id="catalog-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products..."
              className="h-11 w-full rounded-control border border-border bg-background pl-10 pr-9 text-sm text-ink placeholder:text-muted transition-colors focus:border-primary focus:bg-surface focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search query"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <CategoryFilter
            selected={selectedCategory}
            onSelect={handleCategoryChange}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/80 pt-3 text-xs text-muted">
          <p>
            Showing{" "}
            <span className="font-semibold text-ink tabular-price">
              {filteredProducts.length}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-ink tabular-price">
              {products.length}
            </span>{" "}
            {products.length === 1 ? "product" : "products"}
          </p>
          {hasActiveFilter && (
            <button
              type="button"
              onClick={handleClearFilters}
              className="font-medium text-primary hover:text-primary-hover"
            >
              Reset filters
            </button>
          )}
        </div>
      </div>

      {/* Product Grid or No-Results State */}
      <div className="mt-8">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 min-[420px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<PackageSearch className="h-6 w-6" aria-hidden="true" />}
            title="No products match your search."
            description="Try a different keyword or reset the category filter to browse all campus essentials."
            action={
              <Button variant="secondary" onClick={handleClearFilters}>
                Clear filters
              </Button>
            }
          />
        )}
      </div>
    </PageContainer>
  );
}

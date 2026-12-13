import { Link } from "react-router-dom";
import {
  ArrowRight,
  ShoppingBag,
  MapPin,
  Sparkles,
  BookOpen,
  Coffee,
  Backpack,
  Cpu,
} from "lucide-react";
import { useStore } from "../context/StoreContext";
import { PageContainer } from "../components/layout/PageContainer";
import { ProductCard } from "../components/products/ProductCard";

const BENEFITS = [
  {
    icon: ShoppingBag,
    title: "Easy ordering",
    description: "Browse essentials and check out in under a minute.",
  },
  {
    icon: MapPin,
    title: "Campus pickup",
    description: "Collect orders right at Campus Hub — Main Lobby for free.",
  },
  {
    icon: Sparkles,
    title: "Student essentials",
    description: "Practical supplies picked for studying and commuting.",
  },
];

const CATEGORY_SHORTCUTS = [
  { name: "Stationery", icon: BookOpen, caption: "Notebooks & highlighters" },
  { name: "Lifestyle", icon: Coffee, caption: "Bottles & desk tidy" },
  { name: "Bags", icon: Backpack, caption: "Backpacks & totes" },
  { name: "Electronics", icon: Cpu, caption: "Cables & mice" },
];

export function HomePage() {
  const { products } = useStore();
  const featuredProducts = products.filter((p) => p.featured).slice(0, 4);

  return (
    <div>
      {/* Hero Split Layout */}
      <section className="border-b border-border bg-surface">
        <PageContainer className="py-12 sm:py-16 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                MADE FOR CAMPUS LIFE
              </p>
              <h1 className="mt-3 text-[30px] font-bold leading-[1.15] tracking-tight text-ink sm:text-[38px] lg:text-[44px]">
                Everything you need for your campus day.
              </h1>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-muted sm:text-base">
                Discover everyday essentials for studying, commuting, and making
                the most of university life.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  to="/shop"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-control bg-primary px-6 py-2.5 text-sm font-medium text-white transition-all duration-150 hover:bg-primary-hover active:scale-[0.99]"
                >
                  Explore products
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/login"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-control border border-border bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors duration-150 hover:bg-background"
                >
                  Try demo login
                </Link>
              </div>

              <p className="mt-4 text-xs text-muted">
                Campus essentials, one cart away. · Interactive demo storefront
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[20px] border border-border bg-primary-soft/50 shadow-card">
                <img
                  src="/images/hero-campus.svg"
                  alt=""
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Benefit Row */}
          <div className="mt-12 grid gap-4 border-t border-border pt-8 sm:grid-cols-3">
            {BENEFITS.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={benefit.title}
                  className="flex items-start gap-3.5 rounded-card border border-border/80 bg-background/60 p-4"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="text-sm font-semibold text-ink">
                      {benefit.title}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </PageContainer>
      </section>

      {/* Featured Products */}
      <section className="py-12 sm:py-16">
        <PageContainer>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-[22px] font-semibold tracking-tight text-ink sm:text-2xl">
                Featured essentials
              </h2>
              <p className="mt-1 text-sm text-muted">
                Student favorites ready for campus pickup or delivery.
              </p>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-primary-hover"
            >
              Shop campus essentials
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 min-[420px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </PageContainer>
      </section>

      {/* Category Shortcuts */}
      <section className="pb-6">
        <PageContainer>
          <div className="rounded-card border border-border bg-surface p-6 shadow-card sm:p-8">
            <h2 className="text-lg font-semibold text-ink">
              Browse by category
            </h2>
            <p className="mt-1 text-sm text-muted">
              Jump straight to the gear you need for today&apos;s classes.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {CATEGORY_SHORTCUTS.map((cat) => {
                const Icon = cat.icon;
                return (
                  <Link
                    key={cat.name}
                    to={`/shop?category=${encodeURIComponent(cat.name)}`}
                    className="group flex flex-col gap-2 rounded-xl border border-border bg-background/60 p-4 transition-all duration-150 hover:border-primary/40 hover:bg-primary-soft/50"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface text-primary shadow-card transition-colors group-hover:bg-primary group-hover:text-white">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-ink">
                        {cat.name}
                      </p>
                      <p className="mt-0.5 text-xs text-muted">{cat.caption}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </PageContainer>
      </section>
    </div>
  );
}

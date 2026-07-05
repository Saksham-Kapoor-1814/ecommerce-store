import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { SlidersHorizontal, X } from "lucide-react";
import { products } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import { cn } from "@/lib/utils";
import { formatPrice } from "@/lib/format";

type Search = {
  category?: string;
  sort?: "new" | "price-asc" | "price-desc" | "rating";
  size?: string;
  minPrice?: number;
  maxPrice?: number;
};

export const Route = createFileRoute("/shop")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    category: typeof s.category === "string" ? s.category : undefined,
    sort: (s.sort as Search["sort"]) ?? "new",
    size: typeof s.size === "string" ? s.size : undefined,
    minPrice: typeof s.minPrice === "number" ? s.minPrice : undefined,
    maxPrice: typeof s.maxPrice === "number" ? s.maxPrice : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Shop — ARO Atelier" },
      { name: "description", content: "Shop the full ARO collection. Filter by category, size, price, and color." },
    ],
  }),
  component: ShopPage,
});

const CATS = [
  { slug: "all", label: "All" },
  { slug: "women", label: "Women" },
  { slug: "men", label: "Men" },
  { slug: "accessories", label: "Accessories" },
  { slug: "shoes", label: "Shoes" },
  { slug: "new-arrivals", label: "New Arrivals" },
  { slug: "sale", label: "Sale" },
];

const SIZES = ["XS", "S", "M", "L", "XL"];

function ShopPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [openFilters, setOpenFilters] = useState(false);
  const [maxPrice, setMaxPrice] = useState<number>(search.maxPrice ?? 700);

  const filtered = useMemo(() => {
    let list = products.slice();
    const cat = search.category;
    if (cat === "new-arrivals") list = list.filter((p) => p.isNewArrival);
    else if (cat === "sale") list = list.filter((p) => !!p.discountPrice);
    else if (cat && cat !== "all") list = list.filter((p) => p.category === cat);

    if (search.size) list = list.filter((p) => p.sizes.includes(search.size!));
    list = list.filter((p) => (p.discountPrice ?? p.price) <= maxPrice);

    switch (search.sort) {
      case "price-asc":
        list.sort((a, b) => (a.discountPrice ?? a.price) - (b.discountPrice ?? b.price));
        break;
      case "price-desc":
        list.sort((a, b) => (b.discountPrice ?? b.price) - (a.discountPrice ?? a.price));
        break;
      case "rating":
        list.sort((a, b) => b.rating - a.rating);
        break;
      default:
        list.sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
    }
    return list;
  }, [search, maxPrice]);

  const setSearch = (patch: Partial<Search>) =>
    navigate({ search: (prev: Search) => ({ ...prev, ...patch }) });

  const activeCat = search.category ?? "all";

  return (
    <div>
      {/* Header */}
      <section className="container-x pt-14 pb-8">
        <div className="eyebrow text-muted-foreground">Collection</div>
        <h1 className="mt-2 font-display text-5xl md:text-6xl">The Shop</h1>
        <p className="mt-3 text-muted-foreground max-w-xl">
          {filtered.length} pieces · timeless silhouettes, honest fabrics.
        </p>
      </section>

      {/* Category pills */}
      <section className="container-x sticky top-16 md:top-20 z-30 bg-background/85 backdrop-blur-xl border-b border-border">
        <div className="flex items-center justify-between gap-4 py-4">
          <div className="flex gap-1 overflow-x-auto -mx-2 px-2 scrollbar-thin">
            {CATS.map((c) => (
              <Link
                key={c.slug}
                to="/shop"
                search={{ ...search, category: c.slug === "all" ? undefined : c.slug }}
                className={cn(
                  "px-4 py-2 text-xs uppercase tracking-[0.16em] whitespace-nowrap transition",
                  activeCat === c.slug
                    ? "bg-ink text-background"
                    : "text-muted-foreground hover:text-ink",
                )}
              >
                {c.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <select
              value={search.sort}
              onChange={(e) => setSearch({ sort: e.target.value as Search["sort"] })}
              className="bg-transparent border border-border px-3 py-2 text-xs uppercase tracking-[0.14em]"
            >
              <option value="new">Newest</option>
              <option value="price-asc">Price: Low</option>
              <option value="price-desc">Price: High</option>
              <option value="rating">Highest rated</option>
            </select>
            <button
              onClick={() => setOpenFilters((o) => !o)}
              className="md:hidden inline-flex items-center gap-2 border border-border px-3 py-2 text-xs uppercase tracking-[0.14em]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" /> Filters
            </button>
          </div>
        </div>
      </section>

      <div className="container-x py-10 grid md:grid-cols-[220px_1fr] gap-10">
        {/* Sidebar */}
        <aside className={cn("space-y-8", !openFilters && "hidden md:block")}>
          <div>
            <div className="eyebrow mb-3 flex items-center justify-between">
              <span>Size</span>
              {search.size && (
                <button onClick={() => setSearch({ size: undefined })} className="text-muted-foreground">
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {SIZES.map((s) => (
                <button
                  key={s}
                  onClick={() => setSearch({ size: search.size === s ? undefined : s })}
                  className={cn(
                    "h-9 min-w-9 px-3 border text-xs",
                    search.size === s ? "border-ink bg-ink text-background" : "border-border",
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="eyebrow mb-3">Max price</div>
            <input
              type="range"
              min={50}
              max={700}
              step={10}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[color:var(--clay)]"
            />
            <div className="mt-2 text-sm text-muted-foreground">Up to {formatPrice(maxPrice)}</div>
          </div>
        </aside>

        {/* Grid */}
        <motion.div
          key={activeCat + search.sort + search.size + maxPrice}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-10"
        >
          {filtered.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          {filtered.length === 0 && (
            <div className="col-span-full py-24 text-center text-muted-foreground">
              No pieces match these filters.
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

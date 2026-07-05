import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Heart, Minus, Plus, Share2, Truck, ShieldCheck, RotateCcw } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { getProduct, relatedProducts, type Product } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product: product! };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Product not found" }, { name: "robots", content: "noindex" }] };
    const p = loaderData.product;
    return {
      meta: [
        { title: `${p.title} — ARO Atelier` },
        { name: "description", content: p.description.slice(0, 150) },
        { property: "og:title", content: p.title },
        { property: "og:description", content: p.description.slice(0, 150) },
        { property: "og:type", content: "product" },
      ],
    };
  },
  component: ProductPage,
  notFoundComponent: () => (
    <div className="container-x py-32 text-center">
      <h1 className="font-display text-4xl">Piece unavailable</h1>
      <Link to="/shop" className="mt-6 inline-block link-underline text-sm">Continue browsing</Link>
    </div>
  ),
});

function ProductPage() {
  const { product } = Route.useLoaderData() as { product: Product };
  const { add } = useCart();
  const { has, toggle } = useWishlist();
  const [size, setSize] = useState<string>(product.sizes[1] ?? product.sizes[0]);
  const [color, setColor] = useState(product.colors[0].name);
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const wishlisted = has(product.id);
  const price = product.discountPrice ?? product.price;

  const related = relatedProducts(product);

  const handleAdd = () => {
    add(product, { size, color, quantity: qty });
    toast.success(`${product.title} added to cart`);
  };

  return (
    <div>
      <div className="container-x py-6 text-xs text-muted-foreground">
        <Link to="/" className="link-underline">Home</Link>
        <span className="mx-2">/</span>
        <Link to="/shop" className="link-underline">Shop</Link>
        <span className="mx-2">/</span>
        <span>{product.title}</span>
      </div>

      <div className="container-x grid md:grid-cols-2 gap-10 lg:gap-16">
        {/* Gallery */}
        <div className="grid grid-cols-[80px_1fr] gap-4">
          <div className="flex md:flex-col gap-3 order-2 md:order-1">
            {product.images.map((src, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                className={cn(
                  "aspect-[3/4] w-20 overflow-hidden border-2",
                  activeImg === i ? "border-ink" : "border-transparent opacity-70",
                )}
              >
                <img src={src} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
          <motion.div
            key={activeImg}
            initial={{ opacity: 0.4 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="aspect-[3/4] overflow-hidden bg-sand order-1 md:order-2"
          >
            <img
              src={product.images[activeImg]}
              alt={product.title}
              className="h-full w-full object-cover"
            />
          </motion.div>
        </div>

        {/* Info */}
        <div className="md:pt-6">
          <div className="eyebrow text-muted-foreground">{product.brand}</div>
          <h1 className="mt-2 font-display text-4xl md:text-5xl leading-tight">{product.title}</h1>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-2xl">{formatPrice(price)}</span>
            {product.discountPrice && (
              <span className="text-muted-foreground line-through">{formatPrice(product.price)}</span>
            )}
            {product.discountPercentage && (
              <span className="eyebrow text-clay">−{product.discountPercentage}%</span>
            )}
          </div>

          <div className="mt-2 text-sm text-muted-foreground">
            {product.rating.toFixed(1)} ★ · {product.reviews} reviews
          </div>

          <p className="mt-6 text-muted-foreground leading-relaxed">{product.description}</p>

          {/* Colors */}
          <div className="mt-8">
            <div className="eyebrow mb-3">Color · <span className="text-muted-foreground normal-case tracking-normal">{color}</span></div>
            <div className="flex gap-2">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setColor(c.name)}
                  className={cn(
                    "h-9 w-9 rounded-full border-2 transition",
                    color === c.name ? "border-ink ring-2 ring-offset-2 ring-clay" : "border-border",
                  )}
                  style={{ backgroundColor: c.hex }}
                  aria-label={c.name}
                />
              ))}
            </div>
          </div>

          {/* Sizes */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-3">
              <div className="eyebrow">Size</div>
              <button className="text-xs text-muted-foreground link-underline">Size guide</button>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={cn(
                    "h-11 min-w-14 px-3 border text-sm transition",
                    size === s ? "border-ink bg-ink text-background" : "border-border hover:border-ink",
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Qty + CTA */}
          <div className="mt-8 flex gap-3">
            <div className="flex items-center border border-border">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="h-12 w-12 grid place-items-center">
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-10 text-center text-sm">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} className="h-12 w-12 grid place-items-center">
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <button
              onClick={handleAdd}
              className="flex-1 bg-ink text-background text-xs uppercase tracking-[0.24em]"
            >
              Add to cart
            </button>
            <button
              onClick={() => toggle(product.id)}
              className={cn(
                "h-12 w-12 grid place-items-center border",
                wishlisted ? "border-clay text-clay" : "border-border",
              )}
              aria-label="Toggle wishlist"
            >
              <Heart className={cn("h-5 w-5", wishlisted && "fill-clay")} />
            </button>
          </div>

          <div className="mt-3 text-xs text-muted-foreground">
            {product.stock < 10 ? `Only ${product.stock} left in stock` : "In stock, ready to ship"}
          </div>

          {/* Perks */}
          <div className="mt-8 grid grid-cols-3 gap-3 border-t border-border pt-6 text-xs">
            <div className="flex flex-col items-center text-center gap-1.5">
              <Truck className="h-4 w-4" />
              <span>Free shipping ₹150+</span>
            </div>
            <div className="flex flex-col items-center text-center gap-1.5">
              <RotateCcw className="h-4 w-4" />
              <span>30-day returns</span>
            </div>
            <div className="flex flex-col items-center text-center gap-1.5">
              <ShieldCheck className="h-4 w-4" />
              <span>Authenticity guaranteed</span>
            </div>
          </div>

          {/* Details */}
          <div className="mt-10 border-t border-border">
            <details open className="border-b border-border py-4 group">
              <summary className="flex justify-between cursor-pointer eyebrow">
                Materials & Care <Plus className="h-4 w-4 group-open:rotate-45 transition" />
              </summary>
              <div className="mt-3 text-sm text-muted-foreground">{product.material}. Dry clean recommended.</div>
            </details>
            <details className="border-b border-border py-4 group">
              <summary className="flex justify-between cursor-pointer eyebrow">
                Features <Plus className="h-4 w-4 group-open:rotate-45 transition" />
              </summary>
              <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground list-disc pl-4">
                {product.features.map((f) => <li key={f}>{f}</li>)}
              </ul>
            </details>
            <details className="border-b border-border py-4 group">
              <summary className="flex justify-between cursor-pointer eyebrow">
                Shipping & Returns <Plus className="h-4 w-4 group-open:rotate-45 transition" />
              </summary>
              <div className="mt-3 text-sm text-muted-foreground">Complimentary on orders over ₹150. Returns accepted within 30 days.</div>
            </details>
          </div>

          <button
            onClick={() => {
              navigator.clipboard?.writeText(window.location.href);
              toast.success("Link copied");
            }}
            className="mt-6 inline-flex items-center gap-2 text-xs text-muted-foreground link-underline"
          >
            <Share2 className="h-3.5 w-3.5" /> Share
          </button>
        </div>
      </div>

      {/* Related */}
      <section className="container-x py-20 mt-16 border-t border-border">
        <h2 className="font-display text-3xl md:text-4xl mb-8">You may also like</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10">
          {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      </section>
    </div>
  );
}

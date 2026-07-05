import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import hero from "@/assets/hero.jpg";
import { products } from "@/data/products";
import { categories } from "@/data/categories";
import { ProductCard } from "@/components/product/ProductCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ARO Atelier — Considered clothing" },
      { name: "description", content: "Refined, minimalist clothing from natural fibres. Explore the new collection." },
      { property: "og:title", content: "ARO Atelier — Considered clothing" },
      { property: "og:description", content: "Refined minimalist clothing, made in small runs." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const featured = products.filter((p) => p.isFeatured).slice(0, 8);
  const newArrivals = products.filter((p) => p.isNewArrival).slice(0, 4);
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-sand">
        <div className="container-x grid md:grid-cols-2 gap-10 items-center py-14 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="eyebrow text-muted-foreground">Autumn / Winter 2026</div>
            <h1 className="mt-4 font-display text-5xl md:text-7xl leading-[1.02]">
              Quiet luxury,<br />
              <em className="not-italic text-clay">softly tailored.</em>
            </h1>
            <p className="mt-6 text-muted-foreground max-w-md leading-relaxed">
              A seasonless wardrobe built from cashmere, silk and Belgian linen —
              designed to be worn, kept, and passed on.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/shop"
                className="group inline-flex items-center gap-3 bg-ink text-background px-7 py-4 text-xs uppercase tracking-[0.24em]"
              >
                Shop the collection
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center px-7 py-4 text-xs uppercase tracking-[0.24em] border border-ink"
              >
                Our story
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[4/5] md:aspect-[3/4] overflow-hidden"
          >
            <img
              src={hero}
              alt="Model in oversized cashmere coat"
              width={1600}
              height={1280}
              className="h-full w-full object-cover"
            />
            <div className="absolute bottom-4 left-4 bg-background/85 backdrop-blur-md px-4 py-3">
              <div className="eyebrow text-muted-foreground">Featured</div>
              <div className="text-sm mt-0.5">Oversized Cashmere Coat</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="container-x py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="eyebrow text-muted-foreground">Shop by</div>
            <h2 className="mt-2 font-display text-4xl md:text-5xl">Collections</h2>
          </div>
          <Link to="/shop" className="link-underline text-sm hidden md:inline">Browse all</Link>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((c, i) => (
            <motion.div
              key={c.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.06 }}
            >
              <Link
                to="/shop"
                search={{ category: c.slug } as never}
                className="group block relative overflow-hidden aspect-[3/4] bg-sand"
              >
                <img
                  src={c.image}
                  alt={c.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/60 to-transparent text-background">
                  <div className="eyebrow opacity-80">{c.tagline}</div>
                  <div className="mt-1 font-display text-2xl">{c.name}</div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <section className="container-x py-10">
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="eyebrow text-muted-foreground">Curated</div>
            <h2 className="mt-2 font-display text-4xl md:text-5xl">Featured pieces</h2>
          </div>
          <Link to="/shop" className="link-underline text-sm hidden md:inline">View all</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10">
          {featured.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      </section>

      {/* EDITORIAL SPLIT */}
      <section className="container-x py-24">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="aspect-[4/5] overflow-hidden">
            <img src={hero} alt="" className="h-full w-full object-cover" loading="lazy" />
          </div>
          <div className="max-w-md md:pl-8">
            <div className="eyebrow text-muted-foreground">The house</div>
            <h2 className="mt-3 font-display text-4xl md:text-5xl leading-tight">
              Small runs. Natural fibres. No noise.
            </h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              Every ARO piece begins with the fabric. We source cashmere from Inner Mongolia,
              silk from Como, and linen from Belgium — then work with a handful of family-run
              ateliers to shape pieces that only get better with time.
            </p>
            <Link to="/about" className="mt-8 inline-flex items-center gap-3 text-xs uppercase tracking-[0.24em] link-underline">
              Read more <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section className="container-x py-10">
        <div className="mb-10">
          <div className="eyebrow text-muted-foreground">Just in</div>
          <h2 className="mt-2 font-display text-4xl md:text-5xl">New arrivals</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10">
          {newArrivals.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      </section>

      {/* BEST SELLERS */}
      <section className="container-x py-20">
        <div className="mb-10">
          <div className="eyebrow text-muted-foreground">Loved by many</div>
          <h2 className="mt-2 font-display text-4xl md:text-5xl">Best sellers</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10">
          {bestSellers.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="bg-ink text-background">
        <div className="container-x py-20 text-center max-w-2xl mx-auto">
          <div className="eyebrow opacity-70">Journal</div>
          <h2 className="mt-3 font-display text-4xl md:text-5xl">Stay in the room.</h2>
          <p className="mt-4 opacity-75 leading-relaxed">
            Early looks at new arrivals, atelier notes, and private previews — twice a month.
          </p>
          <form
            className="mt-8 flex flex-col sm:flex-row max-w-md mx-auto gap-3"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              required
              placeholder="Your email"
              className="flex-1 bg-transparent border-b border-background/40 px-1 py-3 text-sm outline-none focus:border-clay placeholder:text-background/50"
            />
            <button
              type="submit"
              className="bg-clay text-ink px-6 py-3 text-xs uppercase tracking-[0.24em]"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </>
  );
}

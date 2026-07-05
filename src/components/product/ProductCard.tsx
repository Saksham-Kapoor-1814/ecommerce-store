import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { motion } from "framer-motion";
import type { Product } from "@/data/products";
import { useWishlist } from "@/context/WishlistContext";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { has, toggle } = useWishlist();
  const active = has(product.id);
  const [img1, img2] = product.images;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay: (index % 6) * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <Link
        to="/product/$slug"
        params={{ slug: product.slug }}
        className="block relative overflow-hidden bg-sand aspect-[3/4]"
      >
        <img
          src={img1}
          alt={product.title}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700 group-hover:opacity-0"
        />
        <img
          src={img2 ?? img1}
          alt=""
          aria-hidden
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover scale-105 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
        />

        {product.discountPercentage && (
          <span className="absolute top-3 left-3 bg-background/95 text-ink text-[10px] tracking-[0.18em] uppercase px-2 py-1">
            −{product.discountPercentage}%
          </span>
        )}
        {product.isNewArrival && !product.discountPercentage && (
          <span className="absolute top-3 left-3 bg-ink text-background text-[10px] tracking-[0.18em] uppercase px-2 py-1">
            New
          </span>
        )}

        <button
          onClick={(e) => {
            e.preventDefault();
            toggle(product.id);
          }}
          aria-label="Toggle wishlist"
          className="absolute top-3 right-3 h-9 w-9 grid place-items-center rounded-full bg-background/85 backdrop-blur-sm text-ink hover:bg-background transition"
        >
          <Heart className={cn("h-4 w-4 transition", active && "fill-clay text-clay")} />
        </button>
      </Link>

      <div className="pt-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="eyebrow text-muted-foreground">{product.brand}</div>
          <Link
            to="/product/$slug"
            params={{ slug: product.slug }}
            className="mt-1 block text-sm font-medium truncate"
          >
            {product.title}
          </Link>
        </div>
        <div className="text-right shrink-0">
          {product.discountPrice ? (
            <div className="text-sm">
              <span className="font-medium">{formatPrice(product.discountPrice)}</span>
              <span className="ml-2 text-muted-foreground line-through text-xs">
                {formatPrice(product.price)}
              </span>
            </div>
          ) : (
            <div className="text-sm font-medium">{formatPrice(product.price)}</div>
          )}
        </div>
      </div>
    </motion.article>
  );
}

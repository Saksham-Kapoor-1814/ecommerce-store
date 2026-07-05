import { createFileRoute, Link } from "@tanstack/react-router";
import { useWishlist } from "@/context/WishlistContext";
import { products } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";

export const Route = createFileRoute("/wishlist")({
  head: () => ({ meta: [{ title: "Wishlist — ARO Atelier" }] }),
  component: WishlistPage,
});

function WishlistPage() {
  const { ids } = useWishlist();
  const items = products.filter((p) => ids.includes(p.id));

  return (
    <div className="container-x py-14">
      <div className="eyebrow text-muted-foreground">Saved for later</div>
      <h1 className="mt-2 font-display text-5xl">Wishlist</h1>

      {items.length === 0 ? (
        <div className="mt-16 text-center text-muted-foreground">
          <p>Your wishlist is empty.</p>
          <Link to="/shop" className="mt-6 inline-flex bg-ink text-background px-7 py-4 text-xs uppercase tracking-[0.24em]">
            Find something you love
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10">
          {items.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      )}
    </div>
  );
}

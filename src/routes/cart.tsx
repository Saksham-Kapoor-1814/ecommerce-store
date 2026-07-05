import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Cart — ARO Atelier" },
      { name: "description", content: "Review your selection." },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { items, updateQty, remove, subtotal } = useCart();
  const [promo, setPromo] = useState("");
  const [applied, setApplied] = useState<number>(0);
  const shipping = subtotal > 150 || subtotal === 0 ? 0 : 15;
  const tax = Math.round(subtotal * 0.08);
  const total = subtotal + shipping + tax - applied;

  const applyPromo = () => {
    if (promo.toUpperCase() === "ARO10") setApplied(Math.round(subtotal * 0.1));
    else setApplied(0);
  };

  if (items.length === 0) {
    return (
      <div className="container-x py-32 text-center">
        <div className="eyebrow text-muted-foreground">Your bag</div>
        <h1 className="mt-3 font-display text-5xl">Nothing here yet.</h1>
        <p className="mt-3 text-muted-foreground">Explore the collection and add pieces you love.</p>
        <Link to="/shop" className="mt-8 inline-flex bg-ink text-background px-7 py-4 text-xs uppercase tracking-[0.24em]">
          Shop the collection
        </Link>
      </div>
    );
  }

  return (
    <div className="container-x py-14">
      <div className="eyebrow text-muted-foreground">Your bag</div>
      <h1 className="mt-2 font-display text-5xl">Cart</h1>

      <div className="mt-12 grid lg:grid-cols-[1fr_400px] gap-12">
        <ul className="divide-y divide-border border-y border-border">
          {items.map((i) => {
            const p = i.product;
            const price = p.discountPrice ?? p.price;
            return (
              <li key={i.id} className="py-6 flex gap-4">
                <Link
                  to="/product/$slug"
                  params={{ slug: p.slug }}
                  className="shrink-0 w-24 md:w-32 aspect-[3/4] bg-sand overflow-hidden"
                >
                  <img src={p.thumbnail} alt={p.title} className="h-full w-full object-cover" />
                </Link>
                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <div className="flex justify-between gap-4">
                      <Link to="/product/$slug" params={{ slug: p.slug }} className="font-medium truncate">
                        {p.title}
                      </Link>
                      <span className="text-sm">{formatPrice(price * i.quantity)}</span>
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {p.brand} · {i.color} · Size {i.size}
                    </div>
                  </div>
                  <div className="flex items-end justify-between mt-3">
                    <div className="flex items-center border border-border">
                      <button onClick={() => updateQty(i.id, i.quantity - 1)} className="h-9 w-9 grid place-items-center">
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-8 text-center text-sm">{i.quantity}</span>
                      <button onClick={() => updateQty(i.id, i.quantity + 1)} className="h-9 w-9 grid place-items-center">
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <button
                      onClick={() => remove(i.id)}
                      className="text-xs text-muted-foreground link-underline inline-flex items-center gap-1"
                    >
                      <X className="h-3 w-3" /> Remove
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <aside className="bg-sand/60 p-8 h-fit lg:sticky lg:top-28">
          <div className="eyebrow text-muted-foreground">Summary</div>
          <h2 className="mt-2 font-display text-3xl">Order total</h2>

          <div className="mt-6">
            <label className="eyebrow">Promo code</label>
            <div className="mt-2 flex">
              <input
                value={promo}
                onChange={(e) => setPromo(e.target.value)}
                placeholder="ARO10"
                className="flex-1 border border-border bg-background px-3 py-2.5 text-sm"
              />
              <button onClick={applyPromo} className="bg-ink text-background px-4 text-xs uppercase tracking-[0.16em]">
                Apply
              </button>
            </div>
            {applied > 0 && <div className="mt-2 text-xs text-clay">Promo applied · −{formatPrice(applied)}</div>}
          </div>

          <dl className="mt-6 space-y-2.5 text-sm">
            <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">Shipping</dt><dd>{shipping === 0 ? "Free" : formatPrice(shipping)}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">Tax (est.)</dt><dd>{formatPrice(tax)}</dd></div>
            {applied > 0 && <div className="flex justify-between text-clay"><dt>Discount</dt><dd>−{formatPrice(applied)}</dd></div>}
          </dl>
          <div className="mt-4 pt-4 border-t border-border flex justify-between font-medium">
            <span>Total</span><span>{formatPrice(total)}</span>
          </div>

          <Link
            to="/checkout"
            className="mt-6 block text-center bg-ink text-background py-4 text-xs uppercase tracking-[0.24em]"
          >
            Checkout
          </Link>
          <Link to="/shop" className="mt-3 block text-center text-xs uppercase tracking-[0.16em] text-muted-foreground link-underline">
            Continue shopping
          </Link>
        </aside>
      </div>
    </div>
  );
}

import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Checkout — ARO Atelier" }] }),
  component: CheckoutPage,
});

const schema = z.object({
  email: z.string().email("Enter a valid email"),
  firstName: z.string().min(1, "Required"),
  lastName: z.string().min(1, "Required"),
  address: z.string().min(3, "Required"),
  city: z.string().min(1, "Required"),
  postal: z.string().min(3, "Required"),
  country: z.string().min(2, "Required"),
  card: z.string().min(12, "Card number required").max(19),
  exp: z.string().min(4, "MM/YY"),
  cvc: z.string().min(3).max(4),
});

type FormData = z.infer<typeof schema>;

function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const navigate = useNavigate();
  const shipping = subtotal > 150 ? 0 : 15;
  const tax = Math.round(subtotal * 0.08);
  const total = subtotal + shipping + tax;

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { country: "United States" },
  });

  const onSubmit = async (_data: FormData) => {
    await new Promise((r) => setTimeout(r, 800));
    clear();
    toast.success("Order placed. Confirmation on the way.");
    navigate({ to: "/" });
  };

  if (items.length === 0) {
    return (
      <div className="container-x py-32 text-center">
        <h1 className="font-display text-4xl">Your cart is empty</h1>
      </div>
    );
  }

  return (
    <div className="container-x py-14 grid lg:grid-cols-[1fr_420px] gap-12">
      <div>
        <div className="eyebrow text-muted-foreground">Secure checkout</div>
        <h1 className="mt-2 font-display text-5xl">Checkout</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-10 space-y-10">
          <Section title="Contact">
            <Field label="Email" error={errors.email?.message}>
              <input {...register("email")} type="email" className="input" placeholder="you@example.com" />
            </Field>
          </Section>

          <Section title="Shipping address">
            <div className="grid grid-cols-2 gap-4">
              <Field label="First name" error={errors.firstName?.message}>
                <input {...register("firstName")} className="input" />
              </Field>
              <Field label="Last name" error={errors.lastName?.message}>
                <input {...register("lastName")} className="input" />
              </Field>
            </div>
            <Field label="Address" error={errors.address?.message}>
              <input {...register("address")} className="input" />
            </Field>
            <div className="grid grid-cols-3 gap-4">
              <Field label="City" error={errors.city?.message}>
                <input {...register("city")} className="input" />
              </Field>
              <Field label="Postal" error={errors.postal?.message}>
                <input {...register("postal")} className="input" />
              </Field>
              <Field label="Country" error={errors.country?.message}>
                <input {...register("country")} className="input" />
              </Field>
            </div>
          </Section>

          <Section title="Payment">
            <Field label="Card number" error={errors.card?.message}>
              <input {...register("card")} inputMode="numeric" placeholder="4242 4242 4242 4242" className="input" />
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Expiry" error={errors.exp?.message}>
                <input {...register("exp")} placeholder="MM/YY" className="input" />
              </Field>
              <Field label="CVC" error={errors.cvc?.message}>
                <input {...register("cvc")} placeholder="123" className="input" />
              </Field>
            </div>
          </Section>

          <button
            disabled={isSubmitting}
            className="w-full bg-ink text-background py-4 text-xs uppercase tracking-[0.24em] disabled:opacity-60"
          >
            {isSubmitting ? "Placing order…" : `Pay ${formatPrice(total)}`}
          </button>
        </form>
      </div>

      <aside className="bg-sand/60 p-8 h-fit lg:sticky lg:top-28">
        <div className="eyebrow text-muted-foreground">Summary</div>
        <ul className="mt-4 space-y-4">
          {items.map((i) => (
            <li key={i.id} className="flex gap-3">
              <div className="w-16 aspect-[3/4] bg-background overflow-hidden">
                <img src={i.product.thumbnail} alt="" className="h-full w-full object-cover" />
              </div>
              <div className="flex-1 text-sm">
                <div className="font-medium">{i.product.title}</div>
                <div className="text-xs text-muted-foreground">{i.color} · {i.size} · Qty {i.quantity}</div>
              </div>
              <div className="text-sm">{formatPrice((i.product.discountPrice ?? i.product.price) * i.quantity)}</div>
            </li>
          ))}
        </ul>

        <dl className="mt-6 pt-6 border-t border-border space-y-2 text-sm">
          <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
          <div className="flex justify-between"><dt className="text-muted-foreground">Shipping</dt><dd>{shipping === 0 ? "Free" : formatPrice(shipping)}</dd></div>
          <div className="flex justify-between"><dt className="text-muted-foreground">Tax</dt><dd>{formatPrice(tax)}</dd></div>
          <div className="flex justify-between font-medium pt-3 border-t border-border"><dt>Total</dt><dd>{formatPrice(total)}</dd></div>
        </dl>
      </aside>

      <style>{`.input{width:100%;background:transparent;border:1px solid var(--border);padding:.75rem;font-size:.875rem;outline:none}.input:focus{border-color:var(--ink)}`}</style>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="eyebrow text-muted-foreground mb-4">{title}</h2>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs text-muted-foreground">{label}</span>
      <div className="mt-1.5">{children}</div>
      {error && <span className="text-xs text-destructive mt-1 block">{error}</span>}
    </label>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — ARO Atelier" },
      { name: "description", content: "Reach the ARO Atelier client care team." },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="container-x py-20 grid md:grid-cols-2 gap-16">
      <div>
        <div className="eyebrow text-muted-foreground">Client care</div>
        <h1 className="mt-3 font-display text-5xl">Get in touch</h1>
        <p className="mt-4 text-muted-foreground max-w-md leading-relaxed">
          Our team is available Monday–Friday, 9am–6pm CET. Most enquiries are answered within one business day.
        </p>
        <dl className="mt-10 space-y-6 text-sm">
          <div><dt className="eyebrow text-muted-foreground">Email</dt><dd className="mt-1">care@aro-atelier.com</dd></div>
          <div><dt className="eyebrow text-muted-foreground">Phone</dt><dd className="mt-1">+45 32 00 44 12</dd></div>
          <div><dt className="eyebrow text-muted-foreground">Atelier</dt><dd className="mt-1">Bredgade 22, Copenhagen K</dd></div>
        </dl>
      </div>

      <form
        onSubmit={(e) => { e.preventDefault(); toast.success("Thank you — we'll be in touch."); }}
        className="space-y-5"
      >
        {["Name", "Email", "Subject"].map((l) => (
          <label key={l} className="block">
            <span className="text-xs text-muted-foreground">{l}</span>
            <input required className="mt-1.5 w-full bg-transparent border border-border px-3 py-2.5 text-sm outline-none focus:border-ink" />
          </label>
        ))}
        <label className="block">
          <span className="text-xs text-muted-foreground">Message</span>
          <textarea required rows={5} className="mt-1.5 w-full bg-transparent border border-border px-3 py-2.5 text-sm outline-none focus:border-ink" />
        </label>
        <button className="w-full bg-ink text-background py-3.5 text-xs uppercase tracking-[0.24em]">Send message</button>
      </form>
    </div>
  );
}

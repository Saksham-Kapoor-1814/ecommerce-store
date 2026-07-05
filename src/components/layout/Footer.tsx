import { Link } from "@tanstack/react-router";
import { Instagram, Twitter, Youtube } from "lucide-react";

const cols: { title: string; links: { label: string; to: string }[] }[] = [
  {
    title: "Shop",
    links: [
      { label: "Women", to: "/shop" },
      { label: "Men", to: "/shop" },
      { label: "Accessories", to: "/shop" },
      { label: "Sale", to: "/shop" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", to: "/about" },
      { label: "Contact", to: "/contact" },
      { label: "Journal", to: "/about" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Shipping", to: "/contact" },
      { label: "Returns", to: "/contact" },
      { label: "FAQ", to: "/contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-sand/60">
      <div className="container-x py-16 grid gap-12 md:grid-cols-4">
        <div>
          <Link to="/" className="font-display text-2xl tracking-tight">
            ARO<span className="text-clay">.</span>
          </Link>
          <p className="mt-4 text-sm text-muted-foreground max-w-xs leading-relaxed">
            Considered clothing, made in small runs from natural fibres.
          </p>
          <div className="mt-6 flex gap-3">
            <a href="#" aria-label="Instagram" className="p-2 border border-border rounded-full hover:bg-background transition">
              <Instagram className="h-4 w-4" />
            </a>
            <a href="#" aria-label="Twitter" className="p-2 border border-border rounded-full hover:bg-background transition">
              <Twitter className="h-4 w-4" />
            </a>
            <a href="#" aria-label="Youtube" className="p-2 border border-border rounded-full hover:bg-background transition">
              <Youtube className="h-4 w-4" />
            </a>
          </div>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <div className="eyebrow text-muted-foreground mb-4">{c.title}</div>
            <ul className="space-y-3 text-sm">
              {c.links.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="link-underline">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border">
        <div className="container-x flex flex-col md:flex-row items-center justify-between gap-3 py-6 text-xs text-muted-foreground">
          <span>© {new Date().getFullYear()} ARO Atelier. All rights reserved.</span>
          <span className="tracking-[0.16em] uppercase">Made with care</span>
        </div>
      </div>
    </footer>
  );
}

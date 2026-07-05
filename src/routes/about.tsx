import { createFileRoute } from "@tanstack/react-router";
import hero from "@/assets/hero.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — ARO Atelier" },
      { name: "description", content: "Our story: considered clothing, made in small runs from natural fibres." },
      { property: "og:title", content: "About — ARO Atelier" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div>
      <section className="container-x py-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <div className="eyebrow text-muted-foreground">Our story</div>
          <h1 className="mt-3 font-display text-5xl md:text-6xl leading-tight">
            Clothing that <em className="not-italic text-clay">stays.</em>
          </h1>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            ARO began in a small studio in Copenhagen with a single idea: fewer, better pieces,
            made from the finest natural fibres and finished by hand. We work with a small network
            of family-run ateliers across Europe, keeping every run short and every detail intentional.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            No trends, no seasons — just a wardrobe that quietly earns its place.
          </p>
        </div>
        <div className="aspect-[4/5] overflow-hidden">
          <img src={hero} alt="" className="h-full w-full object-cover" />
        </div>
      </section>

      <section className="bg-sand/60">
        <div className="container-x py-20 grid md:grid-cols-3 gap-10">
          {[
            { n: "01", t: "Natural fibres", d: "Cashmere, silk, linen, wool. Sourced traceably, always." },
            { n: "02", t: "Small runs", d: "Nothing over-produced. Everything considered." },
            { n: "03", t: "Kept for years", d: "Repair, alteration, and care support for every piece." },
          ].map((c) => (
            <div key={c.n}>
              <div className="font-display text-4xl text-clay">{c.n}</div>
              <div className="mt-3 font-display text-2xl">{c.t}</div>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{c.d}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

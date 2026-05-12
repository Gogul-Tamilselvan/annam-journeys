import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import temple from "@/assets/pkg-temple.jpg";
import ooty from "@/assets/pkg-ooty.jpg";
import kodai from "@/assets/pkg-kodai.jpg";
import chennai from "@/assets/pkg-chennai.jpg";
import pondy from "@/assets/pkg-pondy.jpg";
import family from "@/assets/pkg-family.jpg";

const packages = [
  { img: temple, title: "Tamil Nadu Temple Tour", tag: "Pilgrimage", desc: "Madurai · Rameshwaram · Trichy · Thanjavur" },
  { img: ooty, title: "Ooty Hill Escape", tag: "Hill station", desc: "Tea gardens, Doddabetta peak & Coonoor heritage" },
  { img: kodai, title: "Kodaikanal Getaway", tag: "Hill station", desc: "Lake boating, pine forests & Coaker's Walk" },
  { img: chennai, title: "Chennai City Tour", tag: "Local", desc: "Marina · Mylapore · Fort St George · Mahabalipuram" },
  { img: pondy, title: "Pondicherry Weekend", tag: "Coastal", desc: "French quarter, Auroville & beach promenade" },
  { img: family, title: "Custom Family Package", tag: "Tailored", desc: "Built around your dates, route and group size" },
];

export function Packages({ compact = false }: { compact?: boolean }) {
  const list = compact ? packages.slice(0, 6) : packages;
  return (
    <section className="relative bg-gradient-light py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Tour Packages"
          title="Curated journeys across Tamil Nadu."
          subtitle="Custom packages available based on customer needs — share your dates and group size and we'll design the route."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <article key={p.title} className="group relative overflow-hidden rounded-3xl shadow-card transition hover:-translate-y-1 hover:shadow-glow">
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img src={p.img} alt={p.title} loading="lazy" width={1024} height={1280} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <span className="inline-flex rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider backdrop-blur">{p.tag}</span>
                <h3 className="mt-3 font-display text-xl font-bold">{p.title}</h3>
                <p className="mt-1 text-sm text-white/80">{p.desc}</p>
                <Link
                  to="/contact"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan transition group-hover:gap-2.5"
                >
                  Enquire now <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

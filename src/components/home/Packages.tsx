import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import temple from "@/assets/pkg-temple.jpg";
import ooty from "@/assets/pkg-ooty.jpg";
import kodai from "@/assets/pkg-kodai.jpg";
import chennai from "@/assets/pkg-chennai.jpg";
import pondy from "@/assets/pkg-pondy.jpg";
import family from "@/assets/pkg-family.jpg";

const packages = [
  { img: temple, title: "Tamil Nadu Temple Tour", tag: "Pilgrimage",   desc: "Madurai · Rameshwaram · Trichy · Thanjavur", duration: "3–5 days" },
  { img: ooty,   title: "Ooty Hill Escape",       tag: "Hill station", desc: "Tea gardens, Doddabetta peak & Coonoor heritage", duration: "2–3 days" },
  { img: kodai,  title: "Kodaikanal Getaway",     tag: "Hill station", desc: "Lake boating, pine forests & Coaker's Walk", duration: "2–3 days" },
  { img: chennai,title: "Chennai City Tour",      tag: "Local",        desc: "Marina · Mylapore · Fort St George · Mahabalipuram", duration: "1 day" },
  { img: pondy,  title: "Pondicherry Weekend",    tag: "Coastal",      desc: "French quarter, Auroville & beach promenade", duration: "2 days" },
  { img: family, title: "Custom Family Package",  tag: "Tailored",     desc: "Built around your dates, route and group size", duration: "Flexible" },
];

export function Packages({ compact = false }: { compact?: boolean }) {
  const list = compact ? packages.slice(0, 6) : packages;
  return (
    <section className="relative bg-gradient-light py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Tour Packages"
          title="Curated journeys across Tamil Nadu."
          subtitle="Custom packages available based on customer needs — share your dates and group size and we'll design the route."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <article
              key={p.title}
              className="group relative overflow-hidden rounded-2xl shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-glow"
            >
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  width={1024}
                  height={1280}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/50 to-transparent" />

              {/* Content */}
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <div className="flex items-center gap-2">
                  <span className="inline-flex rounded-full bg-white/15 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider backdrop-blur-sm">
                    {p.tag}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[9px] font-medium backdrop-blur-sm">
                    <Clock className="size-2.5" /> {p.duration}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold leading-tight">{p.title}</h3>
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-white/75">
                  <MapPin className="size-3 shrink-0" /> {p.desc}
                </p>
                <Link
                  to="/contact"
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-white hover:text-navy"
                >
                  Enquire now <ArrowUpRight className="size-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

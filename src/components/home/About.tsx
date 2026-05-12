import { Link } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import aboutImg from "@/assets/about-team.jpg";
import { SectionHeading } from "@/components/ui/SectionHeading";

const stats = [
  { k: "12+", v: "Years experience" },
  { k: "20+", v: "Vehicles" },
  { k: "500+", v: "Trips / year" },
  { k: "98%", v: "Repeat clients" },
];

const points = [
  "Well-maintained AC & non-AC fleet",
  "Trained, courteous Tamil Nadu drivers",
  "Transparent pricing — no hidden charges",
  "24/7 on-trip customer support",
];

export function About({ withCta = false }: { withCta?: boolean }) {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
        <div className="relative">
          <div className="absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-tr from-sky/40 to-cyan/30 blur-2xl" />
          <div className="overflow-hidden rounded-[2rem] shadow-soft">
            <img src={aboutImg} alt="Sree Annam Travels driver welcoming a family" loading="lazy" width={1280} height={960} className="h-full w-full object-cover" />
          </div>
          <div className="absolute -bottom-6 -right-4 hidden rounded-2xl bg-white p-4 shadow-glow ring-1 ring-border md:block">
            <div className="text-[11px] uppercase tracking-wider text-ocean">Since 2013</div>
            <div className="font-display text-lg font-bold text-navy">Tamil Nadu's <br />trusted travel partner</div>
          </div>
        </div>

        <div>
          <SectionHeading
            align="left"
            eyebrow="About Sree Annam"
            title="Premium journeys, designed around your comfort."
            subtitle="From Chennai city rides to Ooty hill escapes and temple pilgrimages, our fleet and team make every kilometre safe, comfortable and memorable."
          />

          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-2 text-sm text-charcoal">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-ocean" />
                {p}
              </li>
            ))}
          </ul>

          <div className="mt-8 grid grid-cols-4 gap-3">
            {stats.map((s) => (
              <div key={s.v} className="rounded-2xl border border-border bg-white p-3.5 text-center shadow-card">
                <div className="font-display text-xl font-bold text-navy md:text-2xl">{s.k}</div>
                <div className="mt-0.5 text-[10px] uppercase tracking-wider text-muted-foreground">{s.v}</div>
              </div>
            ))}
          </div>

          {withCta && (
            <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white transition hover:bg-charcoal">
              Plan my trip
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

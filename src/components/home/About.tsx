import { Link } from "@tanstack/react-router";
import { CheckCircle2, Award, Users, Route, ThumbsUp } from "lucide-react";
import aboutImg from "@/assets/about-team.jpg";
import { SectionHeading } from "@/components/ui/SectionHeading";

const stats = [
  { icon: Award,    k: "12+",  v: "Years experience" },
  { icon: Route,    k: "20+",  v: "Vehicles in fleet" },
  { icon: Users,    k: "500+", v: "Trips per year" },
  { icon: ThumbsUp, k: "98%",  v: "Repeat clients" },
];

const points = [
  "Well-maintained AC & non-AC fleet",
  "Trained, courteous Tamil Nadu drivers",
  "Transparent pricing — no hidden charges",
  "24/7 on-trip customer support",
];

export function About({ withCta = false }: { withCta?: boolean }) {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
        {/* Image column */}
        <div className="relative">
          {/* Decorative glow */}
          <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-sky/30 to-cyan/20 blur-3xl" />

          <div className="overflow-hidden rounded-[2rem] shadow-soft ring-1 ring-border/40">
            <img
              src={aboutImg}
              alt="Sree Annam Travels driver welcoming a family"
              loading="lazy"
              width={1280}
              height={960}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Floating badge */}
          <div className="absolute -bottom-6 -right-4 hidden rounded-2xl bg-white px-5 py-4 shadow-glow ring-1 ring-border/50 md:block">
            <div className="text-[10px] font-bold uppercase tracking-wider text-ocean">Since 2013</div>
            <div className="mt-0.5 font-display text-base font-bold leading-tight text-navy">
              Tamil Nadu's<br />trusted travel partner
            </div>
          </div>

          {/* Gold accent line */}
          <div className="absolute -left-3 top-8 hidden h-24 w-1.5 rounded-full bg-gradient-gold shadow-gold md:block" />
        </div>

        {/* Content column */}
        <div>
          <SectionHeading
            align="left"
            eyebrow="About Sree Annam"
            title="Premium journeys, designed around your comfort."
            subtitle="From Chennai city rides to Ooty hill escapes and temple pilgrimages — our fleet and team make every kilometre safe, comfortable and memorable."
          />

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-2.5 text-sm text-charcoal">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-ocean" />
                {p}
              </li>
            ))}
          </ul>

          {/* Stats */}
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map(({ icon: Icon, k, v }) => (
              <div key={v} className="group rounded-2xl border border-border bg-white p-4 text-center shadow-card transition hover:shadow-glow hover:-translate-y-0.5">
                <div className="mx-auto mb-2 inline-flex size-9 items-center justify-center rounded-xl bg-ocean/8 text-ocean">
                  <Icon className="size-4" />
                </div>
                <div className="font-display text-xl font-bold text-navy md:text-2xl">{k}</div>
                <div className="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">{v}</div>
              </div>
            ))}
          </div>

          {withCta && (
            <Link
              to="/contact"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-charcoal hover:shadow-soft"
            >
              Plan my trip →
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

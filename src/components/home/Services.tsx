import {
  Briefcase, GraduationCap, Heart, PartyPopper, School, Users,
  MapPin, Building2, Landmark, Compass,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const services = [
  { icon: Briefcase, title: "Corporate Tours", desc: "Offsites, conferences and team outings with reliable scheduling." },
  { icon: GraduationCap, title: "College IV Trips", desc: "Industrial visits and educational tours across South India." },
  { icon: Heart, title: "Wedding Trips", desc: "Decorated wedding coaches for guests and bridal party transport." },
  { icon: PartyPopper, title: "Event Trips", desc: "Concerts, functions and group celebrations — door to door." },
  { icon: School, title: "School Trips", desc: "Safe and supervised school excursions with trained drivers." },
  { icon: Users, title: "Family Tours", desc: "Spacious vehicles for memorable multi-generation getaways." },
  { icon: MapPin, title: "Outstation Trips", desc: "Multi-day journeys to Kerala, Karnataka and beyond." },
  { icon: Building2, title: "Local Chennai Trips", desc: "City sightseeing, airport transfers and full-day rentals." },
  { icon: Landmark, title: "Temple Tours", desc: "Curated darshan circuits — Madurai, Rameshwaram, Tirupati & more." },
  { icon: Compass, title: "Tourist Packages", desc: "Ooty, Kodaikanal, Pondicherry — flexible itineraries on request." },
];

export function Services({ compact = false }: { compact?: boolean }) {
  const list = compact ? services.slice(0, 6) : services;
  return (
    <section className="relative bg-gradient-light py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Our Services"
          title="Every kind of journey, expertly handled."
          subtitle="Package details are tailored to your group size, route and dates. Tell us what you need and we'll build it."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="group relative overflow-hidden rounded-3xl border border-white/60 bg-white/70 p-6 shadow-card backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-glow"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full opacity-0 blur-3xl transition group-hover:opacity-60"
                style={{ background: "var(--cyan)" }}
              />
              <div className="relative">
                <div className="inline-flex size-12 items-center justify-center rounded-2xl bg-gradient-ocean text-white shadow-glow">
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-navy">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-muted-foreground">
          Package details will be provided based on customer requirements.
        </p>
      </div>
    </section>
  );
}

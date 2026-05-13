import { Snowflake, Users, Wifi, ShieldCheck, ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { SectionHeading } from "@/components/ui/SectionHeading";
import busMini from "@/assets/bus-mini.jpg";
import busAc from "@/assets/bus-ac-luxury.jpg";
import busTempo from "@/assets/bus-tempo.jpg";
import busTourist from "@/assets/bus-tourist.jpg";

const buses = [
  {
    img: busTempo,
    name: "Tempo Traveller",
    capacity: "12 / 17 seater",
    type: "AC",
    color: "from-blue-600 to-cyan-500",
    features: ["Push-back seats", "LED lighting", "Music system"],
  },
  {
    img: busMini,
    name: "Mini Coach",
    capacity: "20 / 25 seater",
    type: "AC / Non-AC",
    color: "from-indigo-600 to-blue-500",
    features: ["Spacious cabin", "Luggage rack", "First aid"],
  },
  {
    img: busAc,
    name: "AC Luxury Bus",
    capacity: "35 / 40 seater",
    type: "AC",
    color: "from-ocean to-sky",
    features: ["Reclining seats", "Charging ports", "Premium interiors"],
  },
  {
    img: busTourist,
    name: "Tourist Coach",
    capacity: "45 / 49 seater",
    type: "AC / Non-AC",
    color: "from-navy to-ocean",
    features: ["Large windows", "Onboard mic", "GPS tracked"],
  },
];

const FEATURE_ICONS = [Snowflake, Wifi, ShieldCheck];

export function BusTypes({ compact = false }: { compact?: boolean }) {
  const list = compact ? buses.slice(0, 4) : buses;

  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Our Fleet"
          title="Comfortable buses for every group size."
          subtitle="From premium tempo travellers to 49-seater tourist coaches — all maintained to the highest standards."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {list.map((b) => (
            <div
              key={b.name}
              className="group relative flex flex-col overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-border/60 transition-all duration-300 hover:-translate-y-2 hover:shadow-glow hover:ring-ocean/20"
            >
              {/* Image with gradient overlay */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={b.img}
                  alt={b.name}
                  loading="lazy"
                  width={1024}
                  height={768}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Dark gradient at bottom of image */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                {/* Type badge — sits on image */}
                <span className="absolute right-3 top-3 rounded-full bg-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur-md ring-1 ring-white/20">
                  {b.type}
                </span>

                {/* Name + capacity over image bottom */}
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <h3 className="font-display text-lg font-bold leading-tight text-white drop-shadow">
                    {b.name}
                  </h3>
                  <div className="mt-1 flex items-center gap-1.5 text-xs text-white/80">
                    <Users className="size-3.5" />
                    {b.capacity}
                  </div>
                </div>
              </div>

              {/* Card body */}
              <div className="flex flex-1 flex-col p-5">
                {/* Colored accent bar */}
                <div className={`h-1 w-12 rounded-full bg-gradient-to-r ${b.color} mb-4`} />

                {/* Features */}
                <ul className="flex-1 space-y-2.5">
                  {b.features.map((f, i) => {
                    const Icon = FEATURE_ICONS[i] ?? ShieldCheck;
                    return (
                      <li key={f} className="flex items-center gap-2.5 text-sm text-charcoal">
                        <span className="flex size-6 shrink-0 items-center justify-center rounded-lg bg-ocean/8">
                          <Icon className="size-3.5 text-ocean" />
                        </span>
                        {f}
                      </li>
                    );
                  })}
                </ul>

                {/* CTA */}
                <Link
                  to="/contact"
                  className="group/btn mt-5 flex items-center justify-between rounded-2xl bg-navy px-4 py-3 text-sm font-semibold text-white transition hover:bg-ocean"
                >
                  <span>Book this vehicle</span>
                  <span className="flex size-7 items-center justify-center rounded-xl bg-white/15 transition group-hover/btn:bg-white/25">
                    <ArrowRight className="size-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                  </span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

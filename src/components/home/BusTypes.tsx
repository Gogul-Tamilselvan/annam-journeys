import { Snowflake, Users, Wifi, ShieldCheck, ArrowRight } from "lucide-react";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface VehicleItem {
  id: string;
  name: string;
  slug: string;
  capacity: number;
  status: string;
  features?: string[];
  specs?: Record<string, string>;
  image_url?: string | null;
}

const FEATURE_ICONS = [Snowflake, Wifi, ShieldCheck];

export function BusTypes({ compact = false, vehicles = [] }: { compact?: boolean; vehicles?: VehicleItem[] }) {
  const list = compact ? vehicles.slice(0, 4) : vehicles;

  return (
    <section className="relative bg-gradient-light-cool py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Our Fleet"
          title="Comfortable buses for every group size."
          subtitle="From premium tempo travellers to 49-seater tourist coaches — all maintained to the highest standards."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {list.map((b) => (
            <Link
              key={b.id}
              href={`/bus-types/${b.slug}`}
              className="group relative flex flex-col overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-border/60 transition-all duration-300 hover:-translate-y-2 hover:shadow-glow hover:ring-ocean/20"
            >
              {/* Image with gradient overlay */}
              <div className="relative h-52 overflow-hidden bg-secondary">
                {b.image_url && (
                  <img
                    src={b.image_url}
                    alt={b.name}
                    loading="lazy"
                    width={1024}
                    height={768}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                )}
                {/* Dark gradient at bottom of image */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                {/* Type badge */}
                <span className="absolute right-3 top-3 rounded-full bg-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur-md ring-1 ring-white/20">
                  AC / Non-AC
                </span>

                {/* Name + capacity over image bottom */}
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <h3 className="font-display text-lg font-bold leading-tight text-white drop-shadow">
                    {b.name}
                  </h3>
                  <div className="mt-1 flex items-center gap-1.5 text-xs text-white/80">
                    <Users className="size-3.5" />
                    {b.capacity} seats
                  </div>
                </div>
              </div>

              {/* Card body */}
              <div className="flex flex-1 flex-col p-5">
                {/* Colored accent bar */}
                <div className="h-1 w-12 rounded-full bg-gradient-to-r from-ocean to-cyan mb-4" />

                {/* Features */}
                <ul className="flex-1 space-y-2.5">
                  {(b.features || []).slice(0, 3).map((f, i) => {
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
                <div className="group/btn mt-5 flex items-center justify-between rounded-2xl bg-navy px-4 py-3 text-sm font-semibold text-white transition hover:bg-ocean">
                  <span>View Details</span>
                  <span className="flex size-7 items-center justify-center rounded-xl bg-white/15 transition group-hover/btn:bg-white/25">
                    <ArrowRight className="size-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {list.length === 0 && (
          <p className="mt-14 text-center text-muted-foreground">
            Fleet information coming soon.
          </p>
        )}
      </div>
    </section>
  );
}

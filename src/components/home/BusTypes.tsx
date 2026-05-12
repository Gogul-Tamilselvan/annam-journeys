import { Snowflake, Users, Wifi, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import busMini from "@/assets/bus-mini.jpg";
import busAc from "@/assets/bus-ac-luxury.jpg";
import busTempo from "@/assets/bus-tempo.jpg";
import busTourist from "@/assets/bus-tourist.jpg";

const buses = [
  {
    img: busTempo, name: "Tempo Traveller", capacity: "12 / 17 seater",
    type: "AC", features: ["Push-back seats", "LED lighting", "Music system"],
  },
  {
    img: busMini, name: "Mini Coach", capacity: "20 / 25 seater",
    type: "AC / Non-AC", features: ["Spacious cabin", "Luggage rack", "First aid"],
  },
  {
    img: busAc, name: "AC Luxury Bus", capacity: "35 / 40 seater",
    type: "AC", features: ["Reclining seats", "Charging ports", "Premium interiors"],
  },
  {
    img: busTourist, name: "Tourist Coach", capacity: "45 / 49 seater",
    type: "AC / Non-AC", features: ["Large windows", "Onboard mic", "GPS tracked"],
  },
];

export function BusTypes({ compact = false }: { compact?: boolean }) {
  const list = compact ? buses.slice(0, 4) : buses;
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Our Fleet"
          title="Comfortable buses for every group size."
          subtitle="From premium tempo travellers to 49-seater tourist coaches — all maintained to the highest standards."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {list.map((b) => (
            <div key={b.name} className="group overflow-hidden rounded-3xl border border-border bg-card shadow-card transition hover:-translate-y-1 hover:shadow-glow">
              <div className="aspect-[4/3] overflow-hidden bg-secondary">
                <img src={b.img} alt={b.name} loading="lazy" width={1024} height={768} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-bold text-navy">{b.name}</h3>
                  <span className="rounded-full bg-ocean/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-ocean">{b.type}</span>
                </div>
                <div className="mt-1.5 flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Users className="size-4" /> {b.capacity}
                </div>
                <ul className="mt-4 space-y-1.5 text-sm">
                  {b.features.map((f, i) => (
                    <li key={f} className="flex items-center gap-2 text-charcoal">
                      {[Snowflake, Wifi, ShieldCheck][i] ? (
                        // pick icon by index but fall back
                        (() => {
                          const Icon = [Snowflake, Wifi, ShieldCheck][i] || ShieldCheck;
                          return <Icon className="size-3.5 text-ocean" />;
                        })()
                      ) : (
                        <ShieldCheck className="size-3.5 text-ocean" />
                      )}
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Check, Info } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface TariffItem {
  id: string;
  vehicle: string;
  ac: string;
  non_ac: string;
}

const TARIFF_INCLUSIONS = [
  "Vehicle insurance & permits",
  "Fuel as per actual run",
];

const TARIFF_EXCLUSIONS = [
  "Toll gate & Parking (Separate charges on actuals)",
  "Driver Bata: ₹1500 / day",
  "Hill Charge: ₹3000",
  "Permit: ₹3000 (if applicable)",
];

export function Tariff({ tariffs = [] }: { tariffs?: TariffItem[] }) {
  return (
    <section className="relative bg-gradient-light-alt py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Indicative Tariff"
          title="Transparent, kilometre-based pricing."
          subtitle="Indicative rates — final tariff varies with route, dates and season. Share your trip details for a tailored quote."
        />

        <div className="mt-12 overflow-hidden rounded-2xl border border-border bg-white shadow-card">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-secondary">
                  <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-navy">
                    Vehicle
                  </th>
                  <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-navy">
                    AC Rate
                  </th>
                  <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-navy">
                    Non-AC Rate
                  </th>
                </tr>
              </thead>
              <tbody>
                {tariffs.map((r) => (
                  <tr key={r.id} className="border-t border-border transition hover:bg-secondary/50">
                    <td className="px-5 py-4 font-semibold text-navy">{r.vehicle}</td>
                    <td className="px-5 py-4 font-medium text-charcoal">{r.ac}</td>
                    <td className="px-5 py-4 font-medium text-charcoal">{r.non_ac}</td>
                  </tr>
                ))}
                {tariffs.length === 0 && (
                  <tr>
                    <td colSpan={3} className="px-5 py-8 text-center text-muted-foreground">
                      Pricing information coming soon.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Inclusions + note */}
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          <div className="rounded-2xl border border-border bg-white p-5 shadow-card">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-ocean">
              What&apos;s included
            </p>
            <ul className="space-y-2">
              {TARIFF_INCLUSIONS.map((i) => (
                <li key={i} className="flex items-center gap-2.5 text-sm text-charcoal">
                  <Check className="size-4 shrink-0 text-ocean" /> {i}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-white p-5 shadow-card">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-red-500">
              What&apos;s excluded
            </p>
            <ul className="space-y-2">
              {TARIFF_EXCLUSIONS.map((i) => (
                <li key={i} className="flex items-center gap-2.5 text-sm text-charcoal">
                  <div className="mt-0.5 size-1.5 shrink-0 rounded-full bg-red-400" /> {i}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-center gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5">
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 size-4 shrink-0 text-amber-600" />
              <p className="text-sm leading-relaxed text-amber-800">
                Rates are indicative and may vary based on route, season and vehicle availability.
                Contact us for a precise quote tailored to your trip.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

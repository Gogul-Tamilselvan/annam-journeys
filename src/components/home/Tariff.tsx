import { Check, Info } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const rows = [
  { vehicle: "Tempo Traveller (12+1)", ac: "AC",         local: "₹22 / km", outstation: "₹24 / km", driver: "₹500 / day" },
  { vehicle: "Tempo Traveller (17+1)", ac: "AC",         local: "₹26 / km", outstation: "₹28 / km", driver: "₹500 / day" },
  { vehicle: "Mini Coach (20–25)",     ac: "Non-AC",     local: "₹32 / km", outstation: "₹34 / km", driver: "₹600 / day" },
  { vehicle: "Mini Coach (20–25)",     ac: "AC",         local: "₹38 / km", outstation: "₹40 / km", driver: "₹700 / day" },
  { vehicle: "Tourist Bus (35–40)",    ac: "AC Luxury",  local: "₹50 / km", outstation: "₹54 / km", driver: "₹800 / day" },
  { vehicle: "Tourist Bus (45–49)",    ac: "AC Luxury",  local: "₹58 / km", outstation: "₹62 / km", driver: "₹900 / day" },
];

const inclusions = [
  "Driver bata as listed",
  "Vehicle insurance & permits",
  "Fuel as per actual run",
  "Toll / parking on actuals",
];

export function Tariff() {
  return (
    <section className="relative py-24 md:py-32">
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
                  <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-navy">Vehicle</th>
                  <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-navy">Type</th>
                  <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-navy">Local (Chennai)</th>
                  <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-navy">Outstation</th>
                  <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-navy">Driver Bata</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.vehicle + r.ac} className="border-t border-border transition hover:bg-secondary/50">
                    <td className="px-5 py-4 font-semibold text-navy">{r.vehicle}</td>
                    <td className="px-5 py-4">
                      <span className="rounded-full bg-ocean/8 px-2.5 py-1 text-[11px] font-semibold text-ocean">
                        {r.ac}
                      </span>
                    </td>
                    <td className="px-5 py-4 font-medium text-charcoal">{r.local}</td>
                    <td className="px-5 py-4 font-medium text-charcoal">{r.outstation}</td>
                    <td className="px-5 py-4 text-muted-foreground">{r.driver}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Inclusions + note */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-white p-5 shadow-card">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-ocean">What's included</p>
            <ul className="space-y-2">
              {inclusions.map((i) => (
                <li key={i} className="flex items-center gap-2.5 text-sm text-charcoal">
                  <Check className="size-4 shrink-0 text-ocean" /> {i}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5">
            <Info className="mt-0.5 size-4 shrink-0 text-amber-600" />
            <p className="text-sm leading-relaxed text-amber-800">
              Rates are indicative and may vary based on route, season and vehicle availability.
              Contact us for a precise quote tailored to your trip.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

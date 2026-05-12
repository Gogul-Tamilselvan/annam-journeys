import { Check } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const rows = [
  { vehicle: "Tempo Traveller (12+1)", ac: "AC", local: "₹22 / km", outstation: "₹24 / km", driver: "₹500 / day" },
  { vehicle: "Tempo Traveller (17+1)", ac: "AC", local: "₹26 / km", outstation: "₹28 / km", driver: "₹500 / day" },
  { vehicle: "Mini Coach (20–25)", ac: "Non-AC", local: "₹32 / km", outstation: "₹34 / km", driver: "₹600 / day" },
  { vehicle: "Mini Coach (20–25)", ac: "AC", local: "₹38 / km", outstation: "₹40 / km", driver: "₹700 / day" },
  { vehicle: "Tourist Bus (35–40)", ac: "AC Luxury", local: "₹50 / km", outstation: "₹54 / km", driver: "₹800 / day" },
  { vehicle: "Tourist Bus (45–49)", ac: "AC Luxury", local: "₹58 / km", outstation: "₹62 / km", driver: "₹900 / day" },
];

const inclusions = [
  "Driver bata as listed",
  "Vehicle insurance & permits",
  "Fuel as per actual run",
  "Toll / parking on actuals",
];

export function Tariff() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Indicative Tariff"
          title="Transparent, kilometre-based pricing."
          subtitle="Indicative rates — final tariff varies with route, dates and season. Share your trip details for a tailored quote."
        />

        <div className="mt-12 overflow-hidden rounded-3xl border border-border bg-card shadow-card">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-secondary text-xs uppercase tracking-wider text-navy">
                <tr>
                  <th className="px-5 py-4 font-semibold">Vehicle</th>
                  <th className="px-5 py-4 font-semibold">Type</th>
                  <th className="px-5 py-4 font-semibold">Local (Chennai)</th>
                  <th className="px-5 py-4 font-semibold">Outstation</th>
                  <th className="px-5 py-4 font-semibold">Driver Bata</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i} className="border-t border-border">
                    <td className="px-5 py-4 font-medium text-navy">{r.vehicle}</td>
                    <td className="px-5 py-4 text-muted-foreground">{r.ac}</td>
                    <td className="px-5 py-4">{r.local}</td>
                    <td className="px-5 py-4">{r.outstation}</td>
                    <td className="px-5 py-4">{r.driver}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 grid gap-3 rounded-3xl bg-gradient-light p-6 sm:grid-cols-2">
          {inclusions.map((i) => (
            <div key={i} className="flex items-center gap-2 text-sm text-charcoal">
              <Check className="size-4 text-ocean" /> {i}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

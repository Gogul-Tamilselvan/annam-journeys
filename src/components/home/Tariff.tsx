import { Check, Info } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TARIFF_DATA, TARIFF_INCLUSIONS } from "@/lib/data";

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
                {TARIFF_DATA.map((r) => (
                  <tr key={r.id} className="border-t border-border transition hover:bg-secondary/50">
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
              {TARIFF_INCLUSIONS.map((i) => (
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

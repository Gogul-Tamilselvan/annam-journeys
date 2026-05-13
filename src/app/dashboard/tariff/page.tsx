import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { 
  Plus, 
  Search, 
  Edit2, 
  Trash2,
  BadgeIndianRupee
} from "lucide-react";
import Link from "next/link";
import { TARIFF_DATA } from "@/lib/data";

export const metadata = {
  title: "Manage Tariff | Sree Annam Travels",
};

export default function TariffDashboardPage() {
  return (
    <>
      <DashboardHeader title="Pricing Management" />
      <main className="p-8">
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Search vehicles..." 
                className="h-11 w-80 rounded-xl border border-border bg-white pl-10 pr-4 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
              />
            </div>
            <Link 
              href="/dashboard/tariff/new"
              className="inline-flex items-center gap-2 rounded-xl bg-navy px-5 py-2.5 text-sm font-bold text-white shadow-soft transition hover:bg-ocean"
            >
              <Plus className="size-4" /> Add New Rate
            </Link>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-card">
            <table className="w-full text-left text-sm">
              <thead className="bg-secondary/50 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-6 py-4">Vehicle</th>
                  <th className="px-6 py-4">Type</th>
                  <th className="px-6 py-4">Local</th>
                  <th className="px-6 py-4">Outstation</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {TARIFF_DATA.map((t) => (
                  <tr key={t.id} className="group transition hover:bg-secondary/20">
                    <td className="px-6 py-4 font-bold text-navy">{t.vehicle}</td>
                    <td className="px-6 py-4">
                      <span className="rounded-full bg-ocean/8 px-2.5 py-1 text-[10px] font-bold text-ocean uppercase">
                        {t.ac}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-medium text-charcoal">{t.local}</td>
                    <td className="px-6 py-4 font-medium text-charcoal">{t.outstation}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link 
                          href={`/dashboard/tariff/${t.id}/edit`}
                          className="flex size-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition hover:bg-secondary hover:text-ocean"
                        >
                          <Edit2 className="size-4" />
                        </Link>
                        <button className="flex size-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive">
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </>
  );
}

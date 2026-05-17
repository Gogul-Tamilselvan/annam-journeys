import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import {
  Plus,
  Search,
  Edit2,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import Link from "next/link";
import { getServices } from "@/lib/actions/services";
import { ServiceDeleteButton } from "./ServiceDeleteButton";

export const metadata = {
  title: "Manage Services | Sree Annam Travels",
};

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <>
      <DashboardHeader title="Manage Services" />
      <main className="p-4 md:p-6 lg:p-8">
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search services..."
                className="h-11 w-full sm:w-80 rounded-xl border border-border bg-white pl-10 pr-4 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
              />
            </div>
            <Link
              href="/dashboard/services/new"
              className="inline-flex items-center gap-2 rounded-xl bg-navy px-5 py-2.5 text-sm font-bold text-white shadow-soft transition hover:bg-ocean"
            >
              <Plus className="size-4" /> Add Service
            </Link>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-card">
            <table className="w-full text-left text-sm">
              <thead className="bg-secondary/50 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-6 py-4">Service Name</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {services.map((s) => (
                  <tr key={s.id} className="group transition hover:bg-secondary/20">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex size-9 items-center justify-center rounded-lg bg-secondary text-lg">
                          {s.icon}
                        </div>
                        <span className="font-bold text-navy">{s.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
                          s.status === "Active"
                            ? "bg-emerald-50 text-emerald-600"
                            : "bg-destructive/10 text-destructive"
                        }`}
                      >
                        {s.status === "Active" ? (
                          <CheckCircle2 className="size-3" />
                        ) : (
                          <XCircle className="size-3" />
                        )}
                        {s.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/dashboard/services/${s.id}/edit`}
                          className="flex size-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition hover:bg-secondary hover:text-ocean"
                        >
                          <Edit2 className="size-4" />
                        </Link>
                        <ServiceDeleteButton id={s.id} />
                      </div>
                    </td>
                  </tr>
                ))}
                {services.length === 0 && (
                  <tr>
                    <td colSpan={3} className="px-6 py-12 text-center text-muted-foreground">
                      No services found. Add your first service.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </>
  );
}

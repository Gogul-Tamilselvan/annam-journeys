import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import {
  Plus,
  Search,
  Car,
  Users,
  ShieldCheck,
  Fuel,
  AlertCircle,
  Edit2,
} from "lucide-react";
import Link from "next/link";
import { getVehicles } from "@/lib/actions/vehicles";
import { VehicleDeleteButton } from "./VehicleDeleteButton";

export const metadata = {
  title: "Manage Vehicles | Sree Annam Travels",
};

export default async function VehiclesPage() {
  const vehicles = await getVehicles();

  return (
    <>
      <DashboardHeader title="Fleet Management" />
      <main className="p-4 md:p-6 lg:p-8">
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search fleet..."
                  className="h-11 w-full sm:w-80 rounded-xl border border-border bg-white pl-10 pr-4 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
                />
              </div>
            </div>
            <Link
              href="/dashboard/vehicles/new"
              className="inline-flex items-center gap-2 rounded-xl bg-navy px-5 py-2.5 text-sm font-bold text-white shadow-soft transition hover:bg-ocean"
            >
              <Plus className="size-4" /> Add Vehicle
            </Link>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-card">
            <table className="w-full text-left text-sm">
              <thead className="bg-secondary/50 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-6 py-4">Vehicle Details</th>
                  <th className="px-6 py-4">Capacity</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {vehicles.map((v) => (
                  <tr key={v.id} className="group transition hover:bg-secondary/20">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex size-10 items-center justify-center rounded-xl bg-navy text-white shadow-sm">
                          <Car className="size-5" />
                        </div>
                        <div>
                          <div className="font-bold text-navy">{v.name}</div>
                          <div className="text-[10px] font-mono font-bold text-muted-foreground uppercase tracking-widest">
                            {v.plate}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5 font-medium text-charcoal">
                        <Users className="size-4 text-ocean" /> {v.capacity} seats
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
                          v.status === "Available"
                            ? "bg-emerald-50 text-emerald-600"
                            : v.status === "On Trip"
                              ? "bg-blue-50 text-blue-600"
                              : "bg-destructive/10 text-destructive"
                        }`}
                      >
                        {v.status === "Available" ? (
                          <ShieldCheck className="size-3" />
                        ) : v.status === "On Trip" ? (
                          <Fuel className="size-3" />
                        ) : (
                          <AlertCircle className="size-3" />
                        )}
                        {v.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/dashboard/vehicles/${v.id}/edit`}
                          className="flex size-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition hover:bg-secondary hover:text-ocean"
                        >
                          <Edit2 className="size-4" />
                        </Link>
                        <VehicleDeleteButton id={v.id} />
                      </div>
                    </td>
                  </tr>
                ))}
                {vehicles.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-6 py-12 text-center text-muted-foreground">
                      No vehicles found. Add your first vehicle.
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

import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import {
  Plus,
  Search,
  Edit2,
  MapPin,
  Calendar,
  IndianRupee,
} from "lucide-react";
import Link from "next/link";
import { getPackages } from "@/lib/actions/packages";
import { PackageDeleteButton } from "./PackageDeleteButton";

export const metadata = {
  title: "Tour Packages | Sree Annam Travels",
};

export default async function PackagesPage() {
  const packages = await getPackages();

  return (
    <>
      <DashboardHeader title="Tour Packages" />
      <main className="p-4 md:p-6 lg:p-8">
        <div className="flex flex-col gap-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Filter packages..."
                  className="h-11 w-full sm:w-80 rounded-xl border border-border bg-white pl-10 pr-4 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
                />
              </div>
            </div>
            <Link
              href="/dashboard/packages/new"
              className="inline-flex items-center gap-2 rounded-xl bg-navy px-5 py-2.5 text-sm font-bold text-white shadow-soft transition hover:bg-ocean"
            >
              <Plus className="size-4" /> Create Package
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className="group rounded-2xl border border-border bg-white p-6 shadow-card transition-all hover:shadow-glow hover:-translate-y-1"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="rounded-full bg-ocean/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-ocean">
                    {pkg.tag}
                  </span>
                  <div className="flex gap-1">
                    <Link
                      href={`/dashboard/packages/${pkg.id}/edit`}
                      className="flex size-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition hover:bg-secondary hover:text-ocean"
                    >
                      <Edit2 className="size-4" />
                    </Link>
                    <PackageDeleteButton id={pkg.id} />
                  </div>
                </div>

                <h3 className="mb-2 font-display text-lg font-bold text-navy">{pkg.title}</h3>
                <p className="mb-4 text-sm text-muted-foreground line-clamp-2">{pkg.desc}</p>

                <div className="flex items-center gap-4 text-xs font-medium text-charcoal">
                  <span className="flex items-center gap-1">
                    <Calendar className="size-3.5 text-ocean" /> {pkg.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="size-3.5 text-ocean" /> {pkg.destinations} places
                  </span>
                  <span className="flex items-center gap-1">
                    <IndianRupee className="size-3.5 text-ocean" /> {pkg.price}
                  </span>
                </div>
              </div>
            ))}
            {packages.length === 0 && (
              <div className="col-span-full py-12 text-center text-muted-foreground">
                No packages found. Create your first package.
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
}

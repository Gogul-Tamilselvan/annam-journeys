import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { 
  Plus, 
  Search, 
  Edit2, 
  Trash2, 
  MapPin,
  Calendar,
  IndianRupee,
  MoreVertical
} from "lucide-react";
import Link from "next/link";
import { DUMMY_PACKAGES } from "@/lib/data";

export const metadata = {
  title: "Tour Packages | Sree Annam Travels",
};

export default function PackagesPage() {
  return (
    <>
      <DashboardHeader title="Tour Packages" />
      <main className="p-8">
        <div className="flex flex-col gap-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
             <div className="flex items-center gap-4">
               <div className="relative">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <input 
                  type="text" 
                  placeholder="Filter packages..." 
                  className="h-11 w-80 rounded-xl border border-border bg-white pl-10 pr-4 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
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
            {DUMMY_PACKAGES.map((pkg) => (
              <div key={pkg.id} className="group overflow-hidden rounded-2xl border border-border bg-white shadow-card transition duration-300 hover:shadow-glow">
                <div className="bg-secondary/30 p-5">
                  <div className="flex items-center justify-between mb-4">
                    <span className="rounded-full bg-ocean/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-ocean">
                      Premium
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-navy group-hover:text-ocean transition-colors">{pkg.title}</h3>
                  <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground font-medium">
                    <span className="flex items-center gap-1"><Calendar className="size-3" /> {pkg.duration}</span>
                    <span className="flex items-center gap-1"><MapPin className="size-3" /> {pkg.destinations} Stops</span>
                  </div>
                </div>
                
                <div className="p-5">
                  <div className="flex items-center justify-between border-b border-border pb-4 mb-4">
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Price from</div>
                      <div className="flex items-center gap-1 text-xl font-extrabold text-navy">
                        <IndianRupee className="size-4" /> {pkg.price}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Bookings</div>
                      <div className="text-lg font-bold text-charcoal">{pkg.bookings}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Link 
                      href={`/dashboard/packages/${pkg.id}/edit`}
                      className="flex-1 rounded-xl bg-secondary py-2.5 text-center text-xs font-bold text-navy transition hover:bg-navy hover:text-white"
                    >
                      Edit Package
                    </Link>
                    <button className="flex size-10 items-center justify-center rounded-xl border border-border text-destructive transition hover:bg-destructive/10">
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}

"use client";
import { useRouter } from "next/navigation";
import { Save, X, ArrowLeft, Info, Settings, ListChecks } from "lucide-react";
import { toast } from "sonner";

interface VehicleFormProps {
  initialData?: {
    name: string;
    plate: string;
    capacity: string | number;
    status: string;
    description?: string;
    features?: string[];
    specs?: {
      engine?: string;
      entertainment?: string;
      safety?: string;
      comfort?: string;
    };
  };
  type: "create" | "edit";
}

export function VehicleForm({ initialData, type }: VehicleFormProps) {
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(type === "create" ? "Vehicle added!" : "Vehicle updated!", {
      description: "Fleet data has been synchronized (Dummy mode)."
    });
    router.push("/dashboard/vehicles");
  };

  return (
    <div className="mx-auto max-w-4xl pb-20">
      <button 
        onClick={() => router.back()}
        className="mb-6 flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-navy"
      >
        <ArrowLeft className="size-4" /> Back to fleet
      </button>

      <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-3">
        {/* Main Info */}
        <div className="lg:col-span-2 space-y-8">
          <div className="rounded-2xl border border-border bg-white p-8 shadow-card">
            <h2 className="mb-6 flex items-center gap-2 font-display text-xl font-bold text-navy">
              <Info className="size-5 text-ocean" /> Basic Information
            </h2>
            
            <div className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-navy">Vehicle Name</label>
                  <input 
                    required
                    defaultValue={initialData?.name}
                    placeholder="e.g. Tempo Traveller (AC)"
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-navy">Plate Number</label>
                  <input 
                    required
                    defaultValue={initialData?.plate}
                    placeholder="e.g. TN-01-AB-1234"
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-navy">Description</label>
                <textarea 
                  rows={4}
                  defaultValue={initialData?.description}
                  placeholder="Tell us about this vehicle's best features..."
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all resize-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-navy flex items-center justify-between">
                  Features 
                  <span className="text-[10px] text-muted-foreground font-normal">Separated by commas</span>
                </label>
                <textarea 
                  rows={2}
                  defaultValue={initialData?.features?.join(", ")}
                  placeholder="e.g. Push-back seats, LED lighting, Music system"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all resize-none"
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-white p-8 shadow-card">
            <h2 className="mb-6 flex items-center gap-2 font-display text-xl font-bold text-navy">
              <Settings className="size-5 text-ocean" /> Technical Specifications
            </h2>
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-bold text-navy">Engine</label>
                <input 
                  defaultValue={initialData?.specs?.engine}
                  placeholder="e.g. 2.6L Turbo Diesel"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-navy">Entertainment</label>
                <input 
                  defaultValue={initialData?.specs?.entertainment}
                  placeholder="e.g. LCD TV + Music System"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-navy">Safety</label>
                <input 
                  defaultValue={initialData?.specs?.safety}
                  placeholder="e.g. GPS Tracking + First Aid"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-navy">Comfort</label>
                <input 
                  defaultValue={initialData?.specs?.comfort}
                  placeholder="e.g. Luxury Pushback Seats"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-8">
          <div className="rounded-2xl border border-border bg-white p-8 shadow-card">
            <h2 className="mb-6 flex items-center gap-2 font-display text-xl font-bold text-navy">
              <ListChecks className="size-5 text-ocean" /> Status & Capacity
            </h2>
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-navy">Seating Capacity</label>
                <input 
                  required
                  type="number"
                  defaultValue={initialData?.capacity}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-navy">Current Status</label>
                <select 
                  defaultValue={initialData?.status}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
                >
                  <option value="Available">Available</option>
                  <option value="On Trip">On Trip</option>
                  <option value="Maintenance">Maintenance</option>
                </select>
              </div>
            </div>

            <div className="mt-8 space-y-4 pt-8 border-t border-border">
              <button 
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-navy py-3.5 text-sm font-bold text-white shadow-soft transition hover:bg-ocean"
              >
                <Save className="size-4" /> {type === "create" ? "Add Vehicle" : "Save Changes"}
              </button>
              <button 
                type="button"
                onClick={() => router.push("/dashboard/vehicles")}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-white py-3.5 text-sm font-bold text-navy transition hover:bg-secondary"
              >
                <X className="size-4" /> Cancel
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

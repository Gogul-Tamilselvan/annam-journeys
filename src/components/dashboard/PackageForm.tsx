"use client";
import { useRouter } from "next/navigation";
import { Save, X, ArrowLeft, Map, Clock, FileText, List } from "lucide-react";
import { toast } from "sonner";

interface PackageFormProps {
  initialData?: {
    title: string;
    duration: string;
    price: string;
    destinations: number;
    tag?: string;
    desc?: string;
    details?: string;
    itinerary?: { day: string; activity: string }[];
  };
  type: "create" | "edit";
}

export function PackageForm({ initialData, type }: PackageFormProps) {
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(type === "create" ? "Package created!" : "Package updated!", {
      description: "Package details have been saved (Dummy mode)."
    });
    router.push("/dashboard/packages");
  };

  const itineraryText = initialData?.itinerary?.map(i => `${i.day}: ${i.activity}`).join("\n");

  return (
    <div className="mx-auto max-w-4xl pb-20">
      <button 
        onClick={() => router.back()}
        className="mb-6 flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-navy"
      >
        <ArrowLeft className="size-4" /> Back to list
      </button>

      <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          <div className="rounded-2xl border border-border bg-white p-8 shadow-card">
            <h2 className="mb-6 flex items-center gap-2 font-display text-xl font-bold text-navy">
              <FileText className="size-5 text-ocean" /> Package Information
            </h2>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-navy">Package Title</label>
                <input 
                  required
                  defaultValue={initialData?.title}
                  placeholder="e.g. Tamil Nadu Temple Tour"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-navy">Short Summary (Locations)</label>
                <input 
                  required
                  defaultValue={initialData?.desc}
                  placeholder="e.g. Madurai · Rameshwaram · Trichy"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-navy">Detailed Overview</label>
                <textarea 
                  rows={4}
                  defaultValue={initialData?.details}
                  placeholder="Provide a detailed description of what makes this tour special..."
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all resize-none"
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-white p-8 shadow-card">
            <h2 className="mb-6 flex items-center gap-2 font-display text-xl font-bold text-navy">
              <List className="size-5 text-ocean" /> Daily Itinerary
            </h2>
            <div className="space-y-2">
              <label className="text-sm font-bold text-navy flex items-center justify-between">
                Itinerary Steps
                <span className="text-[10px] text-muted-foreground font-normal">Format: Day 1: Activity...</span>
              </label>
              <textarea 
                rows={8}
                defaultValue={itineraryText}
                placeholder="Day 1: Arrival & Sightseeing&#10;Day 2: Temple Visits..."
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all font-mono"
              />
            </div>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-8">
          <div className="rounded-2xl border border-border bg-white p-8 shadow-card">
            <h2 className="mb-6 flex items-center gap-2 font-display text-xl font-bold text-navy">
              <Clock className="size-5 text-ocean" /> Logistics & Pricing
            </h2>
            <div className="space-y-5">
              <div className="space-y-2">
                <label className="text-sm font-bold text-navy">Category / Tag</label>
                <select 
                  defaultValue={initialData?.tag}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
                >
                  <option value="Pilgrimage">Pilgrimage</option>
                  <option value="Hill station">Hill station</option>
                  <option value="Coastal">Coastal</option>
                  <option value="Local">Local</option>
                  <option value="Tailored">Tailored</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-navy">Duration</label>
                <input 
                  required
                  defaultValue={initialData?.duration}
                  placeholder="e.g. 5 Days"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-navy">Price (INR)</label>
                <input 
                  required
                  defaultValue={initialData?.price}
                  placeholder="e.g. 12,500"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-navy">Destinations (Count)</label>
                <input 
                  required
                  type="number"
                  defaultValue={initialData?.destinations}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
                />
              </div>
            </div>

            <div className="mt-8 space-y-4 pt-8 border-t border-border">
              <button 
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-navy py-3.5 text-sm font-bold text-white shadow-soft transition hover:bg-ocean"
              >
                <Save className="size-4" /> {type === "create" ? "Create Package" : "Save Changes"}
              </button>
              <button 
                type="button"
                onClick={() => router.push("/dashboard/packages")}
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

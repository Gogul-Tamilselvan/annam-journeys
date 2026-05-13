"use client";
import { useRouter } from "next/navigation";
import { Save, X, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

interface TariffFormProps {
  initialData?: {
    vehicle: string;
    ac: string;
    local: string;
    outstation: string;
    driver: string;
  };
  type: "create" | "edit";
}

export function TariffForm({ initialData, type }: TariffFormProps) {
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(type === "create" ? "Tariff added!" : "Tariff updated!", {
      description: "Pricing data has been synchronized (Dummy mode)."
    });
    router.push("/dashboard/tariff");
  };

  return (
    <div className="mx-auto max-w-2xl">
      <button 
        onClick={() => router.back()}
        className="mb-6 flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-navy"
      >
        <ArrowLeft className="size-4" /> Back to tariff list
      </button>

      <div className="rounded-2xl border border-border bg-white p-8 shadow-card">
        <h2 className="mb-6 font-display text-2xl font-bold text-navy">
          {type === "create" ? "Add New Rate" : "Edit Tariff Rate"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-bold text-navy">Vehicle Type</label>
              <input 
                required
                defaultValue={initialData?.vehicle}
                placeholder="e.g. Tempo Traveller (12+1)"
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-navy">AC / Non-AC</label>
              <input 
                required
                defaultValue={initialData?.ac}
                placeholder="e.g. AC Luxury"
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
              />
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-bold text-navy">Local Rate (Chennai)</label>
              <input 
                required
                defaultValue={initialData?.local}
                placeholder="e.g. ₹22 / km"
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-navy">Outstation Rate</label>
              <input 
                required
                defaultValue={initialData?.outstation}
                placeholder="e.g. ₹24 / km"
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-navy">Driver Bata</label>
            <input 
              required
              defaultValue={initialData?.driver}
              placeholder="e.g. ₹500 / day"
              className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
            />
          </div>

          <div className="flex items-center gap-4 pt-4">
            <button 
              type="submit"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-navy py-3.5 text-sm font-bold text-white shadow-soft transition hover:bg-ocean"
            >
              <Save className="size-4" /> {type === "create" ? "Add Rate" : "Save Changes"}
            </button>
            <button 
              type="button"
              onClick={() => router.push("/dashboard/tariff")}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-border bg-white py-3.5 text-sm font-bold text-navy transition hover:bg-secondary"
            >
              <X className="size-4" /> Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

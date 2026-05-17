"use client";
import { useRouter } from "next/navigation";
import { Save, X, ArrowLeft, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { createTariff, updateTariff } from "@/lib/actions/tariff";
import { useState } from "react";

interface TariffFormProps {
  initialData?: {
    id?: string;
    vehicle: string;
    ac: string;
    non_ac: string;
  };
  type: "create" | "edit";
}

export function TariffForm({ initialData, type }: TariffFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData(e.currentTarget);

      if (type === "edit" && initialData?.id) {
        await updateTariff(initialData.id, formData);
      } else {
        await createTariff(formData);
      }

      toast.success(type === "create" ? "Tariff added!" : "Tariff updated!", {
        description: "Pricing data has been saved.",
      });
    } catch (error: unknown) {
      if (error instanceof Error && error.message === "NEXT_REDIRECT") {
        return;
      }
      toast.error("Something went wrong", {
        description: error instanceof Error ? error.message : "Please try again.",
      });
      setLoading(false);
    }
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
            <div className="space-y-2 sm:col-span-2">
              <label htmlFor="vehicle" className="text-sm font-bold text-navy">Vehicle Type</label>
              <input
                id="vehicle"
                name="vehicle"
                required
                defaultValue={initialData?.vehicle}
                placeholder="e.g. Tempo Traveller (12+1)"
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="ac" className="text-sm font-bold text-navy">AC Rate</label>
              <input
                id="ac"
                name="ac"
                required
                defaultValue={initialData?.ac}
                placeholder="e.g. ₹75 / km"
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="nonAc" className="text-sm font-bold text-navy">Non-AC Rate</label>
              <input
                id="nonAc"
                name="nonAc"
                required
                defaultValue={initialData?.non_ac}
                placeholder="e.g. ₹65 / km"
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-4 pt-4">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-navy py-3.5 text-sm font-bold text-white shadow-soft transition hover:bg-ocean disabled:opacity-60"
            >
              {loading ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
              {type === "create" ? "Add Rate" : "Save Changes"}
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

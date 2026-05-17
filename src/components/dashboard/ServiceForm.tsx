"use client";
import { useRouter } from "next/navigation";
import { Save, X, ArrowLeft, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { createService, updateService } from "@/lib/actions/services";
import { useState } from "react";

interface ServiceFormProps {
  initialData?: {
    id?: string;
    name: string;
    icon: string;
    status: string;
  };
  type: "create" | "edit";
}

export function ServiceForm({ initialData, type }: ServiceFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData(e.currentTarget);

      if (type === "edit" && initialData?.id) {
        await updateService(initialData.id, formData);
      } else {
        await createService(formData);
      }

      toast.success(type === "create" ? "Service created!" : "Service updated!", {
        description: "Changes have been saved successfully.",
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
        <ArrowLeft className="size-4" /> Back to list
      </button>

      <div className="rounded-2xl border border-border bg-white p-8 shadow-card">
        <h2 className="mb-6 font-display text-2xl font-bold text-navy">
          {type === "create" ? "Add New Service" : "Edit Service"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-bold text-navy">Service Name</label>
            <input
              id="name"
              name="name"
              required
              defaultValue={initialData?.name}
              placeholder="e.g. Corporate Tours"
              className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <label htmlFor="icon" className="text-sm font-bold text-navy">Icon (Emoji)</label>
              <input
                id="icon"
                name="icon"
                required
                defaultValue={initialData?.icon}
                placeholder="e.g. 🏢"
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="status" className="text-sm font-bold text-navy">Status</label>
              <select
                id="status"
                name="status"
                defaultValue={initialData?.status || "Active"}
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-4 pt-4">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-navy py-3.5 text-sm font-bold text-white shadow-soft transition hover:bg-ocean disabled:opacity-60"
            >
              {loading ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
              {type === "create" ? "Create Service" : "Save Changes"}
            </button>
            <button
              type="button"
              onClick={() => router.push("/dashboard/services")}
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

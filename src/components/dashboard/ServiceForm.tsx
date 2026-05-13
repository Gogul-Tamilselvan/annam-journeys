"use client";
import { useRouter } from "next/navigation";
import { Save, X, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

interface ServiceFormProps {
  initialData?: {
    name: string;
    icon: string;
    status: string;
  };
  type: "create" | "edit";
}

export function ServiceForm({ initialData, type }: ServiceFormProps) {
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(type === "create" ? "Service created!" : "Service updated!", {
      description: "Changes have been saved successfully (Dummy mode)."
    });
    router.push("/dashboard/services");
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
            <label className="text-sm font-bold text-navy">Service Name</label>
            <input 
              required
              defaultValue={initialData?.name}
              placeholder="e.g. Corporate Tours"
              className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-bold text-navy">Icon (Emoji)</label>
              <input 
                required
                defaultValue={initialData?.icon}
                placeholder="e.g. 🏢"
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-navy">Status</label>
              <select 
                defaultValue={initialData?.status}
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
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-navy py-3.5 text-sm font-bold text-white shadow-soft transition hover:bg-ocean"
            >
              <Save className="size-4" /> {type === "create" ? "Create Service" : "Save Changes"}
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

"use client";
import { Phone, CheckCircle2, MessageCircle, Trash2, Loader2, XCircle } from "lucide-react";
import { useState } from "react";
import { updateLeadStatus, deleteLead } from "@/lib/actions/leads";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

interface LeadDetailActionsProps {
  id: string;
  currentStatus: string;
  phone: string;
}

export function LeadDetailActions({ id, currentStatus, phone }: LeadDetailActionsProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleStatusChange = async (status: string) => {
    setLoading(true);
    try {
      await updateLeadStatus(id, status);
      toast.success(`Marked as ${status}`);
      router.refresh();
    } catch {
      toast.error("Failed to update status");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Delete this lead permanently?")) return;
    setLoading(true);
    try {
      await deleteLead(id);
      toast.success("Lead deleted");
      router.push("/dashboard/leads");
    } catch {
      toast.error("Failed to delete");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="size-6 animate-spin text-ocean" />
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* Call */}
      <a
        href={`tel:${phone}`}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy py-3 text-sm font-bold text-white transition hover:bg-ocean"
      >
        <Phone className="size-4" /> Call Customer
      </a>

      {/* WhatsApp */}
      <a
        href={`https://wa.me/91${phone?.replace(/\D/g, "")}`}
        target="_blank"
        className="flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 py-3 text-sm font-bold text-emerald-600 transition hover:bg-emerald-100"
      >
        <MessageCircle className="size-4" /> WhatsApp
      </a>

      {/* Status Changes */}
      <div className="border-t border-border pt-4 mt-4">
        <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-3">Update Status</p>

        {currentStatus !== "Contacted" && (
          <button
            onClick={() => handleStatusChange("Contacted")}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-amber-200 bg-amber-50 py-2.5 text-xs font-bold text-amber-600 transition hover:bg-amber-100 mb-2"
          >
            <Phone className="size-3.5" /> Mark as Contacted
          </button>
        )}

        {currentStatus !== "Converted" && (
          <button
            onClick={() => handleStatusChange("Converted")}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 py-2.5 text-xs font-bold text-emerald-600 transition hover:bg-emerald-100 mb-2"
          >
            <CheckCircle2 className="size-3.5" /> Mark as Converted
          </button>
        )}

        {currentStatus !== "Closed" && (
          <button
            onClick={() => handleStatusChange("Closed")}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-secondary/50 py-2.5 text-xs font-bold text-muted-foreground transition hover:bg-secondary mb-2"
          >
            <XCircle className="size-3.5" /> Mark as Closed
          </button>
        )}
      </div>

      {/* Delete */}
      <div className="border-t border-border pt-4">
        <button
          onClick={handleDelete}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 py-2.5 text-xs font-bold text-red-600 transition hover:bg-red-100"
        >
          <Trash2 className="size-3.5" /> Delete Lead
        </button>
      </div>
    </div>
  );
}

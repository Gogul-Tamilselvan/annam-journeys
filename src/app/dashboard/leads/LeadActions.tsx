"use client";
import { Phone, CheckCircle2, MessageCircle, Trash2, Loader2 } from "lucide-react";
import { useState } from "react";
import { updateLeadStatus, deleteLead } from "@/lib/actions/leads";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

interface LeadActionsProps {
  id: string;
  currentStatus: string;
  phone: string;
}

export function LeadActions({ id, currentStatus, phone }: LeadActionsProps) {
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
    if (!confirm("Delete this lead?")) return;
    setLoading(true);
    try {
      await deleteLead(id);
      toast.success("Lead deleted");
      router.refresh();
    } catch {
      toast.error("Failed to delete");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-4">
        <Loader2 className="size-5 animate-spin text-ocean" />
      </div>
    );
  }

  return (
    <>
      {/* Call button */}
      <a
        href={`tel:${phone}`}
        className="flex items-center gap-1.5 rounded-xl border border-border bg-white px-3 py-2 text-xs font-bold text-navy transition hover:bg-secondary"
      >
        <Phone className="size-3.5 text-ocean" /> Call
      </a>

      {/* WhatsApp */}
      <a
        href={`https://wa.me/91${phone?.replace(/\D/g, "")}`}
        target="_blank"
        className="flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-600 transition hover:bg-emerald-100"
      >
        <MessageCircle className="size-3.5" /> WhatsApp
      </a>

      {/* Status buttons */}
      {currentStatus === "New" && (
        <button
          onClick={() => handleStatusChange("Contacted")}
          className="flex items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-bold text-amber-600 transition hover:bg-amber-100"
        >
          <Phone className="size-3.5" /> Contacted
        </button>
      )}

      {(currentStatus === "New" || currentStatus === "Contacted") && (
        <button
          onClick={() => handleStatusChange("Converted")}
          className="flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-600 transition hover:bg-emerald-100"
        >
          <CheckCircle2 className="size-3.5" /> Converted
        </button>
      )}

      {/* Delete */}
      <button
        onClick={handleDelete}
        className="flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-600 transition hover:bg-red-100"
      >
        <Trash2 className="size-3.5" /> Delete
      </button>
    </>
  );
}

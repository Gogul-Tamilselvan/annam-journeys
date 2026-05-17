"use client";
import { Trash2, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface DeleteButtonProps {
  onDelete: () => Promise<void>;
  itemName?: string;
}

export function DeleteButton({ onDelete, itemName = "item" }: DeleteButtonProps) {
  const [loading, setLoading] = useState(false);
  const [confirming, setConfirming] = useState(false);

  const handleDelete = async () => {
    if (!confirming) {
      setConfirming(true);
      setTimeout(() => setConfirming(false), 3000);
      return;
    }

    setLoading(true);
    try {
      await onDelete();
      toast.success("Deleted successfully");
    } catch (error) {
      toast.error("Failed to delete", {
        description: error instanceof Error ? error.message : "Please try again.",
      });
    } finally {
      setLoading(false);
      setConfirming(false);
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={loading}
      className={`flex size-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition ${
        confirming
          ? "bg-destructive/10 text-destructive border-destructive/30"
          : "hover:bg-destructive/10 hover:text-destructive"
      }`}
      title={confirming ? "Click again to confirm" : `Delete ${itemName}`}
    >
      {loading ? <Loader2 className="size-4 animate-spin" /> : <Trash2 className="size-4" />}
    </button>
  );
}

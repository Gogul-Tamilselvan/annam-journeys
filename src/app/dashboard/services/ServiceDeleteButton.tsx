"use client";
import { DeleteButton } from "@/components/dashboard/DeleteButton";
import { deleteService } from "@/lib/actions/services";
import { useRouter } from "next/navigation";

export function ServiceDeleteButton({ id }: { id: string }) {
  const router = useRouter();

  return (
    <DeleteButton
      itemName="service"
      onDelete={async () => {
        await deleteService(id);
        router.refresh();
      }}
    />
  );
}

"use client";
import { DeleteButton } from "@/components/dashboard/DeleteButton";
import { deleteVehicle } from "@/lib/actions/vehicles";
import { useRouter } from "next/navigation";

export function VehicleDeleteButton({ id }: { id: string }) {
  const router = useRouter();

  return (
    <DeleteButton
      itemName="vehicle"
      onDelete={async () => {
        await deleteVehicle(id);
        router.refresh();
      }}
    />
  );
}

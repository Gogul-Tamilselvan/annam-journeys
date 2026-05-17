"use client";
import { DeleteButton } from "@/components/dashboard/DeleteButton";
import { deleteTariff } from "@/lib/actions/tariff";
import { useRouter } from "next/navigation";

export function TariffDeleteButton({ id }: { id: string }) {
  const router = useRouter();

  return (
    <DeleteButton
      itemName="tariff rate"
      onDelete={async () => {
        await deleteTariff(id);
        router.refresh();
      }}
    />
  );
}

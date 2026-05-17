"use client";
import { DeleteButton } from "@/components/dashboard/DeleteButton";
import { deletePackage } from "@/lib/actions/packages";
import { useRouter } from "next/navigation";

export function PackageDeleteButton({ id }: { id: string }) {
  const router = useRouter();

  return (
    <DeleteButton
      itemName="package"
      onDelete={async () => {
        await deletePackage(id);
        router.refresh();
      }}
    />
  );
}

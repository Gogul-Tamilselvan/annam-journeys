"use client";
import { DeleteButton } from "@/components/dashboard/DeleteButton";
import { deleteSeoPage } from "@/lib/actions/seo-pages";
import { useRouter } from "next/navigation";

export function SeoPageDeleteButton({ id }: { id: string }) {
  const router = useRouter();

  return (
    <DeleteButton
      itemName="SEO page"
      onDelete={async () => {
        await deleteSeoPage(id);
        router.refresh();
      }}
    />
  );
}

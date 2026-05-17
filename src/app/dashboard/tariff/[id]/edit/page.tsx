import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { TariffForm } from "@/components/dashboard/TariffForm";
import { getTariffById } from "@/lib/actions/tariff";
import { notFound } from "next/navigation";

export default async function EditTariffPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const rate = await getTariffById(id);

  if (!rate) {
    notFound();
  }

  return (
    <>
      <DashboardHeader title="Edit Tariff Rate" />
      <main className="p-4 md:p-6 lg:p-8">
        <TariffForm type="edit" initialData={rate} />
      </main>
    </>
  );
}

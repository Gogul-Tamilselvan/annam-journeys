import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { TariffForm } from "@/components/dashboard/TariffForm";
import { TARIFF_DATA } from "@/lib/data";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return TARIFF_DATA.map((t) => ({
    id: t.id.toString(),
  }));
}

export default async function EditTariffPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const rate = TARIFF_DATA.find(t => t.id === parseInt(id));

  if (!rate) {
    notFound();
  }

  return (
    <>
      <DashboardHeader title="Edit Tariff Rate" />
      <main className="p-8">
        <TariffForm type="edit" initialData={rate} />
      </main>
    </>
  );
}

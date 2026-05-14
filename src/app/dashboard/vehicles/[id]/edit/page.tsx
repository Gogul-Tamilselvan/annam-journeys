import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { VehicleForm } from "@/components/dashboard/VehicleForm";
import { DUMMY_VEHICLES } from "@/lib/data";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return DUMMY_VEHICLES.map((v) => ({
    id: v.id.toString(),
  }));
}

export default async function EditVehiclePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const vehicle = DUMMY_VEHICLES.find(v => v.id === parseInt(id));

  if (!vehicle) {
    notFound();
  }

  return (
    <>
      <DashboardHeader title="Edit Vehicle" />
      <main className="p-8">
        <VehicleForm type="edit" initialData={vehicle} />
      </main>
    </>
  );
}

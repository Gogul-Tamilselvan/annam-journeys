import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { VehicleForm } from "@/components/dashboard/VehicleForm";
import { getVehicleById } from "@/lib/actions/vehicles";
import { notFound } from "next/navigation";

export default async function EditVehiclePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const vehicle = await getVehicleById(id);

  if (!vehicle) {
    notFound();
  }

  return (
    <>
      <DashboardHeader title="Edit Vehicle" />
      <main className="p-4 md:p-6 lg:p-8">
        <VehicleForm type="edit" initialData={vehicle} />
      </main>
    </>
  );
}

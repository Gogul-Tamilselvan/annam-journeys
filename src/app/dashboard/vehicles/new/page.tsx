import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { VehicleForm } from "@/components/dashboard/VehicleForm";

export default function NewVehiclePage() {
  return (
    <>
      <DashboardHeader title="Add Vehicle" />
      <main className="p-4 md:p-6 lg:p-8">
        <VehicleForm type="create" />
      </main>
    </>
  );
}

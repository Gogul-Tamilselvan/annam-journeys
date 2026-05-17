import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { TariffForm } from "@/components/dashboard/TariffForm";

export default function NewTariffPage() {
  return (
    <>
      <DashboardHeader title="Add New Rate" />
      <main className="p-4 md:p-6 lg:p-8">
        <TariffForm type="create" />
      </main>
    </>
  );
}

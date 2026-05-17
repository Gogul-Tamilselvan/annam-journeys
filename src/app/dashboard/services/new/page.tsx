import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { ServiceForm } from "@/components/dashboard/ServiceForm";

export default function NewServicePage() {
  return (
    <>
      <DashboardHeader title="Add New Service" />
      <main className="p-4 md:p-6 lg:p-8">
        <ServiceForm type="create" />
      </main>
    </>
  );
}

import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { ServiceForm } from "@/components/dashboard/ServiceForm";
import { getServiceById } from "@/lib/actions/services";
import { notFound } from "next/navigation";

export default async function EditServicePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const service = await getServiceById(id);

  if (!service) {
    notFound();
  }

  return (
    <>
      <DashboardHeader title="Edit Service" />
      <main className="p-4 md:p-6 lg:p-8">
        <ServiceForm type="edit" initialData={service} />
      </main>
    </>
  );
}

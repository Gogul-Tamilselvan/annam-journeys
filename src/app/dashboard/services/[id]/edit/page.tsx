import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { ServiceForm } from "@/components/dashboard/ServiceForm";
import { DUMMY_SERVICES } from "@/lib/data";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return DUMMY_SERVICES.map((s) => ({
    id: s.id.toString(),
  }));
}

export default async function EditServicePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const service = DUMMY_SERVICES.find(s => s.id === parseInt(id));

  if (!service) {
    notFound();
  }

  return (
    <>
      <DashboardHeader title="Edit Service" />
      <main className="p-8">
        <ServiceForm type="edit" initialData={service} />
      </main>
    </>
  );
}

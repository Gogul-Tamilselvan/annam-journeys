import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { PackageForm } from "@/components/dashboard/PackageForm";
import { getPackageById } from "@/lib/actions/packages";
import { notFound } from "next/navigation";

export default async function EditPackagePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const pkg = await getPackageById(id);

  if (!pkg) {
    notFound();
  }

  return (
    <>
      <DashboardHeader title="Edit Package" />
      <main className="p-4 md:p-6 lg:p-8">
        <PackageForm type="edit" initialData={pkg} />
      </main>
    </>
  );
}

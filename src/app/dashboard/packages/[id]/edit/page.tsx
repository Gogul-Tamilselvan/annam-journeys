import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { PackageForm } from "@/components/dashboard/PackageForm";
import { DUMMY_PACKAGES } from "@/lib/data";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return DUMMY_PACKAGES.map((pkg) => ({
    id: pkg.id.toString(),
  }));
}

export default async function EditPackagePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const pkg = DUMMY_PACKAGES.find(p => p.id === parseInt(id));

  if (!pkg) {
    notFound();
  }

  return (
    <>
      <DashboardHeader title="Edit Package" />
      <main className="p-8">
        <PackageForm type="edit" initialData={pkg} />
      </main>
    </>
  );
}

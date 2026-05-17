import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { PackageForm } from "@/components/dashboard/PackageForm";

export default function NewPackagePage() {
  return (
    <>
      <DashboardHeader title="Create Package" />
      <main className="p-4 md:p-6 lg:p-8">
        <PackageForm type="create" />
      </main>
    </>
  );
}

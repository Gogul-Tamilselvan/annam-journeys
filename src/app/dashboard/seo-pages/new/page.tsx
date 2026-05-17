import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { SeoPageForm } from "@/components/dashboard/SeoPageForm";

export default function NewSeoPage() {
  return (
    <>
      <DashboardHeader title="Create SEO Page" />
      <main className="p-4 md:p-6 lg:p-8">
        <SeoPageForm type="create" />
      </main>
    </>
  );
}

import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { SeoPageForm } from "@/components/dashboard/SeoPageForm";
import { getSeoPageById } from "@/lib/actions/seo-pages";
import { notFound } from "next/navigation";

export default async function EditSeoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const page = await getSeoPageById(id);

  if (!page) {
    notFound();
  }

  return (
    <>
      <DashboardHeader title="Edit SEO Page" />
      <main className="p-4 md:p-6 lg:p-8">
        <SeoPageForm type="edit" initialData={page} />
      </main>
    </>
  );
}

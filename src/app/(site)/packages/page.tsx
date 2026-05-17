import { Packages } from "@/components/home/Packages";
import { Gallery } from "@/components/home/Gallery";
import { ContactSection } from "@/components/home/ContactSection";
import { PageHeader } from "@/components/layout/PageHeader";
import { createClient } from "@/lib/supabase/server";

export default async function PackagesPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("packages")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <>
      <PageHeader
        eyebrow="Tour Packages"
        title="Journeys curated across Tamil Nadu."
        subtitle="Pick a package or tell us your dream route — we'll build it around you."
      />
      <Packages packages={data ?? []} />
      <Gallery />
      <ContactSection />
    </>
  );
}

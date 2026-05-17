import { Tariff } from "@/components/home/Tariff";
import { ContactSection } from "@/components/home/ContactSection";
import { PageHeader } from "@/components/layout/PageHeader";
import { createClient } from "@/lib/supabase/server";

export default async function TariffPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("tariffs")
    .select("*")
    .order("created_at", { ascending: true });

  return (
    <>
      <PageHeader
        eyebrow="Pricing"
        title="Transparent travel tariff."
        subtitle="Indicative kilometre rates — share your trip details for a tailored quote."
      />
      <Tariff tariffs={data ?? []} />
      <ContactSection />
    </>
  );
}

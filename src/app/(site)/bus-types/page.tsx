import { BusTypes } from "@/components/home/BusTypes";
import { Tariff } from "@/components/home/Tariff";
import { ContactSection } from "@/components/home/ContactSection";
import { PageHeader } from "@/components/layout/PageHeader";
import { createClient } from "@/lib/supabase/server";

export default async function BusTypesPage() {
  const supabase = await createClient();

  const [vehiclesRes, tariffsRes] = await Promise.all([
    supabase.from("vehicles").select("*").order("capacity", { ascending: true }),
    supabase.from("tariffs").select("*").order("created_at", { ascending: true }),
  ]);

  return (
    <>
      <PageHeader
        eyebrow="Our Fleet"
        title="Premium tourist buses, built for comfort."
        subtitle="Each vehicle is regularly serviced, sanitised and driven by trained professionals."
      />
      <BusTypes vehicles={vehiclesRes.data ?? []} />
      <Tariff tariffs={tariffsRes.data ?? []} />
      <ContactSection />
    </>
  );
}

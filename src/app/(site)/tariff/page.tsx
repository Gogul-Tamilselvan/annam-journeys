

import { Tariff } from "@/components/home/Tariff";
import { ContactSection } from "@/components/home/ContactSection";
import { PageHeader } from "@/components/layout/PageHeader";




export default function TariffPage() {
  

  return (
    <>
      <PageHeader
        eyebrow="Pricing"
        title="Transparent travel tariff."
        subtitle="Indicative kilometre rates — share your trip details for a tailored quote."
      />
      <Tariff />
      <ContactSection />
    </>
  );
}

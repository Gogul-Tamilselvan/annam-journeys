

import { BusTypes } from "@/components/home/BusTypes";
import { Tariff } from "@/components/home/Tariff";
import { ContactSection } from "@/components/home/ContactSection";
import { PageHeader } from "@/components/layout/PageHeader";




export default function BusTypesPage() {
  

  return (
    <>
      <PageHeader
        eyebrow="Our Fleet"
        title="Premium tourist buses, built for comfort."
        subtitle="Each vehicle is regularly serviced, sanitised and driven by trained professionals."
      />
      <BusTypes />
      <Tariff />
      <ContactSection />
    </>
  );
}

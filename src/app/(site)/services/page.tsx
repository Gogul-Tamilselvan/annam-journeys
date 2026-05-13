

import { Services } from "@/components/home/Services";
import { ContactSection } from "@/components/home/ContactSection";
import { PageHeader } from "@/components/layout/PageHeader";




export default function ServicesPage() {
  

  return (
    <>
      <PageHeader
        eyebrow="What We Offer"
        title="Premium travel services for every occasion."
        subtitle="From boardrooms to temple towns — we move groups of every size, comfortably."
      />
      <Services />
      <ContactSection />
    </>
  );
}

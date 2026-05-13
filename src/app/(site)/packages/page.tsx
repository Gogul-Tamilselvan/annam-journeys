

import { Packages } from "@/components/home/Packages";
import { Gallery } from "@/components/home/Gallery";
import { ContactSection } from "@/components/home/ContactSection";
import { PageHeader } from "@/components/layout/PageHeader";




export default function PackagesPage() {
  

  return (
    <>
      <PageHeader
        eyebrow="Tour Packages"
        title="Journeys curated across Tamil Nadu."
        subtitle="Pick a package or tell us your dream route — we'll build it around you."
      />
      <Packages />
      <Gallery />
      <ContactSection />
    </>
  );
}

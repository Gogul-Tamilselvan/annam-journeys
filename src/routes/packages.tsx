import { createFileRoute } from "@tanstack/react-router";
import { Packages } from "@/components/home/Packages";
import { Gallery } from "@/components/home/Gallery";
import { ContactSection } from "@/components/home/ContactSection";
import { PageHeader } from "@/components/layout/PageHeader";

export const Route = createFileRoute("/packages")({
  head: () => ({
    meta: [
      { title: "Tour Packages — Sree Annam Travels | Ooty, Kodaikanal, Pondicherry & Temple Tours" },
      { name: "description", content: "Curated Tamil Nadu tour packages — Madurai temple circuit, Ooty hill escape, Kodaikanal, Pondicherry, Chennai city and family getaways." },
      { property: "og:title", content: "Tour Packages — Sree Annam Travels" },
      { property: "og:description", content: "Custom Tamil Nadu travel packages designed around your group, dates and route." },
    ],
  }),
  component: PackagesPage,
});

function PackagesPage() {
  return (
    <>
      <PageHeader eyebrow="Tour Packages" title="Journeys curated across Tamil Nadu." subtitle="Pick a package or tell us your dream route — we'll build it around you." />
      <Packages />
      <Gallery />
      <ContactSection />
    </>
  );
}

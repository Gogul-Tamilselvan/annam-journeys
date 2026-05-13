import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { Packages } from "@/components/home/Packages";
import { Gallery } from "@/components/home/Gallery";
import { ContactSection } from "@/components/home/ContactSection";
import { PageHeader } from "@/components/layout/PageHeader";
import { setMeta, setOg, setCanonical } from "@/lib/seo";

export const Route = createFileRoute("/packages")({ component: PackagesPage });

function PackagesPage() {
  useEffect(() => {
    document.title = "Tour Packages — Sree Annam Travels | Ooty, Kodaikanal, Pondicherry & Temple Tours";
    setMeta("description", "Curated Tamil Nadu tour packages — Madurai temple circuit, Ooty hill escape, Kodaikanal, Pondicherry, Chennai city and custom family getaways from Chennai.");
    setMeta("keywords", "Ooty tour package Chennai, Kodaikanal trip, Pondicherry tour bus, Madurai temple tour, Tamil Nadu tour packages, family tour bus Chennai");
    setOg("og:title", "Tour Packages — Sree Annam Travels | Tamil Nadu Journeys");
    setOg("og:description", "Custom Tamil Nadu travel packages designed around your group, dates and route.");
    setOg("og:url", "https://sreeannamtravels.com/packages");
    setCanonical("/packages");
  }, []);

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

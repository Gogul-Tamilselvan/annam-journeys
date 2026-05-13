import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { Services } from "@/components/home/Services";
import { ContactSection } from "@/components/home/ContactSection";
import { PageHeader } from "@/components/layout/PageHeader";
import { setMeta, setOg, setCanonical } from "@/lib/seo";

export const Route = createFileRoute("/services")({ component: ServicesPage });

function ServicesPage() {
  useEffect(() => {
    document.title = "Travel Services — Sree Annam Travels | Corporate, Wedding, College & Temple Tours";
    setMeta("description", "Corporate tours, college IV trips, wedding transport, school excursions, family tours, temple tours and outstation packages across Tamil Nadu from Chennai.");
    setMeta("keywords", "corporate bus rental Chennai, wedding bus Tamil Nadu, college trip bus, temple tour bus, school excursion bus Chennai, outstation bus hire");
    setOg("og:title", "Travel Services — Sree Annam Travels");
    setOg("og:description", "Every kind of group journey — expertly handled across Tamil Nadu.");
    setOg("og:url", "https://sreeannamtravels.com/services");
    setCanonical("/services");
  }, []);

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

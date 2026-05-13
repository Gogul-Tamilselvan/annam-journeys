import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { BusTypes } from "@/components/home/BusTypes";
import { Tariff } from "@/components/home/Tariff";
import { ContactSection } from "@/components/home/ContactSection";
import { PageHeader } from "@/components/layout/PageHeader";
import { setMeta, setOg, setCanonical } from "@/lib/seo";

export const Route = createFileRoute("/bus-types")({ component: BusTypesPage });

function BusTypesPage() {
  useEffect(() => {
    document.title = "Bus Types — Sree Annam Travels | AC Coaches, Mini Buses, Tempo Travellers Chennai";
    setMeta("description", "Choose from tempo travellers (12–17 seater), mini coaches (20–25), AC luxury buses (35–40) and 49-seater tourist coaches — all clean, GPS-tracked and well-maintained.");
    setMeta("keywords", "tempo traveller hire Chennai, mini coach rental, AC luxury bus Tamil Nadu, 49 seater tourist bus, GPS tracked bus Chennai");
    setOg("og:title", "Our Fleet — Sree Annam Travels | AC Coaches & Tourist Buses");
    setOg("og:description", "Comfortable buses for groups of every size — across Tamil Nadu and beyond.");
    setOg("og:url", "https://sreeannamtravels.com/bus-types");
    setCanonical("/bus-types");
  }, []);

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

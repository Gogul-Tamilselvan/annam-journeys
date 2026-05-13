import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { Tariff } from "@/components/home/Tariff";
import { ContactSection } from "@/components/home/ContactSection";
import { PageHeader } from "@/components/layout/PageHeader";
import { setMeta, setOg, setCanonical } from "@/lib/seo";

export const Route = createFileRoute("/tariff")({ component: TariffPage });

function TariffPage() {
  useEffect(() => {
    document.title = "Tariff — Sree Annam Travels | Per-KM Bus Pricing Chennai Tamil Nadu";
    setMeta("description", "Transparent per-kilometre pricing for tempo travellers, mini coaches, AC luxury buses and tourist coaches. Driver bata and inclusions clearly listed. No hidden charges.");
    setMeta("keywords", "bus rental price per km Chennai, tempo traveller rate, tourist bus tariff Tamil Nadu, AC bus hire cost, driver bata Chennai");
    setOg("og:title", "Tariff — Sree Annam Travels | Transparent Bus Pricing");
    setOg("og:description", "Transparent, kilometre-based pricing — no hidden charges. Get a tailored quote today.");
    setOg("og:url", "https://sreeannamtravels.com/tariff");
    setCanonical("/tariff");
  }, []);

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

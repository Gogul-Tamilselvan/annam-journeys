import { createFileRoute } from "@tanstack/react-router";
import { Tariff } from "@/components/home/Tariff";
import { ContactSection } from "@/components/home/ContactSection";
import { PageHeader } from "@/components/layout/PageHeader";

export const Route = createFileRoute("/tariff")({
  head: () => ({
    meta: [
      { title: "Tariff — Sree Annam Travels | Per-KM Pricing for Buses & Tempo Travellers" },
      { name: "description", content: "Transparent per-kilometre pricing for tempo travellers, mini coaches, AC luxury buses and tourist coaches. Driver bata and inclusions clearly listed." },
      { property: "og:title", content: "Tariff — Sree Annam Travels" },
      { property: "og:description", content: "Transparent, kilometre-based pricing — no hidden charges." },
    ],
  }),
  component: TariffPage,
});

function TariffPage() {
  return (
    <>
      <PageHeader eyebrow="Pricing" title="Transparent travel tariff." subtitle="Indicative kilometre rates — share your trip details for a tailored quote." />
      <Tariff />
      <ContactSection />
    </>
  );
}

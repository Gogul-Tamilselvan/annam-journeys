import { createFileRoute } from "@tanstack/react-router";
import { BusTypes } from "@/components/home/BusTypes";
import { Tariff } from "@/components/home/Tariff";
import { ContactSection } from "@/components/home/ContactSection";
import { PageHeader } from "@/components/layout/PageHeader";

export const Route = createFileRoute("/bus-types")({
  head: () => ({
    meta: [
      { title: "Bus Types — Sree Annam Travels | AC Coaches, Mini Buses, Tempo Travellers" },
      { name: "description", content: "Choose from tempo travellers, mini coaches, AC luxury buses and 49-seater tourist coaches — all clean, GPS-tracked and well-maintained." },
      { property: "og:title", content: "Our Fleet — Sree Annam Travels" },
      { property: "og:description", content: "Comfortable buses for groups of every size — across Tamil Nadu and beyond." },
    ],
  }),
  component: BusTypesPage,
});

function BusTypesPage() {
  return (
    <>
      <PageHeader eyebrow="Our Fleet" title="Premium tourist buses, built for comfort." subtitle="Each vehicle is regularly serviced, sanitised and driven by trained professionals." />
      <BusTypes />
      <Tariff />
      <ContactSection />
    </>
  );
}

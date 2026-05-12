import { createFileRoute } from "@tanstack/react-router";
import { Services } from "@/components/home/Services";
import { ContactSection } from "@/components/home/ContactSection";
import { PageHeader } from "@/components/layout/PageHeader";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Sree Annam Travels | Corporate, Wedding, College & Family Tours" },
      { name: "description", content: "Corporate tours, college IV trips, wedding transport, school excursions, family tours, temple tours and outstation packages across Tamil Nadu." },
      { property: "og:title", content: "Travel Services — Sree Annam Travels" },
      { property: "og:description", content: "Every kind of group journey — expertly handled across Tamil Nadu." },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHeader eyebrow="What we offer" title="Premium travel services for every occasion." subtitle="From boardrooms to temple towns — we move groups of every size, comfortably." />
      <Services />
      <ContactSection />
    </>
  );
}

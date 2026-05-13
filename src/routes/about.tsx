import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/home/About";
import { Specialities } from "@/components/home/Specialities";
import { Testimonials } from "@/components/home/Testimonials";
import { PageHeader } from "@/components/layout/PageHeader";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Sree Annam Travels | Tamil Nadu Tours" },
      { name: "description", content: "Learn about Sree Annam Travels — a Chennai-based premium travel company serving Tamil Nadu with comfortable buses and trusted drivers since 2013." },
      { property: "og:title", content: "About Sree Annam Travels" },
      { property: "og:description", content: "Tamil Nadu's trusted travel partner for family, corporate and pilgrim journeys." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="Sree Annam Travels" title="About Sree Annam Travels" subtitle="A decade of comfortable, trusted journeys across Tamil Nadu." />
      <About withCta />
      <Specialities />
      <Testimonials />
    </>
  );
}

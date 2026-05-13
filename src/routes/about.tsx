import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { About } from "@/components/home/About";
import { Specialities } from "@/components/home/Specialities";
import { Testimonials } from "@/components/home/Testimonials";
import { PageHeader } from "@/components/layout/PageHeader";
import { setMeta, setOg, setCanonical } from "@/lib/seo";

export const Route = createFileRoute("/about")({ component: AboutPage });

function AboutPage() {
  useEffect(() => {
    document.title = "About Us — Sree Annam Travels | Tamil Nadu Tours Since 2013";
    setMeta("description", "Learn about Sree Annam Travels — a Chennai-based premium travel company serving Tamil Nadu with comfortable buses and trusted drivers since 2013.");
    setMeta("keywords", "about Sree Annam Travels, Chennai travel company, Tamil Nadu bus operator, trusted travel partner Chennai");
    setOg("og:title", "About Sree Annam Travels | Tamil Nadu Tours Since 2013");
    setOg("og:description", "Tamil Nadu's trusted travel partner for family, corporate and pilgrim journeys since 2013.");
    setOg("og:url", "https://sreeannamtravels.com/about");
    setCanonical("/about");
  }, []);

  return (
    <>
      <PageHeader
        eyebrow="Sree Annam Travels"
        title="About Sree Annam Travels"
        subtitle="A decade of comfortable, trusted journeys across Tamil Nadu."
      />
      <About withCta />
      <Specialities />
      <Testimonials />
    </>
  );
}

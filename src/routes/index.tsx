import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/home/Hero";
import { About } from "@/components/home/About";
import { Services } from "@/components/home/Services";
import { BusTypes } from "@/components/home/BusTypes";
import { Packages } from "@/components/home/Packages";
import { Specialities } from "@/components/home/Specialities";
import { Tariff } from "@/components/home/Tariff";
import { Testimonials } from "@/components/home/Testimonials";
import { Gallery } from "@/components/home/Gallery";
import { ContactSection } from "@/components/home/ContactSection";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sree Annam Travels | Premium Tamil Nadu Tours & Bus Rentals" },
      { name: "description", content: "Book luxury tourist coaches, mini buses and tempo travellers for family, corporate, wedding, college, temple and outstation trips across Tamil Nadu." },
      { property: "og:title", content: "Sree Annam Travels | Premium Tamil Nadu Tours" },
      { property: "og:description", content: "Comfort, safety and reliability — built into every kilometre across Tamil Nadu." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <About />
      <Services compact />
      <BusTypes compact />
      <Packages compact />
      <Specialities />
      <Tariff />
      <Testimonials />
      <Gallery />
      <ContactSection />
    </>
  );
}

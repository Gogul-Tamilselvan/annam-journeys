import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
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
import { setMeta, setOg, setCanonical } from "@/lib/seo";

export const Route = createFileRoute("/")({ component: Index });

function Index() {
  useEffect(() => {
    document.title = "Sree Annam Travels | Premium Tours & Bus Rentals in Tamil Nadu";
    setMeta("description", "Book luxury tourist coaches, mini buses and tempo travellers for family, corporate, wedding, college, temple and outstation trips across Tamil Nadu. Call 9344010158.");
    setMeta("keywords", "bus rental Chennai, tourist bus Tamil Nadu, tempo traveller Chennai, AC bus hire, corporate tours Chennai, wedding bus Chennai, temple tour Tamil Nadu, Sree Annam Travels");
    setOg("og:title", "Sree Annam Travels | Premium Tamil Nadu Tours & Bus Rentals");
    setOg("og:description", "Comfort, safety and reliability — built into every kilometre across Tamil Nadu.");
    setOg("og:url", "https://sreeannamtravels.com/");
    setCanonical("/");
  }, []);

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

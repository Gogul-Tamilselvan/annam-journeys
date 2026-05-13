
export const metadata = {
  title: "Sree Annam Travels | Premium Tours & Bus Rentals in Tamil Nadu",
  description: "Book luxury tourist coaches, mini buses and tempo travellers for family, corporate, wedding, college, temple and outstation trips across Tamil Nadu. Call 9344010158.",
};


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




export default function Home() {
  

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

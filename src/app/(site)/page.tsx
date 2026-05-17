export const metadata = {
  title: "Sree Annam Travels | Premium Tours & Bus Rentals in Tamil Nadu",
  description:
    "Book luxury tourist coaches, mini buses and tempo travellers for family, corporate, wedding, college, temple and outstation trips across Tamil Nadu. Call 9344010158.",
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
import { createClient } from "@/lib/supabase/server";

export default async function Home() {
  const supabase = await createClient();

  const [vehiclesRes, packagesRes, tariffsRes] = await Promise.all([
    supabase.from("vehicles").select("*").order("capacity", { ascending: true }),
    supabase.from("packages").select("*").order("created_at", { ascending: false }),
    supabase.from("tariffs").select("*").order("created_at", { ascending: true }),
  ]);

  return (
    <>
      <Hero />
      <About />
      <Services compact />
      <BusTypes compact vehicles={vehiclesRes.data ?? []} />
      <Packages compact packages={packagesRes.data ?? []} />
      <Specialities />
      <Tariff tariffs={tariffsRes.data ?? []} />
      <Testimonials />
      <Gallery />
      <ContactSection />
    </>
  );
}

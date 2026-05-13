import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { ContactSection } from "@/components/home/ContactSection";
import { PageHeader } from "@/components/layout/PageHeader";
import { setMeta, setOg, setCanonical } from "@/lib/seo";

export const Route = createFileRoute("/contact")({ component: ContactPage });

function ContactPage() {
  useEffect(() => {
    document.title = "Contact Sree Annam Travels | Book Tours & Bus Rentals in Chennai";
    setMeta("description", "Call 9344010158 / 7338793656 or send an enquiry to book luxury bus rentals and Tamil Nadu tour packages with Sree Annam Travels, Vyasarpadi, Chennai.");
    setMeta("keywords", "contact Sree Annam Travels, book bus Chennai, bus rental enquiry Tamil Nadu, call travel agent Chennai");
    setOg("og:title", "Contact — Sree Annam Travels | Book Your Journey");
    setOg("og:description", "Plan your next Tamil Nadu journey — call, WhatsApp or send an enquiry. We respond fast.");
    setOg("og:url", "https://sreeannamtravels.com/contact");
    setCanonical("/contact");
  }, []);

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's plan your next journey."
        subtitle="Reach us via call, WhatsApp or the enquiry form below — we respond fast."
      />
      <ContactSection />
    </>
  );
}

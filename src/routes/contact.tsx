import { createFileRoute } from "@tanstack/react-router";
import { ContactSection } from "@/components/home/ContactSection";
import { PageHeader } from "@/components/layout/PageHeader";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Sree Annam Travels | Book Tours & Bus Rentals in Chennai" },
      { name: "description", content: "Call 9344010158 / 7338793656 or send an enquiry to book luxury bus rentals and Tamil Nadu tour packages with Sree Annam Travels, Chennai." },
      { property: "og:title", content: "Contact — Sree Annam Travels" },
      { property: "og:description", content: "Plan your next Tamil Nadu journey — call, WhatsApp or send an enquiry." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHeader eyebrow="Contact" title="Let's plan your next journey." subtitle="Reach us via call, WhatsApp or the enquiry form below — we respond fast." />
      <ContactSection />
    </>
  );
}

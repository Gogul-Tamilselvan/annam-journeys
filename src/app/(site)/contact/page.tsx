

import { ContactSection } from "@/components/home/ContactSection";
import { PageHeader } from "@/components/layout/PageHeader";




export default function ContactPage() {
  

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

import { Gallery } from "@/components/home/Gallery";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContactSection } from "@/components/home/ContactSection";

export const metadata = {
  title: "Gallery | Sree Annam Travels",
  description: "View our fleet, interiors, and memorable trips from across Tamil Nadu.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Visuals"
        title="Our journey in pictures."
        subtitle="A collection of moments, destinations, and our well-maintained fleet."
      />
      
      {/* We can reuse the Gallery component or make it more extensive here */}
      <div className="bg-gradient-light-cool pb-20">
        <Gallery isFullPage />
      </div>

      <ContactSection />
    </>
  );
}

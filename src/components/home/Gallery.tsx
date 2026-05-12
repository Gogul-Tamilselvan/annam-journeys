import { SectionHeading } from "@/components/ui/SectionHeading";
import g1 from "@/assets/gal-interior.jpg";
import g2 from "@/assets/gal-college.jpg";
import g3 from "@/assets/gal-wedding.jpg";
import g4 from "@/assets/gal-rameshwaram.jpg";
import g5 from "@/assets/gal-mahabs.jpg";
import g6 from "@/assets/gal-mountain.jpg";

const items = [
  { src: g1, alt: "Premium AC coach interior", h: "row-span-2" },
  { src: g2, alt: "College students boarding bus" },
  { src: g4, alt: "Rameshwaram temple corridor" },
  { src: g3, alt: "Decorated wedding bus", h: "row-span-2" },
  { src: g5, alt: "Mahabalipuram shore temple at sunset" },
  { src: g6, alt: "Bus on Western Ghats road" },
];

export function Gallery() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Gallery"
          title="Glimpses from the road."
          subtitle="Trips, destinations and moments from our travellers."
        />

        <div className="mt-14 grid auto-rows-[200px] grid-cols-2 gap-4 md:grid-cols-4">
          {items.map((it, i) => (
            <div key={i} className={`group relative overflow-hidden rounded-3xl shadow-card ${it.h ?? ""}`}>
              <img
                src={it.src}
                alt={it.alt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { SectionHeading } from "@/components/ui/SectionHeading";
import g1 from "@/assets/gal-interior.jpg";
import g2 from "@/assets/gal-college.jpg";
import g3 from "@/assets/gal-wedding.jpg";
import g4 from "@/assets/gal-rameshwaram.jpg";
import g5 from "@/assets/gal-mahabs.jpg";
import g6 from "@/assets/gal-mountain.jpg";

const items = [
  { src: g1, alt: "Premium AC coach interior",          span: "md:col-span-2 md:row-span-2" },
  { src: g2, alt: "College students boarding bus",       span: "" },
  { src: g4, alt: "Rameshwaram temple corridor",         span: "" },
  { src: g3, alt: "Decorated wedding bus",               span: "md:col-span-2" },
  { src: g5, alt: "Mahabalipuram shore temple at sunset",span: "" },
  { src: g6, alt: "Bus on Western Ghats road",           span: "" },
];

export function Gallery() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Gallery"
          title="Glimpses from the road."
          subtitle="Trips, destinations and moments from our travellers."
        />

        <div className="mt-14 grid auto-rows-[180px] grid-cols-2 gap-4 md:grid-cols-4 md:auto-rows-[200px]">
          {items.map((it, i) => (
            <div
              key={i}
              className={`group relative overflow-hidden rounded-2xl shadow-card ${it.span}`}
            >
              <img
                src={it.src}
                alt={it.alt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-108"
              />
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              {/* Alt text label */}
              <div className="absolute inset-x-0 bottom-0 translate-y-full p-4 transition-transform duration-300 group-hover:translate-y-0">
                <p className="text-xs font-medium text-white/90">{it.alt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

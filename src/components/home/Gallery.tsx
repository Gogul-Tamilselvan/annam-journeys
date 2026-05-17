"use client";
import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import Link from "next/link";
import { ArrowRight, X, ZoomIn } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useIsMobile } from "@/hooks/useIsMobile";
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

export function Gallery({ isFullPage = false }: { isFullPage?: boolean }) {
  const [selectedImage, setSelectedImage] = useState<typeof items[0] | null>(null);
  const isMobile = useIsMobile();

  return (
    <section className={`relative ${isFullPage ? 'py-12' : 'bg-gradient-light-cool py-24 md:py-32'}`}>
      <div className="mx-auto max-w-7xl px-6">
        {!isFullPage && (
          <SectionHeading
            eyebrow="Gallery"
            title="Glimpses from the road."
            subtitle="Trips, destinations and moments from our travellers."
          />
        )}

        <div className="mt-14 grid auto-rows-[180px] grid-cols-2 gap-4 md:grid-cols-4 md:auto-rows-[200px]">
          {items.map((it, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: isMobile ? 0 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: isMobile ? i * 0.02 : i * 0.1 }}
              onClick={() => setSelectedImage(it)}
              className={`group relative cursor-pointer overflow-hidden rounded-2xl shadow-card ${it.span}`}
            >
              <img
                src={it.src.src}
                alt={it.alt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />
              
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-navy/40 opacity-0 backdrop-blur-[2px] transition-all duration-300 group-hover:opacity-100 flex items-center justify-center">
                <div className="size-12 rounded-full bg-white/20 flex items-center justify-center scale-75 group-hover:scale-100 transition-transform duration-500">
                  <ZoomIn className="size-6 text-white" />
                </div>
              </div>

              {/* Alt text label */}
              <div className="absolute inset-x-0 bottom-0 translate-y-full p-4 transition-transform duration-300 group-hover:translate-y-0">
                <p className="text-xs font-bold text-white drop-shadow-md">{it.alt}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {!isFullPage && (
          <div className="mt-12 text-center">
            <Link 
              href="/gallery"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-8 py-3 text-sm font-bold text-navy transition hover:bg-navy hover:text-white"
            >
              View Full Gallery <ArrowRight className="size-4" />
            </Link>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-navy/95 p-4 md:p-10 backdrop-blur-md"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute right-6 top-6 z-[110] size-12 rounded-full bg-white/10 flex items-center justify-center text-white transition hover:bg-white/20"
              onClick={() => setSelectedImage(null)}
            >
              <X className="size-6" />
            </button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative max-h-full max-w-5xl overflow-hidden rounded-3xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={selectedImage.src.src} 
                alt={selectedImage.alt}
                className="max-h-[85vh] w-auto object-contain"
              />
              <div className="bg-white/10 px-6 py-4 backdrop-blur-md">
                <p className="text-center text-sm font-bold text-white tracking-wide">
                  {selectedImage.alt}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

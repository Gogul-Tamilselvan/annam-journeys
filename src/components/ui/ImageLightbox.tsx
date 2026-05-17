"use client";
import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface ImageLightboxProps {
  images: string[];
  alt?: string;
}

export function ImageLightbox({ images, alt = "Image" }: ImageLightboxProps) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(0);

  if (!images.length) return null;

  const mainImage = images[0];
  const galleryImages = images.slice(1);

  const openAt = (index: number) => {
    setCurrent(index);
    setOpen(true);
  };

  const next = () => setCurrent((prev) => (prev + 1) % images.length);
  const prev = () => setCurrent((prev) => (prev - 1 + images.length) % images.length);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") setOpen(false);
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
  };

  return (
    <>
      {/* Main Image */}
      <div className="space-y-4">
        <div
          onClick={() => openAt(0)}
          className="overflow-hidden rounded-[2.5rem] border border-border shadow-soft aspect-[4/3] relative bg-secondary cursor-zoom-in"
        >
          <img
            src={mainImage}
            alt={alt}
            className="size-full object-cover transition-transform duration-300 hover:scale-[1.02]"
          />
          <div className="absolute top-6 left-6">
            <span className="rounded-full bg-navy/80 px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur-md">
              AC / Non-AC
            </span>
          </div>
          {images.length > 1 && (
            <div className="absolute bottom-4 right-4 rounded-full bg-black/60 px-3 py-1.5 text-[10px] font-bold text-white backdrop-blur-md">
              1 / {images.length}
            </div>
          )}
        </div>

        {/* Gallery Thumbnails */}
        {galleryImages.length > 0 && (
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            {galleryImages.map((img, idx) => (
              <div
                key={idx}
                onClick={() => openAt(idx + 1)}
                className="aspect-square overflow-hidden rounded-2xl border border-border cursor-zoom-in"
              >
                <img
                  src={img}
                  alt={`${alt} ${idx + 2}`}
                  className="size-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm"
          onClick={() => setOpen(false)}
          onKeyDown={handleKeyDown}
          tabIndex={0}
          role="dialog"
          aria-label="Image viewer"
        >
          {/* Close button */}
          <button
            onClick={() => setOpen(false)}
            className="absolute top-4 right-4 z-10 flex size-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition hover:bg-white/20"
            aria-label="Close"
          >
            <X className="size-5" />
          </button>

          {/* Counter */}
          <div className="absolute top-4 left-4 z-10 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-white backdrop-blur-md">
            {current + 1} / {images.length}
          </div>

          {/* Previous */}
          {images.length > 1 && (
            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute left-4 z-10 flex size-12 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition hover:bg-white/20"
              aria-label="Previous image"
            >
              <ChevronLeft className="size-6" />
            </button>
          )}

          {/* Image */}
          <img
            src={images[current]}
            alt={`${alt} ${current + 1}`}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-[90vw] rounded-2xl object-contain shadow-2xl"
          />

          {/* Next */}
          {images.length > 1 && (
            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute right-4 z-10 flex size-12 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition hover:bg-white/20"
              aria-label="Next image"
            >
              <ChevronRight className="size-6" />
            </button>
          )}
        </div>
      )}
    </>
  );
}

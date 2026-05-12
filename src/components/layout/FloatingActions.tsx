import { Phone, MessageCircle, Star } from "lucide-react";
import { brand } from "@/lib/brand";

export function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <a
        href={brand.reviewsUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Google Reviews"
        className="group inline-flex size-12 items-center justify-center rounded-full bg-white text-amber-500 shadow-soft ring-1 ring-border transition hover:scale-110"
      >
        <Star className="size-5 fill-amber-400 text-amber-500" />
      </a>
      <a
        href={`tel:${brand.primaryPhone}`}
        aria-label="Call now"
        className="inline-flex size-12 items-center justify-center rounded-full bg-navy text-white shadow-glow transition hover:scale-110"
      >
        <Phone className="size-5" />
      </a>
      <a
        href={brand.whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
        className="inline-flex size-14 items-center justify-center rounded-full text-white shadow-glow transition hover:scale-110"
        style={{ backgroundColor: "#25D366" }}
      >
        <MessageCircle className="size-6" />
      </a>
    </div>
  );
}

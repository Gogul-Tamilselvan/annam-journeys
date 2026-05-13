import { Star, Quote } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const reviews = [
  {
    name: "Lakshmi R.",
    trip: "Family — Madurai temple tour",
    text: "Driver was so patient with our elders. Bus was spotless and on time at every stop. Will definitely book again.",
    rating: 5,
  },
  {
    name: "Karthik S.",
    trip: "Corporate offsite — Pondicherry",
    text: "Booked a 35-seater AC coach for 28 colleagues. Smooth, professional, and pricing was exactly as promised.",
    rating: 5,
  },
  {
    name: "Divya & Arjun",
    trip: "Wedding party transport",
    text: "They decorated the bus beautifully and managed multiple pickups across Chennai without a single hiccup.",
    rating: 5,
  },
  {
    name: "Prof. Murthy",
    trip: "College IV — Bangalore",
    text: "Handled 45 students for 3 days. Safety, punctuality and comfort were all top class.",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="relative bg-gradient-light py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Customer Stories"
          title="Loved by travellers across Tamil Nadu."
          subtitle="A few words from families, corporates and groups we've driven recently."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {reviews.map((r) => (
            <figure
              key={r.name}
              className="relative overflow-hidden rounded-2xl border border-white/70 bg-white/80 p-7 shadow-card backdrop-blur-xl transition hover:shadow-glow hover:-translate-y-0.5 duration-300"
            >
              {/* Decorative quote */}
              <Quote className="absolute right-6 top-6 size-12 text-ocean/10" />

              {/* Stars */}
              <div className="flex gap-0.5">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <Star key={i} className="size-4 fill-amber-400 text-amber-400" />
                ))}
              </div>

              <blockquote className="mt-4 text-[15px] leading-relaxed text-charcoal">
                "{r.text}"
              </blockquote>

              <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                {/* Avatar placeholder */}
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gradient-ocean text-sm font-bold text-white shadow-glow">
                  {r.name.charAt(0)}
                </div>
                <div>
                  <div className="font-display text-sm font-bold text-navy">{r.name}</div>
                  <div className="text-xs text-muted-foreground">{r.trip}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

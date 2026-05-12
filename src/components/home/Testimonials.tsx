import { Star, Quote } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const reviews = [
  { name: "Lakshmi R.", trip: "Family — Madurai temple tour", text: "Driver was so patient with our elders. Bus was spotless and on time at every stop. Will definitely book again." },
  { name: "Karthik S.", trip: "Corporate offsite — Pondicherry", text: "Booked a 35-seater AC coach for 28 colleagues. Smooth, professional, and pricing was exactly as promised." },
  { name: "Divya & Arjun", trip: "Wedding party transport", text: "They decorated the bus beautifully and managed multiple pickups across Chennai without a single hiccup." },
  { name: "Prof. Murthy", trip: "College IV — Bangalore", text: "Handled 45 students for 3 days. Safety, punctuality and comfort were all top class." },
];

export function Testimonials() {
  return (
    <section className="relative bg-gradient-light py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Customer Stories"
          title="Loved by travellers across Tamil Nadu."
          subtitle="A few words from families, corporates and groups we've driven recently."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {reviews.map((r) => (
            <figure key={r.name} className="relative overflow-hidden rounded-3xl border border-white/60 bg-white/70 p-7 shadow-card backdrop-blur-xl">
              <Quote className="absolute right-5 top-5 size-10 text-ocean/15" />
              <div className="flex gap-0.5 text-amber-400">
                {[1,2,3,4,5].map((i) => <Star key={i} className="size-4 fill-amber-400" />)}
              </div>
              <blockquote className="mt-4 text-base leading-relaxed text-charcoal">"{r.text}"</blockquote>
              <figcaption className="mt-5 border-t border-border pt-4">
                <div className="font-display text-sm font-bold text-navy">{r.name}</div>
                <div className="text-xs text-muted-foreground">{r.trip}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

import {
  Wrench, UserCheck, Headphones, BadgeIndianRupee,
  Sofa, ShieldCheck, Navigation, Sparkles,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const features = [
  { icon: Wrench, title: "Well Maintained Vehicles", desc: "Regular servicing & safety checks." },
  { icon: UserCheck, title: "Experienced Drivers", desc: "Verified, courteous, route-trained." },
  { icon: Headphones, title: "24/7 Customer Support", desc: "On-trip assistance whenever you need." },
  { icon: BadgeIndianRupee, title: "Affordable Pricing", desc: "Transparent rates, no hidden costs." },
  { icon: Sofa, title: "Comfortable Seating", desc: "Reclining, push-back & spacious interiors." },
  { icon: ShieldCheck, title: "Safety First", desc: "Speed-governed, insured, sanitised buses." },
  { icon: Navigation, title: "GPS Tracking", desc: "Live route visibility for peace of mind." },
  { icon: Sparkles, title: "Clean Vehicles", desc: "Sanitised before and after every trip." },
];

export function Specialities() {
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white md:py-28">
      <div aria-hidden className="pointer-events-none absolute -left-20 top-1/2 size-[500px] -translate-y-1/2 rounded-full opacity-25 blur-3xl" style={{ background: "var(--ocean)" }} />
      <div aria-hidden className="pointer-events-none absolute -right-32 -bottom-20 size-[600px] rounded-full opacity-20 blur-3xl" style={{ background: "var(--cyan)" }} />

      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading
          light
          eyebrow="Why Sree Annam"
          title="Comfort, safety and reliability — built into every trip."
          subtitle="The little details that make a long journey actually feel premium."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="group rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl transition hover:bg-white/[0.07] hover:shadow-glow">
              <div className="inline-flex size-11 items-center justify-center rounded-2xl bg-gradient-ocean text-white shadow-glow">
                <Icon className="size-5" />
              </div>
              <h3 className="mt-5 font-display text-base font-bold">{title}</h3>
              <p className="mt-1.5 text-sm text-white/65">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

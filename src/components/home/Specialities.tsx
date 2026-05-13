import {
  Wrench, UserCheck, Headphones, BadgeIndianRupee,
  Sofa, ShieldCheck, Navigation, Sparkles,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const features = [
  { icon: Wrench,            title: "Well Maintained Vehicles", desc: "Regular servicing & safety checks before every trip." },
  { icon: UserCheck,         title: "Experienced Drivers",      desc: "Verified, courteous, route-trained professionals." },
  { icon: Headphones,        title: "24/7 Customer Support",    desc: "On-trip assistance whenever you need it." },
  { icon: BadgeIndianRupee,  title: "Affordable Pricing",       desc: "Transparent rates, no hidden costs — ever." },
  { icon: Sofa,              title: "Comfortable Seating",      desc: "Reclining, push-back & spacious interiors." },
  { icon: ShieldCheck,       title: "Safety First",             desc: "Speed-governed, insured, sanitised buses." },
  { icon: Navigation,        title: "GPS Tracking",             desc: "Live route visibility for peace of mind." },
  { icon: Sparkles,          title: "Clean Vehicles",           desc: "Sanitised before and after every trip." },
];

export function Specialities() {
  return (
    <section className="relative overflow-hidden bg-navy py-24 text-white md:py-32">
      {/* Background blobs */}
      <div aria-hidden className="pointer-events-none absolute -left-24 top-1/2 size-[500px] -translate-y-1/2 rounded-full opacity-20 blur-[100px]" style={{ background: "var(--ocean)" }} />
      <div aria-hidden className="pointer-events-none absolute -right-40 -bottom-20 size-[600px] rounded-full opacity-15 blur-[100px]" style={{ background: "var(--cyan)" }} />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "36px 36px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading
          light
          eyebrow="Why Sree Annam"
          title="Comfort, safety and reliability — built into every trip."
          subtitle="The little details that make a long journey actually feel premium."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="group rounded-2xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur-sm transition duration-300 hover:bg-white/[0.09] hover:border-white/20 hover:shadow-[0_8px_32px_-8px_oklch(0.80_0.14_208/0.3)]"
            >
              <div className="inline-flex size-11 items-center justify-center rounded-xl bg-gradient-ocean text-white shadow-glow">
                <Icon className="size-5" />
              </div>
              <h3 className="mt-5 font-display text-base font-bold leading-tight">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

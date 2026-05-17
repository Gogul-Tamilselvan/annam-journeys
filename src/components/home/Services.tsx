"use client";
import { Building2, Heart, GraduationCap, Mountain, Map, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useIsMobile } from "@/hooks/useIsMobile";

const services = [
  {
    icon: Building2,
    title: "Corporate Hire",
    desc: "Reliable staff transport and executive event logistics for modern businesses.",
    color: "bg-blue-500",
  },
  {
    icon: Heart,
    title: "Wedding Events",
    desc: "Punctual and comfortable transport to ensure your guests arrive in style.",
    color: "bg-rose-500",
  },
  {
    icon: GraduationCap,
    title: "Institutions",
    desc: "Safe and spacious travel solutions for schools, colleges and field trips.",
    color: "bg-indigo-500",
  },
  {
    icon: Mountain,
    title: "Tour Packages",
    desc: "All-inclusive curated journeys to the most scenic spots in South India.",
    color: "bg-emerald-500",
  },
  {
    icon: Map,
    title: "Pilgrimages",
    desc: "Thoughtfully planned temple tours with experienced drivers and clean coaches.",
    color: "bg-amber-500",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function Services({ compact = false }: { compact?: boolean }) {
  const list = compact ? services.slice(0, 3) : services;
  const isMobile = useIsMobile();

  const mobileContainerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.03 } },
  };

  const mobileItemVariants = {
    hidden: { opacity: 0, y: 8 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.2 } },
  };
  
  return (
    <section className="relative overflow-hidden bg-gradient-light-alt py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Our Services"
          title="Transport solutions for every need."
          subtitle="From daily commutes to once-in-a-lifetime celebrations, we've got you covered."
        />

        <motion.div 
          variants={isMobile ? mobileContainerVariants : containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: isMobile ? "0px" : "-100px" }}
          className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {list.map((s) => (
            <motion.div
              key={s.title}
              variants={isMobile ? mobileItemVariants : itemVariants}
              className="group relative overflow-hidden rounded-3xl border border-border bg-white p-8 transition-all hover:-translate-y-1 hover:shadow-glow hover:ring-1 hover:ring-ocean/20"
            >
              <div className="relative mb-6">
                <div className="flex size-14 items-center justify-center rounded-2xl bg-secondary text-navy transition-all group-hover:bg-navy group-hover:text-white group-hover:shadow-lg">
                  <s.icon className="size-6 transition-transform duration-500 group-hover:scale-110" />
                </div>
                <div className={`absolute -right-2 -top-2 size-10 rounded-full ${s.color} opacity-0 blur-xl transition-opacity group-hover:opacity-20`} />
              </div>

              <h3 className="font-display text-xl font-bold text-navy">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground group-hover:text-charcoal transition-colors">
                {s.desc}
              </p>

              <div className="mt-6 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ocean opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-1">
                Learn more <ArrowRight className="size-3" />
              </div>
              
              <div className={`absolute bottom-0 left-0 h-1 w-0 ${s.color} transition-all duration-500 group-hover:w-full`} />
            </motion.div>
          ))}

          {!compact && (
            <motion.div
              variants={isMobile ? mobileItemVariants : itemVariants}
              className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-secondary/20 p-8 text-center transition-all hover:bg-secondary/40"
            >
              <div className="flex size-12 items-center justify-center rounded-full bg-white shadow-sm mb-4">
                <PlusIcon className="size-5 text-ocean" />
              </div>
              <h3 className="font-display text-lg font-bold text-navy">Need something else?</h3>
              <p className="mt-2 text-xs text-muted-foreground">We offer fully customisable plans for any group size or route.</p>
              <button className="mt-6 text-sm font-bold text-ocean hover:underline">Get a custom quote</button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

function PlusIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  );
}

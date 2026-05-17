"use client";
import Link from "next/link";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import { motion, Variants } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useIsMobile } from "@/hooks/useIsMobile";

interface PackageItem {
  id: string;
  title: string;
  slug: string;
  tag?: string;
  duration: string;
  desc?: string;
  image_url?: string | null;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      damping: 25,
      stiffness: 100,
    },
  },
};

export function Packages({ compact = false, packages = [] }: { compact?: boolean; packages?: PackageItem[] }) {
  const list = compact ? packages.slice(0, 6) : packages;
  const isMobile = useIsMobile();

  const mobileContainerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.03 } },
  };

  const mobileItemVariants: Variants = {
    hidden: { opacity: 0, y: 8 },
    visible: { opacity: 1, y: 0, transition: { type: "tween", duration: 0.2 } },
  };

  return (
    <section className="relative bg-gradient-light py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Tour Packages"
          title="Curated journeys across Tamil Nadu."
          subtitle="Custom packages available based on customer needs — share your dates and group size and we'll design the route."
        />

        <motion.div
          variants={isMobile ? mobileContainerVariants : containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: isMobile ? "0px" : "-100px" }}
          className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {list.map((p) => (
            <motion.div key={p.id} variants={isMobile ? mobileItemVariants : itemVariants}>
              <Link
                href={`/packages/${p.slug}`}
                className="group relative block overflow-hidden rounded-3xl shadow-card transition duration-500 hover:-translate-y-2 hover:shadow-glow"
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-secondary">
                  {p.image_url && (
                    <img
                      src={p.image_url}
                      alt={p.title}
                      loading="lazy"
                      width={1024}
                      height={1280}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />
                  )}
                </div>

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/40 to-transparent opacity-80 transition-opacity group-hover:opacity-100" />

                {/* Content */}
                <div className="absolute inset-x-0 bottom-0 p-8 text-white">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex rounded-full bg-white/20 px-3 py-1 text-[10px] font-bold uppercase tracking-wider backdrop-blur-md ring-1 ring-white/20">
                      {p.tag}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[10px] font-medium backdrop-blur-md">
                      <Clock className="size-3" /> {p.duration}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold leading-tight drop-shadow-sm">
                    {p.title}
                  </h3>
                  <p className="mt-2 flex items-center gap-2 text-xs text-white/80 font-medium">
                    <MapPin className="size-3.5 shrink-0 text-cyan" /> {p.desc}
                  </p>

                  <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 text-xs font-bold text-white backdrop-blur-md transition-all hover:bg-white hover:text-navy">
                    View Package <ArrowUpRight className="size-4" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {list.length === 0 && (
          <p className="mt-14 text-center text-muted-foreground">
            Tour packages coming soon. Contact us for custom itineraries.
          </p>
        )}
      </div>
    </section>
  );
}

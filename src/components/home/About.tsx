"use client";
import { CheckCircle2, Shield, Calendar, Users, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import aboutImg from "@/assets/about-team.jpg";
import Link from "next/link";
import { useIsMobile } from "@/hooks/useIsMobile";

const stats = [
  { icon: Shield,   label: "Safe Travel", desc: "Certified drivers" },
  { icon: Calendar, label: "On Time",     desc: "Punctual service" },
  { icon: Users,    label: "Expert Team", desc: "Local travel experts" },
];

export function About({ withCta = false }: { withCta?: boolean }) {
  const isMobile = useIsMobile();

  return (
    <section className="relative overflow-hidden bg-gradient-light-warm py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          
          {/* Left — content block */}
          <motion.div
            initial={{ opacity: 0, x: isMobile ? 0 : -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: isMobile ? 0.3 : 0.8 }}
          >
            <div className="inline-flex rounded-full bg-ocean/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-ocean">
              Our Legacy
            </div>
            <h2 className="mt-6 font-display text-4xl font-extrabold leading-tight text-navy md:text-5xl">
              Travel with confidence, <br />
              <span className="text-ocean">Tamil Nadu's trusted fleet.</span>
            </h2>
            <p className="mt-8 text-lg leading-relaxed text-muted-foreground">
              Since 2013, Sree Annam Travels has been a leader in providing high-quality, 
              dependable transport solutions. We specialize in group travel for every 
              occasion, ensuring your safety and comfort are never compromised.
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {[
                "Modern, well-maintained fleet",
                "24/7 customer support",
                "Professional, verified drivers",
                "Transparent, no-hidden pricing",
              ].map((item, idx) => (
                <motion.div 
                  key={item}
                  initial={{ opacity: 0, y: isMobile ? 0 : 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: isMobile ? idx * 0.02 : 0.2 + idx * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="size-5 shrink-0 text-ocean" />
                  <span className="text-sm font-semibold text-charcoal">{item}</span>
                </motion.div>
              ))}
            </div>

            <div className="mt-12 flex flex-wrap gap-8">
              {stats.map((s, idx) => (
                <motion.div 
                  key={s.label}
                  initial={{ opacity: 0, scale: isMobile ? 1 : 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: isMobile ? idx * 0.02 : 0.4 + idx * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <div className="flex size-12 items-center justify-center rounded-2xl bg-secondary text-ocean shadow-sm ring-1 ring-border">
                    <s.icon className="size-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-navy">{s.label}</div>
                    <div className="text-[11px] font-medium text-muted-foreground">{s.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            {withCta && (
              <motion.div
                initial={{ opacity: 0, y: isMobile ? 0 : 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: isMobile ? 0 : 0.6 }}
                className="mt-12 pt-8 border-t border-border"
              >
                <Link 
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-navy px-8 py-4 text-sm font-bold text-white shadow-soft transition hover:bg-ocean"
                >
                  Plan Your Trip Now <ArrowRight className="size-4" />
                </Link>
              </motion.div>
            )}
          </motion.div>

          {/* Right — image block */}
          <motion.div
            initial={{ opacity: 0, scale: isMobile ? 1 : 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: isMobile ? 0.3 : 0.8 }}
            className="relative"
          >
            <div className="relative z-10 overflow-hidden rounded-[2.5rem] border border-border bg-white p-2 shadow-2xl">
              <img
                src={aboutImg.src}
                alt="Our bus on the road"
                className="rounded-[2.25rem] transition duration-500 hover:scale-105"
              />
            </div>
            
            <div className="absolute -bottom-10 -right-10 size-64 rounded-full bg-ocean/10 blur-3xl" />
            <div className="absolute -top-10 -left-10 size-48 rounded-full bg-cyan/10 blur-3xl" />
            
            <motion.div 
              initial={{ opacity: 0, y: isMobile ? 0 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: isMobile ? 0 : 0.6, duration: isMobile ? 0.2 : 0.6 }}
              className="absolute -bottom-6 -left-6 z-20 rounded-2xl bg-navy p-6 text-white shadow-2xl md:p-8"
            >
              <div className="font-display text-4xl font-extrabold text-cyan">10+</div>
              <div className="mt-1 text-xs font-bold uppercase tracking-widest text-white/60">
                Years of Excellence
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

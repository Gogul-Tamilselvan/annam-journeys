import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Sparkles, Star } from "lucide-react";
import heroBus from "@/assets/hero-bus.jpg";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-hero pb-24 pt-36 text-white md:pt-44">
      {/* glow blobs */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-20 size-[420px] rounded-full opacity-40 blur-3xl" style={{ background: "var(--ocean)" }} />
        <div className="absolute -right-32 bottom-0 size-[520px] rounded-full opacity-30 blur-3xl" style={{ background: "var(--cyan)" }} />
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/85 backdrop-blur">
            <ShieldCheck className="size-3.5 text-cyan" />
            Trusted Tamil Nadu travel partner
          </span>

          <h1 className="mt-5 text-balance font-display text-4xl font-bold leading-[1.05] md:text-6xl">
            Travel Comfortably <br className="hidden md:block" />
            Across <span className="bg-gradient-to-r from-cyan to-sky bg-clip-text text-transparent">Tamil Nadu</span>{" "}
            with Sree Annam.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
            Premium tourist coaches, experienced drivers and curated journeys —
            built for families, corporates, weddings, colleges and pilgrim groups.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-ocean px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:brightness-110"
            >
              Book Your Trip
              <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/packages"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10"
            >
              <Sparkles className="size-4 text-cyan" />
              Explore Packages
            </Link>
          </div>

          {/* trust strip */}
          <div className="mt-10 grid max-w-lg grid-cols-3 gap-4">
            {[
              { k: "12+", v: "Years driving" },
              { k: "10k+", v: "Happy travellers" },
              { k: "4.8★", v: "Customer rating" },
            ].map((s) => (
              <div key={s.v} className="rounded-2xl border border-white/10 bg-white/5 p-3.5 backdrop-blur">
                <div className="font-display text-2xl font-bold text-white">{s.k}</div>
                <div className="text-[11px] uppercase tracking-wider text-white/60">{s.v}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.1 }}
          className="relative"
        >
          <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-tr from-cyan/40 to-ocean/30 blur-2xl" />
          <div className="overflow-hidden rounded-[2rem] border border-white/10 shadow-glow">
            <img
              src={heroBus}
              alt="Luxury Sree Annam Travels coach on a Tamil Nadu coastal road"
              width={1536}
              height={1152}
              className="h-full w-full object-cover"
            />
          </div>

          {/* floating glass cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="absolute -bottom-6 left-6 hidden rounded-2xl glass-dark px-4 py-3 text-white shadow-soft md:block"
          >
            <div className="flex items-center gap-3">
              <div className="flex -space-x-1.5">
                {[1, 2, 3].map((i) => (
                  <Star key={i} className="size-4 fill-amber-300 text-amber-300" />
                ))}
              </div>
              <div className="text-xs">
                <div className="font-semibold">Rated 4.8 / 5</div>
                <div className="text-white/60">by 500+ travellers</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="absolute -top-4 right-4 hidden rounded-2xl glass px-4 py-3 text-navy shadow-soft md:block"
          >
            <div className="text-[11px] uppercase tracking-wider text-ocean">On the road</div>
            <div className="font-display text-sm font-bold">Chennai → Ooty</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

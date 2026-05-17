"use client";
import Link from 'next/link';
import { motion } from "framer-motion";
import { ArrowRight, Phone, Star, MapPin, Users, Shield } from "lucide-react";
import heroBus from "@/assets/hero-bus.jpg";
import { brand } from "@/lib/brand";
import { useIsMobile } from "@/hooks/useIsMobile";

const stats = [
  { icon: Shield, k: "12+",  v: "Years trusted" },
  { icon: Users,  k: "10k+", v: "Happy travellers" },
  { icon: Star,   k: "4.8",  v: "Google rating" },
];

const routes = ["Chennai → Thanjavur", "Chennai → Kumbakonam", "Chennai → Pondy", "Chennai → Sirkali", "Chennai → Mayiladuthurai"];

export function Hero() {
  const isMobile = useIsMobile();
  // On mobile, use minimal delays so content appears quickly
  const d = (desktop: number) => (isMobile ? desktop * 0.2 : desktop);
  const dur = (desktop: number) => (isMobile ? Math.min(desktop, 0.3) : desktop);

  return (
    <section className="relative min-h-screen overflow-hidden">

      {/* ── Full-bleed background image ── */}
      <div className="absolute inset-0">
        <img
          src={heroBus.src}
          alt=""
          aria-hidden
          fetchPriority="high"
          width={1920}
          height={1080}
          className="h-full w-full object-cover object-center"
        />
        {/* Multi-layer overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/75 to-navy/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-navy/40" />
        {/* Subtle noise texture */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />
      </div>

      {/* ── Accent glow blobs ── */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-20 top-1/4 size-[500px] rounded-full opacity-20 blur-[120px]" style={{ background: "var(--ocean)" }} />
        <div className="absolute bottom-0 right-1/4 size-[400px] rounded-full opacity-15 blur-[100px]" style={{ background: "var(--cyan)" }} />
      </div>

      {/* ── Content ── */}
      <div className="relative flex min-h-screen flex-col">

        {/* Main content — vertically centered */}
        <div className="mx-auto flex w-full max-w-7xl flex-1 items-center px-6 pt-28 pb-12">
          <div className="grid w-full items-center gap-16 lg:grid-cols-[1fr_420px]">

            {/* Left — headline block */}
            <motion.div
              initial={{ opacity: 0, x: isMobile ? 0 : -32 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: dur(0.8), ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Eyebrow pill */}
              <motion.div
                initial={{ opacity: 0, y: isMobile ? 0 : 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: d(0.1), duration: dur(0.6) }}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/8 px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-cyan backdrop-blur-sm"
              >
                <span className="size-1.5 animate-pulse rounded-full bg-cyan" />
                Premium Tamil Nadu Travel Since 2006
              </motion.div>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: isMobile ? 0 : 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: d(0.2), duration: dur(0.8), ease: [0.22, 1, 0.36, 1] }}
                className="mt-6 font-display text-5xl font-extrabold leading-[1.06] tracking-tight text-white md:text-6xl lg:text-[4.25rem]"
              >
                Your Journey,<br />
                <span className="relative inline-block">
                  <span className="relative z-10 text-gradient-ocean">Perfectly Planned.</span>
                  {/* Underline accent */}
                  <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 8" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                    <path d="M2 6C60 2 120 1 150 2C180 3 240 6 298 4" stroke="url(#ug)" strokeWidth="3" strokeLinecap="round"/>
                    <defs>
                      <linearGradient id="ug" x1="0" y1="0" x2="300" y2="0" gradientUnits="userSpaceOnUse">
                        <stop stopColor="oklch(0.52 0.14 238)"/>
                        <stop offset="1" stopColor="oklch(0.80 0.14 208)"/>
                      </linearGradient>
                    </defs>
                  </svg>
                </span>
              </motion.h1>

              {/* Sub-copy */}
              <motion.p
                initial={{ opacity: 0, y: isMobile ? 0 : 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: d(0.35), duration: dur(0.7) }}
                className="mt-6 max-w-xl text-base leading-relaxed text-white/65 md:text-lg"
              >
                Premium tourist coaches, experienced drivers and curated journeys —
                built for families, corporates, weddings, colleges and pilgrim groups
                across Tamil Nadu. Every week end bus services both ac non ac.
              </motion.p>

              {/* CTA buttons */}
              <motion.div
                initial={{ opacity: 0, y: isMobile ? 0 : 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: d(0.45), duration: dur(0.6) }}
                className="mt-9 flex flex-wrap items-center gap-3"
              >
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-ocean px-8 py-4 text-sm font-bold text-white shadow-glow transition hover:brightness-110 hover:scale-[1.02] hover:shadow-[0_20px_60px_-10px_oklch(0.52_0.14_238/0.8)]"
                >
                  Book Your Trip
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <a
                  href={`tel:${brand.primaryPhone}`}
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/8 px-7 py-4 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/15 hover:border-white/35"
                >
                  <Phone className="size-4 text-cyan" />
                  {brand.primaryPhone}
                </a>
              </motion.div>

              {/* Popular routes ticker */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: d(0.6), duration: dur(0.6) }}
                className="mt-10 flex flex-wrap items-center gap-2"
              >
                <span className="text-[11px] font-semibold uppercase tracking-wider text-white/40">Popular:</span>
                {routes.map((r) => (
                  <Link
                    key={r}
                    href="/packages"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/6 px-3 py-1.5 text-[11px] font-medium text-white/70 backdrop-blur-sm transition hover:bg-white/14 hover:text-white"
                  >
                    <MapPin className="size-2.5 text-cyan" />
                    {r}
                  </Link>
                ))}
              </motion.div>
            </motion.div>

            {/* Right — stats card panel */}
            <motion.div
              initial={{ opacity: 0, x: 32 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              className="hidden lg:flex flex-col gap-4"
            >
              {/* Stats */}
              {stats.map(({ icon: Icon, k, v }, i) => (
                <motion.div
                  key={v}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.12, duration: 0.6 }}
                  className="flex items-center gap-5 rounded-2xl border border-white/10 bg-white/8 px-6 py-5 backdrop-blur-md"
                >
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-ocean shadow-glow">
                    <Icon className="size-5 text-white" />
                  </div>
                  <div>
                    <div className="font-display text-3xl font-extrabold text-white leading-none">{k}</div>
                    <div className="mt-1 text-xs font-medium uppercase tracking-wider text-white/50">{v}</div>
                  </div>
                </motion.div>
              ))}

              {/* Rating card */}
              <motion.div
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.76, duration: 0.6 }}
                className="rounded-2xl border border-white/10 bg-white/8 px-6 py-5 backdrop-blur-md"
              >
                <div className="flex items-center gap-2 mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="size-5">
                    <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.26-2.634-.73-3.834z"/>
                    <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"/>
                    <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"/>
                    <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571.001-.001.002-.001.003-.002l6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.26-2.634-.73-3.834z"/>
                  </svg>
                  <div className="flex">
                    {[1,2,3,4,5].map((i) => (
                      <Star key={i} className="size-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="ml-1 text-sm font-bold text-white">4.8 / 5</span>
                </div>
                <p className="text-xs leading-relaxed text-white/55 italic">
                  "Excellent service, punctual and very comfortable buses. Highly recommend!"
                </p>
                <div className="mt-3 text-[11px] font-semibold text-white/40 uppercase tracking-wider">
                  500+ Google Reviews
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* ── Bottom stats bar (mobile + desktop) ── */}
        <motion.div
          initial={{ opacity: 0, y: isMobile ? 0 : 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: d(0.7), duration: dur(0.6) }}
          className="relative border-t border-white/10 bg-black/30 backdrop-blur-md lg:hidden"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-white/10 px-6">
            {stats.map(({ k, v }) => (
              <div key={v} className="py-4 text-center">
                <div className="font-display text-xl font-extrabold text-white">{k}</div>
                <div className="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-white/45">{v}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ── Wave divider ── */}
        <div className="relative h-16 overflow-hidden">
          <svg viewBox="0 0 1440 64" fill="none" xmlns="http://www.w3.org/2000/svg"
            className="absolute bottom-0 w-full" preserveAspectRatio="none">
            <path d="M0 64L1440 64L1440 16C1080 56 720 0 360 24C180 36 60 12 0 16Z"
              fill="var(--color-background)" />
          </svg>
        </div>
      </div>
    </section>
  );
}

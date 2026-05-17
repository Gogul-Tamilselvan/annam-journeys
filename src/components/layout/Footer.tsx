import Link from 'next/link';;
import { Phone, MapPin, Mail, Star, ArrowUpRight, Facebook, Instagram, Youtube } from "lucide-react";
import { brand, navLinks } from "@/lib/brand";
import logo from "@/assets/LOGO.svg";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-hero text-white">
      {/* Background glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 size-[700px] -translate-x-1/2 rounded-full opacity-20 blur-[120px]"
        style={{ background: "var(--cyan)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "36px 36px",
        }}
      />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-4">
        {/* Brand */}
        <div className="md:col-span-1">
          <div className="flex items-center gap-3">
            <img src={logo.src} alt="Sree Annam Travels logo" className="size-12 rounded-xl ring-2 ring-white/20 object-contain" />
            <div>
              <div className="font-display text-lg font-bold leading-tight">Sree Annam</div>
              <div className="text-[9px] font-semibold uppercase tracking-[0.22em] text-white/60">Travels</div>
            </div>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-white/60">
            Premium tours & travels across Tamil Nadu — comfortable buses, trusted drivers,
            unforgettable journeys since 2006.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <a
              href={brand.reviewsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3.5 py-2 text-xs font-medium transition hover:bg-white/15"
            >
              <Star className="size-3.5 fill-amber-300 text-amber-300" /> Google Reviews
            </a>
            <a href={brand.socials.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="flex size-8 items-center justify-center rounded-full border border-white/15 bg-white/8 text-white/80 transition hover:bg-white/15 hover:text-white">
              <Facebook className="size-3.5" />
            </a>
            <a href={brand.socials.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="flex size-8 items-center justify-center rounded-full border border-white/15 bg-white/8 text-white/80 transition hover:bg-white/15 hover:text-white">
              <Instagram className="size-3.5" />
            </a>
            <a href={brand.socials.youtube} target="_blank" rel="noreferrer" aria-label="Youtube" className="flex size-8 items-center justify-center rounded-full border border-white/15 bg-white/8 text-white/80 transition hover:bg-white/15 hover:text-white">
              <Youtube className="size-3.5" />
            </a>
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/50">Quick Links</h4>
          <ul className="mt-5 space-y-2.5">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link
                  href={l.to}
                  className="group inline-flex items-center gap-1.5 text-sm text-white/65 transition hover:text-white"
                >
                  <span className="size-1 rounded-full bg-ocean/60 transition group-hover:bg-cyan" />
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/50">Contact</h4>
          <ul className="mt-5 space-y-3.5 text-sm text-white/65">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-cyan" />
              <span className="leading-relaxed">{brand.address}</span>
            </li>
            {brand.phones.map((p) => (
              <li key={p} className="flex items-center gap-2.5">
                <Phone className="size-4 shrink-0 text-cyan" />
                <a href={`tel:${p}`} className="transition hover:text-white">{p}</a>
              </li>
            ))}
            <li className="flex items-center gap-2.5">
              <Mail className="size-4 shrink-0 text-cyan" />
              <a href={`mailto:${brand.email}`} className="break-all transition hover:text-white">{brand.email}</a>
            </li>
          </ul>
        </div>

        {/* Visit */}
        <div>
          <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/50">Visit Us</h4>
          <div className="mt-5 space-y-3">
            <a
              href={brand.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-xl border border-white/12 bg-white/6 px-4 py-3 text-sm transition hover:bg-white/12"
            >
              <MapPin className="size-4 text-cyan" />
              <span>Open in Google Maps</span>
              <ArrowUpRight className="ml-auto size-3.5 text-white/40" />
            </a>
            <a
              href={brand.reviewsUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-xl border border-white/12 bg-white/6 px-4 py-3 text-sm transition hover:bg-white/12"
            >
              <Star className="size-4 text-amber-300" />
              <span>Leave a Review</span>
              <ArrowUpRight className="ml-auto size-3.5 text-white/40" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-5 text-xs text-white/45 md:flex-row">
          <p>© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
          <p>Crafted for premium Tamil Nadu travel experiences.</p>
        </div>
      </div>
    </footer>
  );
}

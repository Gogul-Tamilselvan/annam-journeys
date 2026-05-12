import { Link } from "@tanstack/react-router";
import { Phone, MapPin, Mail, Star } from "lucide-react";
import { brand, navLinks } from "@/lib/brand";
import logo from "@/assets/logo.png";

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-gradient-hero text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 size-[600px] -translate-x-1/2 rounded-full opacity-30 blur-3xl"
        style={{ background: "var(--cyan)" }}
      />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Sree Annam Travels logo" className="size-12 rounded-full ring-2 ring-white/20" />
            <div>
              <div className="font-display text-lg font-bold leading-tight">Sree Annam</div>
              <div className="text-xs uppercase tracking-widest text-white/70">Travels</div>
            </div>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-white/70">
            Premium tours & travels across Tamil Nadu — comfortable buses, trusted drivers,
            unforgettable journeys.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white/90">Quick Links</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-white/70">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="transition hover:text-white">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white/90">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm text-white/70">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-cyan" />
              <span>{brand.address}</span>
            </li>
            {brand.phones.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <Phone className="size-4 text-cyan" />
                <a href={`tel:${p}`} className="transition hover:text-white">{p}</a>
              </li>
            ))}
            <li className="flex items-center gap-2">
              <Mail className="size-4 text-cyan" />
              <a href={`mailto:${brand.email}`} className="transition hover:text-white break-all">{brand.email}</a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white/90">Visit Us</h4>
          <a
            href={brand.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm transition hover:bg-white/10"
          >
            <MapPin className="size-4" /> Open in Google Maps
          </a>
          <a
            href={brand.reviewsUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm transition hover:bg-white/10"
          >
            <Star className="size-4 text-amber-300" /> Google Reviews
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-white/60 md:flex-row">
          <p>© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
          <p>Crafted for premium Tamil Nadu travel experiences.</p>
        </div>
      </div>
    </footer>
  );
}

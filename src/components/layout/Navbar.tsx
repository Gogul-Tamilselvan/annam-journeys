import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import { brand, navLinks } from "@/lib/brand";
import logo from "@/assets/logo.png";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [location.pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-white/90 shadow-[0_2px_24px_-4px_oklch(0.20_0.075_252/0.12)] backdrop-blur-xl"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className={cn(
            "relative size-11 overflow-hidden rounded-full ring-2 transition",
            scrolled ? "ring-ocean/20" : "ring-white/30",
          )}>
            <img src={logo} alt="Sree Annam Travels" className="size-full object-cover" />
          </div>
          <div className="leading-tight">
            <div className={cn(
              "font-display text-[15px] font-bold tracking-tight transition-colors",
              scrolled ? "text-navy" : "text-white drop-shadow",
            )}>
              Sree Annam
            </div>
            <div className={cn(
              "text-[9px] font-semibold uppercase tracking-[0.22em] transition-colors",
              scrolled ? "text-ocean" : "text-cyan/90",
            )}>
              Travels
            </div>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-0.5 lg:flex">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={cn(
                "relative rounded-full px-4 py-2 text-[13px] font-medium transition-colors",
                scrolled ? "text-charcoal hover:text-navy hover:bg-secondary" : "text-white/85 hover:text-white hover:bg-white/10",
              )}
              activeProps={{
                className: cn(
                  "font-semibold",
                  scrolled ? "bg-secondary text-navy" : "bg-white/15 text-white",
                ),
              }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={`tel:${brand.primaryPhone}`}
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-medium transition",
              scrolled
                ? "border-border text-navy hover:bg-secondary"
                : "border-white/20 text-white hover:bg-white/10",
            )}
          >
            <Phone className="size-3.5" /> {brand.primaryPhone}
          </a>
          <a
            href={brand.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-ocean px-5 py-2 text-[13px] font-semibold text-white shadow-glow transition hover:brightness-110"
          >
            <MessageCircle className="size-3.5" /> WhatsApp
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className={cn(
            "inline-flex size-10 items-center justify-center rounded-full transition lg:hidden",
            scrolled ? "bg-secondary text-navy" : "bg-white/12 text-white",
          )}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="lg:hidden">
          <div className="mx-4 mb-4 overflow-hidden rounded-2xl bg-white shadow-soft ring-1 ring-border/50">
            <nav className="flex flex-col p-2">
              {navLinks.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-charcoal transition hover:bg-secondary hover:text-navy"
                  activeProps={{ className: "bg-secondary text-navy font-semibold" }}
                  activeOptions={{ exact: l.to === "/" }}
                >
                  {l.label}
                </Link>
              ))}
            </nav>
            <div className="grid grid-cols-2 gap-2 border-t border-border p-3">
              <a
                href={`tel:${brand.primaryPhone}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-medium text-navy transition hover:bg-secondary"
              >
                <Phone className="size-4" /> Call
              </a>
              <a
                href={brand.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-ocean px-4 py-2.5 text-sm font-semibold text-white shadow-glow"
              >
                <MessageCircle className="size-4" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

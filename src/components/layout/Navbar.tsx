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
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [location.pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "bg-white/80 backdrop-blur-xl shadow-soft" : "bg-transparent",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="Sree Annam Travels" className="size-11 rounded-full ring-2 ring-white/40" />
          <div className="leading-tight">
            <div className={cn("font-display text-base font-bold transition-colors", scrolled ? "text-navy" : "text-white drop-shadow")}>Sree Annam</div>
            <div className={cn("text-[10px] uppercase tracking-[0.2em] transition-colors", scrolled ? "text-ocean" : "text-cyan")}>Travels</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition",
                scrolled ? "text-charcoal hover:bg-secondary" : "text-white/90 hover:bg-white/10",
              )}
              activeProps={{
                className: scrolled
                  ? "bg-secondary text-navy"
                  : "bg-white/15 text-white",
              }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={`tel:${brand.primaryPhone}`}
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition",
              scrolled
                ? "border-border text-navy hover:bg-secondary"
                : "border-white/20 text-white hover:bg-white/10",
            )}
          >
            <Phone className="size-4" /> Call
          </a>
          <a
            href={brand.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-ocean px-4 py-2 text-sm font-semibold text-white shadow-glow transition hover:brightness-110"
          >
            <MessageCircle className="size-4" /> WhatsApp
          </a>
        </div>

        <button
          aria-label="Open menu"
          onClick={() => setOpen((v) => !v)}
          className={cn(
            "inline-flex size-10 items-center justify-center rounded-full lg:hidden",
            scrolled ? "text-navy bg-secondary" : "text-white bg-white/10",
          )}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden">
          <div className="mx-4 mb-3 rounded-2xl bg-white p-4 shadow-soft">
            <nav className="flex flex-col">
              {navLinks.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-charcoal transition hover:bg-secondary"
                  activeProps={{ className: "bg-secondary text-navy" }}
                  activeOptions={{ exact: l.to === "/" }}
                >
                  {l.label}
                </Link>
              ))}
            </nav>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <a href={`tel:${brand.primaryPhone}`} className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-4 py-2.5 text-sm font-medium">
                <Phone className="size-4" /> Call
              </a>
              <a href={brand.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-ocean px-4 py-2.5 text-sm font-semibold text-white">
                <MessageCircle className="size-4" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

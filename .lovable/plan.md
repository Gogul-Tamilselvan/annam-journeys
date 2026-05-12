# Sree Annam Travels — Premium Travel Website Plan

A multi-page, SEO-friendly, premium-feeling travel site inspired by the brand's navy + ocean-blue logo. Built with TanStack Start (existing template), Tailwind v4 design tokens, shadcn/ui, and framer-motion for cinematic motion.

## Design Direction

- **Palette (oklch tokens in `src/styles.css`)**
  - `--background`: near-white with cool tint
  - `--primary` / deep navy: ~oklch(0.22 0.07 250)
  - `--ocean`: ~oklch(0.55 0.13 235)
  - `--sky`: ~oklch(0.78 0.10 230)
  - `--cyan` (accent / CTA): ~oklch(0.78 0.13 210)
  - `--charcoal`: ~oklch(0.30 0.02 250)
  - Dark hero surface: navy gradient (`--gradient-hero`)
  - Soft cyan glow shadow token (`--shadow-glow`)
- **Typography**: Display = "Sora" (bold, modern), Body = "Inter" (clean). Loaded via `<link>` in `__root.tsx` head.
- **Motifs**: rounded-2xl glass cards, soft blue glows, subtle grain, fade-up + parallax hero, sticky transparent navbar that solidifies on scroll.
- Logo copied to `src/assets/logo.png` and used in navbar + footer.

## Information Architecture (separate routes for SSR/SEO)

```
src/routes/
  __root.tsx        layout: Navbar + Outlet + Footer + FloatingActions
  index.tsx         /             Home (hero + highlights of every section)
  about.tsx         /about
  services.tsx      /services
  bus-types.tsx     /bus-types
  packages.tsx      /packages
  tariff.tsx        /tariff
  gallery.tsx       /gallery
  contact.tsx       /contact
```

Each route ships its own `head()` with unique title/description/og tags. Hero image used as og:image where relevant.

## Shared Components (`src/components/`)

- `layout/Navbar.tsx` — transparent → solid on scroll, mobile sheet menu, links above + Call/WhatsApp buttons.
- `layout/Footer.tsx` — navy gradient, logo, quick links, contact, social, Google Maps link.
- `layout/FloatingActions.tsx` — fixed WhatsApp / Call / Google Reviews bubbles with hover lift.
- `home/Hero.tsx` — left content + right luxury bus image, trust badge, CTA pair, animated gradient blobs.
- `home/About.tsx` — two-column with stats (Years, Trips, Buses, Happy Clients).
- `home/Services.tsx` — 10 service glass cards with lucide icons; reused on /services.
- `home/BusTypes.tsx` — bus showcase grid (Mini, AC Luxury, Tempo Traveller, Tourist Bus).
- `home/Packages.tsx` — destination cards (Temple Tour, Ooty, Kodaikanal, Chennai City, Pondicherry, Family).
- `home/Specialities.tsx` — 8-icon feature grid.
- `home/Tariff.tsx` — premium pricing table.
- `home/Testimonials.tsx` — carousel using existing `ui/carousel`.
- `home/Gallery.tsx` — masonry with hover zoom.
- `home/ContactSection.tsx` — form (Name, Phone, Pickup, Destination, Date, Vehicle, Message) + office info + embedded Google Map iframe.
- `ui/SectionHeading.tsx` — eyebrow + heading + subcopy helper.

Form is presentation-only (toast on submit via existing `sonner`); no backend wired (Lovable Cloud not enabled — will mention as upsell at end).

## Imagery

Generate with `imagegen` (fast tier) into `src/assets/`:
- `hero-bus.jpg` — luxury white tourist coach on Tamil Nadu coastal/temple road, cinematic
- `about-team.jpg` — driver greeting family beside coach
- `bus-mini.jpg`, `bus-ac-luxury.jpg`, `bus-tempo.jpg`, `bus-tourist.jpg`
- `pkg-temple.jpg` (Madurai Meenakshi), `pkg-ooty.jpg`, `pkg-kodai.jpg`, `pkg-chennai.jpg`, `pkg-pondy.jpg`, `pkg-family.jpg`
- 6 gallery shots
Logo: copy upload to `src/assets/logo.png`.

## Motion & Effects

- `framer-motion` (add via `bun add`) for fade/slide-up on scroll, hero parallax, card hover lift.
- Glassmorphism via `bg-white/60 backdrop-blur-xl border border-white/40` on light, navy variants on dark.
- Soft cyan radial glows behind hero and section headings.

## Brand / Contact Constants

`src/lib/brand.ts` exports name, phones, email, address, maps URL, WhatsApp link (`https://wa.me/919344010158`), Google review placeholder. Single source of truth used everywhere.

## SEO

- Per-route `head()` with title pattern `"<Page> — Sree Annam Travels | Tamil Nadu Tours"` and unique meta descriptions.
- Single H1 per page; semantic `<section>`/`<header>`/`<footer>`.
- LocalBusiness JSON-LD on home with phone, address, geo (13.12145, 80.25315).
- Alt text on every image.

## Build Order

1. Add deps (`framer-motion`), copy logo, generate images.
2. Update `src/styles.css` with new tokens, fonts, gradients, shadows.
3. Build `__root.tsx` shell (Navbar + Footer + FloatingActions + fonts) with site-wide head defaults.
4. Build shared components.
5. Build each route, composing sections; home shows condensed highlights of all.
6. Verify build, scan preview for layout/spacing issues, refine.

## Out of Scope (this pass)

- Real form submission / database (no Lovable Cloud yet — will offer to enable afterwards for storing enquiries + email notifications).
- Real Google Reviews API (button links to Google search for the business).
- Online booking/payments.

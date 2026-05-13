import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  ScrollRestoration,
} from "@tanstack/react-router";
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { Toaster } from "@/components/ui/sonner";
import { brand } from "@/lib/brand";

const BASE_URL = "https://sreeannamtravels.com";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl font-bold text-navy">404</h1>
        <h2 className="mt-4 font-display text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <a href="/" className="inline-flex items-center justify-center rounded-full bg-gradient-ocean px-5 py-2.5 text-sm font-semibold text-white shadow-glow">
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-xl font-semibold text-foreground">This page didn't load</h1>
        <p className="mt-2 text-sm text-muted-foreground">Something went wrong. Try refreshing or head back home.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white"
          >Try again</button>
          <a href="/" className="rounded-full border border-input px-5 py-2.5 text-sm font-medium">Go home</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const router = useRouter();
  const pathname = router.state.location.pathname;

  // Structured data — LocalBusiness schema
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${BASE_URL}/#business`,
    name: brand.name,
    image: `${BASE_URL}/og-image.jpg`,
    logo: `${BASE_URL}/logo.png`,
    description: "Premium tours & travels across Tamil Nadu — luxury tourist coaches, mini buses & tempo travellers for family, corporate, wedding, college and temple trips.",
    telephone: brand.phones,
    email: brand.email,
    url: BASE_URL,
    priceRange: "₹₹",
    currenciesAccepted: "INR",
    paymentAccepted: "Cash, Bank Transfer, UPI",
    openingHours: "Mo-Su 06:00-22:00",
    address: {
      "@type": "PostalAddress",
      streetAddress: "No 171/239 EH Road, Sharma Nagar, Vyasarpadi",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      postalCode: "600039",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: brand.geo.lat,
      longitude: brand.geo.lng,
    },
    areaServed: [
      { "@type": "State", name: "Tamil Nadu" },
      { "@type": "City", name: "Chennai" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Travel Services",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Corporate Tours" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Wedding Transport" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Temple Tours" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "College IV Trips" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Family Tours" } },
      ],
    },
    sameAs: [brand.reviewsUrl],
  };

  // Inject SEO meta tags into <head> dynamically
  useEffect(() => {
    // Canonical
    let canonical = document.querySelector<HTMLLinkElement>("link[rel='canonical']");
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = `${BASE_URL}${pathname === "/" ? "" : pathname}`;

    // JSON-LD
    let ld = document.querySelector<HTMLScriptElement>("script[data-ld='business']");
    if (!ld) {
      ld = document.createElement("script");
      ld.type = "application/ld+json";
      ld.setAttribute("data-ld", "business");
      document.head.appendChild(ld);
    }
    ld.textContent = JSON.stringify(jsonLd);
  }, [pathname]);

  return (
    <QueryClientProvider client={queryClient}>
      <ScrollRestoration />
      <Navbar />
      <main className="min-h-screen">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <FloatingActions />
      <Toaster richColors position="top-center" />
    </QueryClientProvider>
  );
}

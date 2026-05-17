import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import { Phone, ArrowRight, MapPin, CheckCircle2, Bus, Users, Shield, Clock, Star } from "lucide-react";
import Link from "next/link";
import { brand } from "@/lib/brand";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";
export const dynamicParams = true;

export async function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: page } = await supabase
    .from("seo_pages")
    .select("meta_title, meta_description, keywords, slug")
    .eq("slug", slug)
    .eq("status", "Published")
    .single();

  if (!page) return {};

  return {
    title: page.meta_title,
    description: page.meta_description,
    keywords: page.keywords,
    alternates: {
      canonical: `/${page.slug}`,
    },
    openGraph: {
      title: page.meta_title,
      description: page.meta_description,
      type: "website",
    },
  };
}

export default async function SeoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: page } = await supabase
    .from("seo_pages")
    .select("*")
    .eq("slug", slug)
    .eq("status", "Published")
    .single();

  if (!page) {
    notFound();
  }

  const faq = (page.faq as { question: string; answer: string }[]) || [];
  const paragraphs = (page.content as string)?.split("\n\n").filter((p) => p.trim()) || [];

  // Render markdown-like formatting: **bold** and [text](url)
  function renderFormattedText(text: string) {
    const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
    return parts.map((part, i) => {
      // Bold: **text**
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={i} className="font-bold text-navy">{part.slice(2, -2)}</strong>;
      }
      // Link: [text](url)
      const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch) {
        const [, linkText, url] = linkMatch;
        const isExternal = url.startsWith("http");
        if (isExternal) {
          return <a key={i} href={url} target="_blank" rel="noopener noreferrer" className="font-medium text-ocean underline decoration-ocean/30 underline-offset-2 hover:decoration-ocean transition">{linkText}</a>;
        }
        return <Link key={i} href={url} className="font-medium text-ocean underline decoration-ocean/30 underline-offset-2 hover:decoration-ocean transition">{linkText}</Link>;
      }
      return <span key={i}>{part}</span>;
    });
  }

  const faqSchema = faq.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faq.map((f) => ({
      "@type": "Question",
      "name": f.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.answer,
      },
    })),
  } : null;

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": brand.name,
    "description": page.meta_description,
    "telephone": brand.primaryPhone,
    "email": brand.email,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "No 171/239 EH Road, Sharma Nagar, Vyasarpadi",
      "addressLocality": page.location || "Chennai",
      "addressRegion": "Tamil Nadu",
      "postalCode": "600039",
      "addressCountry": "IN",
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": brand.geo.lat,
      "longitude": brand.geo.lng,
    },
    "url": `https://www.sreeannamtravels.com/${page.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <div className="relative min-h-screen">
        {/* Hero Section - Full width gradient with pattern */}
        <section className="relative overflow-hidden bg-gradient-to-br from-navy via-[#0f2a4a] to-ocean pt-32 pb-24 md:pt-40 md:pb-32">
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
          
          {/* Floating shapes */}
          <div className="absolute top-20 right-10 size-72 rounded-full bg-cyan/10 blur-3xl" />
          <div className="absolute bottom-10 left-10 size-56 rounded-full bg-ocean/10 blur-3xl" />

          <div className="relative mx-auto max-w-7xl px-6">
            <div className="max-w-3xl">
              {page.location && (
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2 backdrop-blur-md">
                  <MapPin className="size-4 text-cyan" />
                  <span className="text-sm font-medium text-white/90">{page.location}</span>
                </div>
              )}
              
              <h1 className="font-display text-4xl font-extrabold text-white md:text-5xl lg:text-6xl leading-[1.1] tracking-tight">
                {page.heading}
              </h1>
              
              {page.subheading && (
                <p className="mt-6 text-lg md:text-xl text-white/60 leading-relaxed max-w-2xl">
                  {page.subheading}
                </p>
              )}

              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href={page.cta_link || "/contact"}
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan to-ocean px-8 py-4 text-sm font-bold text-white shadow-lg shadow-cyan/25 transition-all hover:shadow-xl hover:shadow-cyan/30 hover:scale-[1.02]"
                >
                  {page.cta_text || "Get a Free Quote"}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <a
                  href={`tel:${brand.primaryPhone}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-8 py-4 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white/10"
                >
                  <Phone className="size-4 text-cyan" /> {brand.primaryPhone}
                </a>
              </div>

              {/* Trust badges */}
              <div className="mt-12 flex flex-wrap items-center gap-6 text-white/50">
                <div className="flex items-center gap-2 text-xs font-medium">
                  <CheckCircle2 className="size-4 text-emerald-400" /> 500+ Happy Customers
                </div>
                <div className="flex items-center gap-2 text-xs font-medium">
                  <Shield className="size-4 text-cyan" /> Fully Insured Fleet
                </div>
                <div className="flex items-center gap-2 text-xs font-medium">
                  <Star className="size-4 text-amber-400" /> 4.8★ Google Rating
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Strip */}
        <section className="relative -mt-8 z-10">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: Bus, label: "30-55 Seater Buses", sub: "AC & Non-AC" },
                { icon: MapPin, label: "All Tamil Nadu", sub: "Routes Covered" },
                { icon: Users, label: "All Group Sizes", sub: "Flexible Capacity" },
                { icon: Clock, label: "24/7 Available", sub: "Round the Clock" },
              ].map((item) => (
                <div key={item.label} className="rounded-2xl border border-border bg-white p-5 shadow-lg shadow-navy/5 text-center transition hover:-translate-y-1 hover:shadow-xl">
                  <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-xl bg-ocean/10">
                    <item.icon className="size-6 text-ocean" />
                  </div>
                  <div className="text-sm font-bold text-navy">{item.label}</div>
                  <div className="text-[10px] text-muted-foreground mt-0.5">{item.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-16 lg:grid-cols-3">
              {/* Main content */}
              <div className="lg:col-span-2">
                {/* Featured Image */}
                {page.image_url && (
                  <div className="mb-10 overflow-hidden rounded-3xl border border-border shadow-card">
                    <img
                      src={page.image_url}
                      alt={page.heading || page.title}
                      className="w-full h-auto object-cover"
                    />
                  </div>
                )}

                <article className="space-y-6">
                  {paragraphs.map((para, idx) => (
                    <p key={idx} className="text-base leading-[1.8] text-charcoal/80">
                      {renderFormattedText(para)}
                    </p>
                  ))}
                </article>

                {/* Inline CTA */}
                <div className="mt-12 rounded-3xl bg-gradient-to-r from-navy to-ocean p-8 md:p-10 text-white">
                  <h3 className="font-display text-2xl font-bold">Need a quote?</h3>
                  <p className="mt-2 text-white/70 text-sm">
                    Tell us your travel dates, group size, and destination. We&apos;ll send you the best rate within minutes.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-navy transition hover:scale-[1.02]"
                    >
                      Get Quote <ArrowRight className="size-4" />
                    </Link>
                    <a
                      href={brand.whatsapp}
                      target="_blank"
                      className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
                    >
                      WhatsApp Us
                    </a>
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <aside className="space-y-6">
                {/* Quick Contact Card */}
                <div className="sticky top-24 space-y-6">
                  <div className="rounded-3xl border border-border bg-white p-8 shadow-card">
                    <h3 className="font-display text-lg font-bold text-navy mb-4">Quick Contact</h3>
                    <div className="space-y-4">
                      <a href={`tel:${brand.phones[0]}`} className="flex items-center gap-3 rounded-2xl bg-secondary/50 p-4 transition hover:bg-secondary">
                        <div className="flex size-10 items-center justify-center rounded-xl bg-ocean/10">
                          <Phone className="size-5 text-ocean" />
                        </div>
                        <div>
                          <div className="text-[10px] font-bold uppercase text-muted-foreground">Call Now</div>
                          <div className="text-sm font-bold text-navy">{brand.phones[0]}</div>
                        </div>
                      </a>
                      <a href={`tel:${brand.phones[1]}`} className="flex items-center gap-3 rounded-2xl bg-secondary/50 p-4 transition hover:bg-secondary">
                        <div className="flex size-10 items-center justify-center rounded-xl bg-ocean/10">
                          <Phone className="size-5 text-ocean" />
                        </div>
                        <div>
                          <div className="text-[10px] font-bold uppercase text-muted-foreground">Alternate</div>
                          <div className="text-sm font-bold text-navy">{brand.phones[1]}</div>
                        </div>
                      </a>
                    </div>
                    <Link
                      href="/contact"
                      className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-navy py-3.5 text-sm font-bold text-white transition hover:bg-ocean"
                    >
                      Send Enquiry
                    </Link>
                  </div>

                  {/* Why Choose Us */}
                  <div className="rounded-3xl border border-border bg-white p-8 shadow-card">
                    <h3 className="font-display text-lg font-bold text-navy mb-5">Why Choose Us</h3>
                    <ul className="space-y-4">
                      {[
                        "Transparent km-based pricing",
                        "Well-maintained fleet",
                        "Experienced & trained drivers",
                        "GPS tracking on all buses",
                        "Flexible booking options",
                        "No hidden charges",
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm text-charcoal">
                          <CheckCircle2 className="size-4 shrink-0 text-emerald-500 mt-0.5" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        {faq.length > 0 && (
          <section className="bg-gradient-to-b from-secondary/40 to-white py-20 md:py-28">
            <div className="mx-auto max-w-4xl px-6">
              <div className="text-center mb-12">
                <span className="text-[11px] font-bold uppercase tracking-widest text-ocean">Got Questions?</span>
                <h2 className="mt-3 font-display text-3xl md:text-4xl font-extrabold text-navy">
                  Frequently Asked Questions
                </h2>
              </div>
              <div className="space-y-4">
                {faq.map((item, idx) => (
                  <details
                    key={idx}
                    className="group rounded-2xl border border-border bg-white shadow-sm transition-all open:shadow-lg open:ring-1 open:ring-ocean/10"
                  >
                    <summary className="flex cursor-pointer items-center justify-between p-6 font-bold text-navy text-[15px]">
                      <span className="flex items-start gap-3 pr-4">
                        <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-ocean/10 text-xs font-bold text-ocean mt-0.5">
                          {idx + 1}
                        </span>
                        {item.question}
                      </span>
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary text-ocean transition-transform group-open:rotate-45 group-open:bg-ocean group-open:text-white">
                        <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                        </svg>
                      </span>
                    </summary>
                    <div className="px-6 pb-6 pl-16">
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {item.answer}
                      </p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Final CTA Section */}
        <section className="relative overflow-hidden py-20 md:py-28">
          <div className="absolute inset-0 bg-gradient-to-r from-navy to-ocean opacity-[0.03]" />
          <div className="relative mx-auto max-w-4xl px-6 text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-ocean/10 px-4 py-1.5 text-xs font-bold text-ocean mb-6">
              <Bus className="size-3.5" /> Book Today
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-navy">
              Ready to Book Your Trip{page.location ? ` in ${page.location}` : ""}?
            </h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto leading-relaxed">
              Get the best rates on bus rentals with transparent pricing, experienced drivers, and a well-maintained fleet. Contact us for a free customized quote.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link
                href={page.cta_link || "/contact"}
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-navy to-ocean px-10 py-4 text-sm font-bold text-white shadow-lg shadow-navy/20 transition-all hover:shadow-xl hover:scale-[1.02]"
              >
                {page.cta_text || "Get a Free Quote"}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={brand.whatsapp}
                target="_blank"
                className="inline-flex items-center gap-2 rounded-full border-2 border-emerald-500/20 bg-emerald-50 px-10 py-4 text-sm font-bold text-emerald-600 transition hover:bg-emerald-100 hover:scale-[1.02]"
              >
                Chat on WhatsApp
              </a>
            </div>
            <p className="mt-8 text-xs text-muted-foreground">
              Or call us directly at <a href={`tel:${brand.primaryPhone}`} className="font-bold text-navy hover:text-ocean">{brand.primaryPhone}</a>
            </p>
          </div>
        </section>
      </div>
    </>
  );
}

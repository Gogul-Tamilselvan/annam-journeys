import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import {
  Clock,
  MapPin,
  ChevronRight,
  IndianRupee,
  Calendar,
  Users,
  Phone,
} from "lucide-react";
import Link from "next/link";
import { brand } from "@/lib/brand";
import { ImageLightbox } from "@/components/ui/ImageLightbox";

export const dynamic = "force-dynamic";
export const dynamicParams = true;

export async function generateStaticParams() {
  return [];
}

export default async function PackageDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: pkg } = await supabase
    .from("packages")
    .select("*")
    .eq("slug", slug)
    .single();

  if (!pkg) {
    notFound();
  }

  const itinerary = (pkg.itinerary as { day: string; activity: string }[]) || [];
  const images = (pkg.images as string[]) || (pkg.image_url ? [pkg.image_url] : []);

  return (
    <div className="relative min-h-screen pt-20">
      {/* Breadcrumbs */}
      <div className="bg-secondary/30 py-4">
        <div className="mx-auto max-w-7xl px-6">
          <nav className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
            <Link href="/" className="hover:text-ocean transition">Home</Link>
            <ChevronRight className="size-3" />
            <Link href="/packages" className="hover:text-ocean transition">Packages</Link>
            <ChevronRight className="size-3" />
            <span className="text-navy">{pkg.title}</span>
          </nav>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-12 lg:grid-cols-3">
          {/* Left: Content */}
          <div className="lg:col-span-2">
            {/* Images */}
            {images.length > 0 && (
              <div className="mb-10">
                <ImageLightbox images={images} alt={pkg.title} />
              </div>
            )}
            <div className="mt-4">
              <div className="flex items-center gap-3 mb-4">
                <span className="rounded-full bg-navy/80 px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white">
                  {pkg.tag}
                </span>
                <span className="rounded-full bg-ocean/80 px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white flex items-center gap-1">
                  <Clock className="size-3" /> {pkg.duration}
                </span>
              </div>

              <h1 className="font-display text-4xl font-extrabold text-navy md:text-5xl">{pkg.title}</h1>
              <p className="mt-2 text-sm font-medium text-ocean flex items-center gap-1.5">
                <MapPin className="size-4" /> {pkg.desc}
              </p>

              {pkg.details && (
                <div className="mt-8 border-t border-border pt-8">
                  <h2 className="font-display text-2xl font-bold text-navy mb-4">Tour Overview</h2>
                  <p className="text-lg leading-relaxed text-muted-foreground">{pkg.details}</p>
                </div>
              )}

              {/* Itinerary */}
              {itinerary.length > 0 && (
                <div className="mt-12">
                  <h2 className="font-display text-2xl font-bold text-navy mb-8">Itinerary</h2>
                  <div className="space-y-8 relative before:absolute before:left-[17px] before:top-2 before:bottom-2 before:w-px before:bg-border">
                    {itinerary.map((item, idx) => (
                      <div key={idx} className="relative pl-12">
                        <div className="absolute left-0 top-1 size-9 rounded-full bg-white border-2 border-ocean flex items-center justify-center z-10 shadow-sm">
                          <span className="text-[10px] font-bold text-navy">{idx + 1}</span>
                        </div>
                        <div>
                          <h4 className="font-bold text-navy">{item.day}</h4>
                          <p className="mt-1 text-muted-foreground">{item.activity}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right: Sidebar / Booking */}
          <div className="space-y-6">
            <div className="sticky top-24 rounded-3xl border border-border bg-white p-8 shadow-card">
              <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">
                Starting from
              </div>
              <div className="flex items-center gap-1 text-4xl font-extrabold text-navy">
                <IndianRupee className="size-6 text-ocean" /> {pkg.price}
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                *Prices may vary based on group size and vehicle choice.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3 rounded-2xl bg-secondary/30 p-4">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-white shadow-sm">
                    <Users className="size-5 text-ocean" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase text-muted-foreground">Best for</div>
                    <div className="text-sm font-bold text-navy">Families & Groups</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-secondary/30 p-4">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-white shadow-sm">
                    <Calendar className="size-5 text-ocean" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase text-muted-foreground">Availability</div>
                    <div className="text-sm font-bold text-navy">All Year Round</div>
                  </div>
                </div>
              </div>

              <div className="mt-8 space-y-3">
                <Link
                  href="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-ocean py-4 text-sm font-bold text-white shadow-glow transition hover:scale-[1.02]"
                >
                  Book This Package
                </Link>
                <a
                  href={brand.whatsapp}
                  target="_blank"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-50 py-4 text-sm font-bold text-emerald-600 transition hover:bg-emerald-100"
                >
                  Chat on WhatsApp
                </a>
              </div>

              <div className="mt-6 pt-6 border-t border-border text-center">
                <p className="text-xs font-medium text-muted-foreground flex items-center justify-center gap-1">
                  <Phone className="size-3" /> Need help? Call{" "}
                  <span className="text-navy font-bold">{brand.primaryPhone}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

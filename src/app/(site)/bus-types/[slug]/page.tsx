import { FLEET_DATA } from "@/lib/data";
import { notFound } from "next/navigation";
import { 
  Users, 
  Snowflake, 
  ShieldCheck, 
  Music, 
  MapPin, 
  ChevronRight,
  Phone,
  Info,
  CheckCircle2
} from "lucide-react";
import Link from "next/link";
import { brand } from "@/lib/brand";

export async function generateStaticParams() {
  return FLEET_DATA.map((bus) => ({
    slug: bus.slug,
  }));
}

export default async function VehicleDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const bus = FLEET_DATA.find(b => b.slug === slug);

  if (!bus) {
    notFound();
  }

  return (
    <div className="relative min-h-screen pt-20">
      {/* Breadcrumbs */}
      <div className="bg-secondary/30 py-4">
        <div className="mx-auto max-w-7xl px-6">
          <nav className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
            <Link href="/" className="hover:text-ocean transition">Home</Link>
            <ChevronRight className="size-3" />
            <Link href="/bus-types" className="hover:text-ocean transition">Fleet</Link>
            <ChevronRight className="size-3" />
            <span className="text-navy">{bus.name}</span>
          </nav>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Left: Images */}
          <div className="space-y-6">
            <div className="overflow-hidden rounded-[2.5rem] border border-border shadow-soft aspect-[4/3] relative">
               <img 
                src={bus.img.src} 
                alt={bus.name}
                className="size-full object-cover"
              />
              <div className="absolute top-6 left-6">
                <span className="rounded-full bg-navy/80 px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur-md">
                  {bus.type}
                </span>
              </div>
            </div>
            
            {/* Gallery dummy */}
            <div className="grid grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="aspect-square overflow-hidden rounded-2xl border border-border grayscale hover:grayscale-0 transition duration-300">
                  <img src={bus.img.src} className="size-full object-cover" alt="interior" />
                </div>
              ))}
            </div>
          </div>

          {/* Right: Info */}
          <div className="flex flex-col">
            <div className="mb-2 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-ocean">
               Fleet Details
            </div>
            <h1 className="font-display text-4xl font-extrabold text-navy md:text-5xl">{bus.name}</h1>
            <div className="mt-4 flex items-center gap-4 text-sm font-medium text-charcoal">
               <span className="flex items-center gap-1.5"><Users className="size-4 text-ocean" /> {bus.capacity}</span>
               <span className="h-4 w-px bg-border" />
               <span className="flex items-center gap-1.5"><ShieldCheck className="size-4 text-ocean" /> Fully Insured</span>
            </div>

            <p className="mt-8 text-lg leading-relaxed text-muted-foreground italic">
              "{bus.description}"
            </p>

            {/* Features List */}
            <div className="mt-10">
              <h3 className="flex items-center gap-2 font-display text-lg font-bold text-navy">
                <Info className="size-5 text-ocean" /> Key Features
              </h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {bus.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm font-medium text-charcoal">
                    <CheckCircle2 className="size-4 text-emerald-500" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Technical Specs */}
            <div className="mt-10 rounded-3xl bg-secondary/40 p-6 ring-1 ring-border/50">
              <h3 className="font-display text-base font-bold text-navy mb-4">Technical Specifications</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {Object.entries(bus.specs).map(([k, v]) => (
                  <div key={k}>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{k}</div>
                    <div className="text-sm font-bold text-navy">{v}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Booking CTA */}
            <div className="mt-auto pt-12 flex flex-wrap gap-4">
              <Link 
                href="/contact"
                className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 rounded-full bg-gradient-ocean px-8 py-4 text-sm font-bold text-white shadow-glow transition hover:scale-[1.02] active:scale-[0.98]"
              >
                Check Availability & Book
              </Link>
              <a 
                href={`tel:${brand.primaryPhone}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-white px-8 py-4 text-sm font-bold text-navy transition hover:bg-secondary"
              >
                <Phone className="size-4" /> {brand.primaryPhone}
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

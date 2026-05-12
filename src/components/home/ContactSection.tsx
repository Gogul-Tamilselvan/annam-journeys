import { useState } from "react";
import { toast } from "sonner";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { brand } from "@/lib/brand";

export function ContactSection() {
  const [submitting, setSubmitting] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      (e.target as HTMLFormElement).reset();
      toast.success("Enquiry received!", {
        description: "Our team will reach out shortly. For urgent bookings, call us directly.",
      });
    }, 700);
  }

  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Plan your next journey with us."
          subtitle="Share your trip details — we'll get back with a tailored quote and itinerary."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-5">
          <form
            onSubmit={onSubmit}
            className="rounded-3xl border border-border bg-card p-6 shadow-card lg:col-span-3 md:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name" name="name" placeholder="Your name" required />
              <Field label="Phone number" name="phone" type="tel" placeholder="10-digit mobile" required />
              <Field label="Pickup location" name="pickup" placeholder="e.g. Vyasarpadi, Chennai" />
              <Field label="Destination" name="destination" placeholder="e.g. Madurai" />
              <Field label="Travel date" name="date" type="date" />
              <Field label="Vehicle type" name="vehicle" placeholder="e.g. AC Tempo Traveller" />
            </div>
            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal">
                Message
              </label>
              <textarea
                name="message"
                rows={4}
                placeholder="Tell us about your group size, dates and any special requirements"
                className="w-full rounded-2xl border border-input bg-background px-4 py-3 text-sm outline-none transition focus:border-ocean focus:ring-4 focus:ring-cyan/20"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-ocean px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:brightness-110 disabled:opacity-60"
            >
              {submitting ? "Sending…" : "Send Enquiry"} <Send className="size-4" />
            </button>
          </form>

          <div className="lg:col-span-2">
            <div className="rounded-3xl bg-gradient-hero p-7 text-white shadow-soft">
              <h3 className="font-display text-xl font-bold">Reach us directly</h3>
              <ul className="mt-5 space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 size-4 text-cyan" />
                  <span>{brand.address}</span>
                </li>
                {brand.phones.map((p) => (
                  <li key={p} className="flex items-center gap-3">
                    <Phone className="size-4 text-cyan" />
                    <a href={`tel:${p}`} className="hover:underline">{p}</a>
                  </li>
                ))}
                <li className="flex items-center gap-3">
                  <Mail className="size-4 text-cyan" />
                  <a href={`mailto:${brand.email}`} className="break-all hover:underline">{brand.email}</a>
                </li>
              </ul>
            </div>

            <div className="mt-4 overflow-hidden rounded-3xl border border-border shadow-card">
              <iframe
                title="Sree Annam Travels location"
                src={brand.mapsEmbed}
                width="100%"
                height="280"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label, name, type = "text", placeholder, required,
}: { label: string; name: string; type?: string; placeholder?: string; required?: boolean }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal">
        {label}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-input bg-background px-4 py-3 text-sm outline-none transition focus:border-ocean focus:ring-4 focus:ring-cyan/20"
      />
    </div>
  );
}

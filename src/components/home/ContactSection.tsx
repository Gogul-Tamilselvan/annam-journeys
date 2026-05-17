"use client";
import { useState } from "react";
import { toast } from "sonner";
import { Phone, Mail, MapPin, Send, MessageCircle } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { brand } from "@/lib/brand";
import { createClient } from "@/lib/supabase/client";

export function ContactSection() {
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const leadData = {
      name: formData.get("name") as string,
      phone: formData.get("phone") as string,
      pickup: formData.get("pickup") as string,
      destination: formData.get("destination") as string,
      travel_date: (formData.get("date") as string) || null,
      duration: formData.get("days") as string,
      vehicle_type: formData.get("vehicle") as string,
      message: formData.get("message") as string,
      status: "New",
    };

    try {
      const supabase = createClient();
      const { error } = await supabase.from("leads").insert(leadData);

      if (error) throw error;

      form.reset();
      toast.success("Enquiry received!", {
        description: "Our team will reach out shortly. For urgent bookings, call us directly.",
      });
    } catch {
      toast.error("Failed to send enquiry", {
        description: "Please try again or call us directly.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="relative bg-gradient-light-warm py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Plan your next journey with us."
          subtitle="Share your trip details — we'll get back with a tailored quote and itinerary."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-5">
          {/* Form */}
          <form
            onSubmit={onSubmit}
            className="rounded-2xl border border-border bg-white p-6 shadow-card lg:col-span-3 md:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name"       name="name"        placeholder="Your name"                required />
              <Field label="Phone number"    name="phone"       type="tel" placeholder="10-digit mobile" required />
              <Field label="Pickup location" name="pickup"      placeholder="e.g. Vyasarpadi, Chennai" />
              <Field label="Destination"     name="destination" placeholder="e.g. Madurai" />
              <Field label="Travel date"     name="date"        type="date" />
              <Field label="Duration"        name="days"        placeholder="How many days trip?" />
              <Field label="Vehicle type"    name="vehicle"     placeholder="e.g. 40 Seater AC Bus" />
            </div>

            <div className="mt-4">
              <label htmlFor="message" className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-charcoal">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                placeholder="Tell us about your group size, dates and any special requirements"
                className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition focus:border-ocean focus:ring-4 focus:ring-ocean/15 resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-ocean px-7 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:brightness-110 disabled:opacity-60"
            >
              {submitting ? "Sending…" : "Send Enquiry"} <Send className="size-4" />
            </button>
          </form>

          {/* Contact info */}
          <div className="flex flex-col gap-4 lg:col-span-2">
            <div className="rounded-2xl bg-gradient-hero p-7 text-white shadow-soft">
              <h3 className="font-display text-xl font-bold">Reach us directly</h3>
              <p className="mt-1 text-sm text-white/65">We respond fast — usually within the hour.</p>

              <ul className="mt-6 space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/10">
                    <MapPin className="size-4 text-cyan" />
                  </div>
                  <span className="text-white/80 leading-relaxed">{brand.address}</span>
                </li>
                {brand.phones.map((p) => (
                  <li key={p} className="flex items-center gap-3">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/10">
                      <Phone className="size-4 text-cyan" />
                    </div>
                    <a href={`tel:${p}`} className="font-medium text-white hover:text-cyan transition">{p}</a>
                  </li>
                ))}
                <li className="flex items-center gap-3">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/10">
                    <Mail className="size-4 text-cyan" />
                  </div>
                  <a href={`mailto:${brand.email}`} className="break-all font-medium text-white hover:text-cyan transition">{brand.email}</a>
                </li>
              </ul>

              <a
                href={brand.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                <MessageCircle className="size-4" /> Chat on WhatsApp
              </a>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border shadow-card">
              <iframe
                title="Sree Annam Travels location"
                src={brand.mapsEmbed}
                width="100%"
                height="240"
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
      <label htmlFor={name} className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-charcoal">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition focus:border-ocean focus:ring-4 focus:ring-ocean/15"
      />
    </div>
  );
}

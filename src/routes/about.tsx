import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/home/About";
import { Specialities } from "@/components/home/Specialities";
import { Testimonials } from "@/components/home/Testimonials";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Sree Annam Travels | Tamil Nadu Tours" },
      { name: "description", content: "Learn about Sree Annam Travels — a Chennai-based premium travel company serving Tamil Nadu with comfortable buses and trusted drivers since 2013." },
      { property: "og:title", content: "About Sree Annam Travels" },
      { property: "og:description", content: "Tamil Nadu's trusted travel partner for family, corporate and pilgrim journeys." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHeader title="About Sree Annam Travels" subtitle="A decade of comfortable, trusted journeys across Tamil Nadu." />
      <About withCta />
      <Specialities />
      <Testimonials />
    </>
  );
}

function PageHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <section className="relative overflow-hidden bg-gradient-hero pb-16 pt-36 text-white md:pt-44">
      <div aria-hidden className="pointer-events-none absolute -right-32 -bottom-20 size-[600px] rounded-full opacity-25 blur-3xl" style={{ background: "var(--cyan)" }} />
      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <span className="inline-flex rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-cyan">Sree Annam Travels</span>
        <h1 className="mt-5 font-display text-4xl font-bold leading-tight md:text-6xl">{title}</h1>
        <p className="mx-auto mt-4 max-w-2xl text-base text-white/75 md:text-lg">{subtitle}</p>
      </div>
    </section>
  );
}

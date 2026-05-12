export function PageHeader({
  eyebrow, title, subtitle,
}: { eyebrow?: string; title: string; subtitle?: string }) {
  return (
    <section className="relative overflow-hidden bg-gradient-hero pb-16 pt-36 text-white md:pt-44">
      <div aria-hidden className="pointer-events-none absolute -left-24 top-0 size-[420px] rounded-full opacity-30 blur-3xl" style={{ background: "var(--ocean)" }} />
      <div aria-hidden className="pointer-events-none absolute -right-32 -bottom-20 size-[600px] rounded-full opacity-25 blur-3xl" style={{ background: "var(--cyan)" }} />
      <div className="relative mx-auto max-w-4xl px-6 text-center">
        {eyebrow && (
          <span className="inline-flex rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-cyan">
            {eyebrow}
          </span>
        )}
        <h1 className="mt-5 text-balance font-display text-4xl font-bold leading-tight md:text-6xl">{title}</h1>
        {subtitle && <p className="mx-auto mt-4 max-w-2xl text-base text-white/75 md:text-lg">{subtitle}</p>}
      </div>
    </section>
  );
}

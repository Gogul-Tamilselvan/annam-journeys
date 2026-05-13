export function PageHeader({
  eyebrow, title, subtitle,
}: { eyebrow?: string; title: string; subtitle?: string }) {
  return (
    <section className="relative overflow-hidden bg-gradient-hero pb-20 pt-36 text-white md:pt-48">
      {/* Blobs */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 top-0 size-[480px] rounded-full opacity-30 blur-[90px]" style={{ background: "var(--ocean)" }} />
        <div className="absolute -right-40 -bottom-20 size-[600px] rounded-full opacity-22 blur-[100px]" style={{ background: "var(--cyan)" }} />
        <div
          className="absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "36px 36px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        {eyebrow && (
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-cyan backdrop-blur-sm">
            <span className="size-1.5 rounded-full bg-cyan" />
            {eyebrow}
          </span>
        )}
        <h1 className="mt-5 text-balance font-display text-4xl font-bold leading-tight md:text-6xl">{title}</h1>
        {subtitle && (
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">{subtitle}</p>
        )}
      </div>

      {/* Wave */}
      <div className="absolute bottom-0 left-0 right-0 h-14 overflow-hidden">
        <svg viewBox="0 0 1440 56" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute bottom-0 w-full" preserveAspectRatio="none">
          <path d="M0 56L1440 56L1440 18C1200 52 960 0 720 18C480 36 240 0 0 18L0 56Z" fill="var(--color-background)" />
        </svg>
      </div>
    </section>
  );
}

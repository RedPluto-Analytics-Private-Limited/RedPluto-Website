export function PageHeader({ label, title, intro, children }) {
  return (
    <section className="relative overflow-hidden text-center py-10 md:py-14 px-4 sm:px-6 bg-gradient-to-br from-card via-chart-2/10 to-background border-b border-border">
      <div className="drift-glow" aria-hidden="true" />
      <div className="absolute inset-0 bg-grid-pattern opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" aria-hidden="true" />
      <div className="relative enter-stagger">
        {label && (
          <p className="eyebrow mb-3">{label}</p>
        )}
        <h1
          className="text-gradient max-w-4xl mx-auto pb-1 text-4xl md:text-5xl font-bold tracking-tight text-balance"
          data-testid="text-page-title"
        >
          {title}
        </h1>
        {intro && (
          <p className="max-w-2xl mx-auto mt-4 text-lg text-muted-foreground leading-relaxed text-pretty">
            {intro}
          </p>
        )}
        {children && (
          <div className="mt-6 flex flex-wrap justify-center gap-4">{children}</div>
        )}
      </div>
    </section>
  );
}

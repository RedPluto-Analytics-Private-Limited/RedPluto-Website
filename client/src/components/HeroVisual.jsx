import { verticals } from "@/lib/verticals";

const panels = {
  "product-innovation": (
    <div className="grid grid-cols-2 gap-2">
      {["from-chart-3/60", "from-chart-3/40", "from-chart-3/30", "from-chart-3/50"].map((from) => (
        <span key={from} className={`h-11 rounded-md bg-gradient-to-br ${from} to-chart-3/10`} />
      ))}
    </div>
  ),
  "digital-engineering": (
    <div className="space-y-2.5 rounded-md bg-primary/5 p-3">
      {["w-3/4 bg-primary/60", "w-1/2 ml-4 bg-chart-2/50", "w-2/3 ml-4 bg-primary/30", "w-2/5 ml-8 bg-chart-3/50", "w-1/3 bg-primary/60"].map((line) => (
        <span key={line} className={`block h-2 rounded-full ${line}`} />
      ))}
    </div>
  ),
  "embedded-engineering": (
    <div className="space-y-2">
      {["w-24", "w-16", "w-20"].map((width) => (
        <span key={width} className="flex items-center gap-3 rounded-md border border-border p-1.5">
          <span className="w-5 h-5 rounded-full bg-gradient-to-br from-primary/40 to-chart-2/60" />
          <span className={`h-2 rounded-full bg-muted ${width}`} />
        </span>
      ))}
    </div>
  ),
  "technology-advisory": (
    <svg className="w-full h-24" viewBox="0 0 160 96" fill="none">
      <path d="M12 80 C 50 80, 45 48, 80 48 S 110 16, 148 16" stroke="hsl(var(--chart-4))" strokeWidth="3" strokeDasharray="6 5" />
      {[[12, 80], [80, 48], [148, 16]].map(([cx, cy]) => (
        <circle key={cx} cx={cx} cy={cy} r="7" fill="hsl(var(--chart-4))" />
      ))}
    </svg>
  ),
};

// Decorative only: one panel per business vertical, with no figures or claims.
export function HeroVisual() {
  return (
    <div className="relative mx-auto hidden sm:block w-full max-w-lg" aria-hidden="true">
      <div className="absolute -inset-6 rounded-full bg-gradient-to-br from-primary/10 to-chart-2/20 blur-3xl" />
      <div className="relative grid grid-cols-2 gap-4">
        {verticals.map(({ id, icon: Icon, tile, title }, i) => (
          <div key={id} className={`surface-static p-5 shadow-xl ${i % 2 ? "translate-y-4" : "-translate-y-2"}`}>
            <div className="flex items-center gap-3 mb-4 min-h-10">
              <span className={`w-9 h-9 shrink-0 rounded-lg flex items-center justify-center ${tile}`}>
                <Icon className="w-5 h-5" />
              </span>
              <span className="text-sm font-semibold leading-tight">{title}</span>
            </div>
            {panels[id]}
          </div>
        ))}
      </div>
    </div>
  );
}

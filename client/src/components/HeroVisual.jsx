import { AudioLines, CalendarDays, Check, Code2, FileLock2, UserCheck, Users, Wheat } from "lucide-react";
import { products } from "@/lib/products";
import { verticals } from "@/lib/verticals";

const productIcons = {
  docsnx: FileLock2,
  exponx: CalendarDays,
  udyamnx: Wheat,
  "cpluto-ai": AudioLines,
};

const codeLines = ["w-3/4 bg-primary/60", "w-1/2 ml-4 bg-chart-2/50", "w-2/3 ml-4 bg-primary/30", "w-1/3 bg-primary/60"];

const teams = [
  { icon: UserCheck, label: "Forward Deployed Engineers" },
  { icon: Users, label: "Dedicated Teams" },
  { icon: Code2, label: "IT Staff" },
];

const roadmap = [
  { label: "Assess", cx: 12, cy: 80, x: 4, y: 64, anchor: "start" },
  { label: "Plan", cx: 80, cy: 48, x: 80, y: 68, anchor: "middle" },
  { label: "Modernize", cx: 148, cy: 16, x: 156, y: 56, anchor: "end" },
];

const roadmapPath = "M12 80 C 50 80, 45 48, 80 48 S 110 16, 148 16";

// Animation delay in seconds, read by the hero-* classes in index.css.
const delay = (seconds) => ({ "--d": `${seconds.toFixed(2)}s` });

const panels = {
  "product-innovation": (
    <div className="grid flex-1 grid-cols-2 gap-2">
      {products.map(({ id, name }, i) => {
        const Icon = productIcons[id];
        return (
          <span
            key={id}
            style={delay(0.5 + i * 0.15)}
            className="hero-pop relative flex min-h-14 flex-col items-center justify-center gap-1 overflow-hidden rounded-md bg-gradient-to-br from-chart-3/25 to-chart-3/5 px-1 py-2 text-center"
          >
            <span className="hero-glow absolute inset-0 bg-chart-3/20 opacity-0" style={delay(2.5 + i * 2)} />
            {Icon && <Icon className="relative h-4 w-4 shrink-0 text-chart-3" />}
            <span className="relative text-xs font-medium leading-tight">{name}</span>
          </span>
        );
      })}
    </div>
  ),
  "digital-engineering": (
    <div className="flex flex-1 flex-col justify-between gap-3">
      <div className="flex flex-1 flex-col justify-center gap-2.5 rounded-md bg-primary/5 p-3">
        {codeLines.map((line, i) => (
          <span key={line} className="flex items-center gap-1.5">
            <span className={`hero-wipe block h-2 rounded-full ${line}`} style={delay(0.6 + i * 0.25)} />
            {i === codeLines.length - 1 && <span className="hero-cursor h-3.5 w-0.5 bg-primary" style={delay(2.2)} />}
          </span>
        ))}
      </div>
      <div className="flex justify-between gap-1 text-xs font-medium">
        {["Design", "Build", "Deploy"].map((step, i) => (
          <span key={step} className="hero-pop flex items-center gap-1" style={delay(1.6 + i * 0.2)}>
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            {step}
          </span>
        ))}
      </div>
    </div>
  ),
  "embedded-engineering": (
    <div className="flex flex-1 flex-col justify-center gap-2">
      {teams.map(({ icon: Icon, label }, i) => (
        <span
          key={label}
          style={delay(0.8 + i * 0.2)}
          className="hero-slide flex min-h-10 items-center gap-2 rounded-md border border-border p-1.5"
        >
          <span className="relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-chart-2/15 text-chart-2">
            <span className="hero-ring absolute inset-0 rounded-full bg-chart-2/40 opacity-0" style={delay(2.5 + i * 1.3)} />
            <Icon className="relative h-3.5 w-3.5" />
          </span>
          <span className="flex-1 text-xs font-medium leading-tight">{label}</span>
          <Check className="hero-pop h-3.5 w-3.5 shrink-0 text-chart-2" style={delay(1.5 + i * 0.2)} />
        </span>
      ))}
    </div>
  ),
  "technology-advisory": (
    <svg className="my-auto w-full overflow-visible" viewBox="0 0 160 96" fill="none">
      <mask id="hero-roadmap-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="160" height="96">
        <path className="hero-draw" style={delay(0.9)} d={roadmapPath} pathLength="1" stroke="white" strokeWidth="8" />
      </mask>
      <path d={roadmapPath} mask="url(#hero-roadmap-mask)" stroke="hsl(var(--chart-4))" strokeWidth="3" strokeDasharray="6 5" />
      <circle className="hero-ring" style={delay(2.6)} cx="148" cy="16" r="7" fill="hsl(var(--chart-4))" opacity="0" />
      {roadmap.map(({ label, cx, cy, x, y, anchor }, i) => (
        <g key={label} className="hero-pop" style={delay(0.8 + i * 0.6)}>
          <circle cx={cx} cy={cy} r="7" fill="hsl(var(--chart-4))" />
          <text x={x} y={y} textAnchor={anchor} fontSize="10" fontWeight="500" fill="currentColor">
            {label}
          </text>
        </g>
      ))}
    </svg>
  ),
};

// Decorative only: one panel per business vertical. The labels repeat content found
// further down the page, so the whole visual is hidden from assistive technology.
export function HeroVisual() {
  return (
    <div className="hero-visual relative mx-auto hidden sm:block w-full max-w-lg" aria-hidden="true">
      <div className="absolute -inset-6 rounded-full bg-gradient-to-br from-primary/10 to-chart-2/20 blur-3xl" />
      <div className="relative grid grid-cols-2 gap-4">
        {verticals.map(({ id, icon: Icon, tile, title }, i) => (
          <div key={id} className={i % 2 ? "translate-y-4" : "-translate-y-2"}>
            <div className="hero-rise surface-static flex h-full flex-col p-5 shadow-xl" style={delay(i * 0.12)}>
              <div className="flex items-center gap-3 mb-4 min-h-10">
                <span className={`w-9 h-9 shrink-0 rounded-lg flex items-center justify-center ${tile}`}>
                  <Icon className="w-5 h-5" />
                </span>
                <span className="text-sm font-semibold leading-tight">{title}</span>
              </div>
              {panels[id]}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

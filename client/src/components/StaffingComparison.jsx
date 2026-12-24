import { Check, Minus } from "lucide-react";

const columns = [
  {
    title: "Traditional staffing",
    subtitle: "Fills a skill gap",
    icon: Minus,
    points: [
      "Provides people who match a skill list",
      "Works through tasks you define and assign",
      "You turn business needs into requirements",
      "Success means the role is filled",
    ],
  },
  {
    title: "Forward Deployed Engineering",
    subtitle: "Drives an outcome",
    icon: Check,
    highlight: true,
    points: [
      "Provides engineers who learn your business problem",
      "Works directly with your business and technology teams",
      "Engineers turn the problem into a working solution",
      "Success means the solution is live and in use",
    ],
  },
];

export function StaffingComparison() {
  return (
    <div className="grid sm:grid-cols-2 gap-4 text-left">
      {columns.map(({ title, subtitle, icon: Icon, highlight, points }) => (
        <div
          key={title}
          className={`surface-static p-6 text-foreground ${highlight ? "border-2 !border-chart-2 shadow-xl" : ""}`}
        >
          <h3 className="font-semibold text-lg">{title}</h3>
          <p className="text-sm text-muted-foreground mb-5">{subtitle}</p>
          <ul className="space-y-3">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm leading-relaxed">
                <Icon className={`w-4 h-4 mt-1 shrink-0 ${highlight ? "text-chart-2" : "text-muted-foreground"}`} />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

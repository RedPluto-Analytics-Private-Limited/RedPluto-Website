import { Check, Minus } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";

const columns = [
  {
    title: "Traditional Staffing",
    subtitle: "Fills a Skill Gap",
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
    subtitle: "Drives an Outcome",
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
    <ScrollReveal stagger className="grid sm:grid-cols-2 gap-4 text-left">
      {columns.map(({ title, subtitle, icon: Icon, highlight, points }) => (
        <div
          key={title}
          className={`surface-static p-5 text-foreground ${highlight ? "border-2 !border-chart-2 shadow-xl" : ""}`}
        >
          <h3 className="font-semibold text-lg">{title}</h3>
          <p className="text-sm text-muted-foreground mb-4">{subtitle}</p>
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
    </ScrollReveal>
  );
}

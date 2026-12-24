import { Compass, PackageCheck, Rocket, UserPlus } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";

const models = [
  {
    icon: PackageCheck,
    title: "Project-Based Development",
    text: "We take a defined scope from planning through delivery.",
    fit: "You know what you need built",
  },
  {
    icon: Rocket,
    title: "Forward Deployed Engineers",
    text: "Our engineers embed with your team and own the solution from problem to production.",
    fit: "You have a problem, not yet a specification",
  },
  {
    icon: UserPlus,
    title: "Resource Augmentation",
    text: "Specialists or a dedicated team join your roadmap, short-term or long-term.",
    fit: "You have a plan but need more capacity",
  },
  {
    icon: Compass,
    title: "Consulting",
    text: "Focused advice, assessments, and roadmaps before you commit to a build.",
    fit: "You need direction before you invest",
  },
];

export function EngagementModels({ tint = false }) {
  return (
    <section id="engagement-models" className={`section scroll-mt-16 ${tint ? "section-tint" : ""}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Engagement Models" intro="Start with the model that fits today, and change it as your needs change" />
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {models.map(({ icon: Icon, title, text, fit }) => (
            <div key={title} className="surface-card p-6 flex flex-col">
              <div className="icon-tile mb-5">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-5">{text}</p>
              <p className="mt-auto pt-4 border-t border-border text-sm">
                <span className="block font-semibold text-link">Best when</span>
                {fit}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

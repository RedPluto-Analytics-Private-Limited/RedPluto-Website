import { IconHeading } from "@/components/IconHeading";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SectionHeading } from "@/components/SectionHeading";
import { Code2, Handshake, Layers, Target } from "lucide-react";

const benefits = [
  {
    icon: Target,
    title: "Outcome-Driven Delivery",
    description: "We agree what success looks like before we start, and measure the work against it.",
  },
  {
    icon: Code2,
    title: "Engineers Who Ship",
    description: "The team that advises you also builds and runs its own products, so advice comes from practice.",
  },
  {
    icon: Handshake,
    title: "Flexible Engagement",
    description: "Hand over a project, embed our engineers, or add a specialist. Change the model as you go.",
  },
  {
    icon: Layers,
    title: "Breadth Across the Stack",
    description: "Data, AI, applications, ERP, and cloud under one roof, with fewer handovers between vendors.",
  },
];

export function BenefitsSection() {
  return (
    <section className="section section-tint">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Why RedPluto"
          intro="What you can expect when you work with us"
          testId="text-benefits-title"
        />
        
        <ScrollReveal stagger className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {benefits.map(({ icon, title, description }, index) => (
            <div key={title} className="surface-card p-5">
              <IconHeading icon={icon} title={title} testId={`text-benefit-${index}`} />
              <p className="text-muted-foreground leading-relaxed">{description}</p>
            </div>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}

import { ScrollReveal } from "@/components/ScrollReveal";

export function SectionHeading({ label, title, intro, testId }) {
  return (
    <ScrollReveal className="text-center mb-8">
      {label && <p className="eyebrow mb-3">{label}</p>}
      <h2 className="section-title" data-testid={testId}>{title}</h2>
      {intro && <p className="section-intro mx-auto">{intro}</p>}
    </ScrollReveal>
  );
}

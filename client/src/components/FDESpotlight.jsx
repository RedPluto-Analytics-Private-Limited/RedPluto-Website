import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ScrollReveal";
import { StaffingComparison } from "@/components/StaffingComparison";

const steps = [
  { title: "Embed", text: "Engineers join your business and technology teams." },
  { title: "Understand", text: "They learn the problem, the process, and the systems around it." },
  { title: "Build", text: "They design, develop, and integrate a working solution." },
  { title: "Own", text: "They deploy it, improve it, and answer for the result." },
];

export function FDESpotlight() {
  return (
    <section className="brand-panel section !border-x-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <ScrollReveal>
            <p className="eyebrow mb-3">Embedded Engineering & Talent</p>
            <h2 className="text-4xl md:text-5xl xl:text-6xl font-bold tracking-tight text-balance mb-4" data-testid="text-fde-title">
              Build Your Team in 72 Hours.
            </h2>
            <p className="text-lg leading-relaxed mb-6 text-foreground">
              Extend your engineering capability without a long recruitment cycle. Bring in Forward
              Deployed Engineers who own delivery, a dedicated team, or individual specialists for as
              long as you need them.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg">
                <Link href="/staffing">
                  Build Your Team
                  <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-background">
                <Link href="/staffing#fde">Hire FDE Engineers</Link>
              </Button>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Timelines depend on role, skills, and engagement scope.
            </p>
          </ScrollReveal>

          <StaffingComparison />
        </div>

        {/* On wide screens a line is drawn through the step numbers, left to right. */}
        <ScrollReveal className="relative mt-12">
          <span className="draw-line absolute inset-x-0 top-0 hidden h-0.5 origin-left bg-chart-2 lg:block" aria-hidden="true" />
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8">
            {steps.map(({ title, text }, i) => (
              <li key={title} className="surface-static relative p-5 pt-7">
                <span className="absolute -top-4 left-5 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground" aria-hidden="true">{i + 1}</span>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </li>
            ))}
          </ol>
        </ScrollReveal>
      </div>
    </section>
  );
}

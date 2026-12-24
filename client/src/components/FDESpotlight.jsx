import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { StaffingComparison } from "@/components/StaffingComparison";

const steps = [
  { title: "Embed", text: "Engineers join your business and technology teams." },
  { title: "Understand", text: "They learn the problem, the process, and the systems around it." },
  { title: "Build", text: "They design, develop, and integrate a working solution." },
  { title: "Own", text: "They deploy it, improve it, and answer for the result." },
];

export function FDESpotlight() {
  return (
    <section className="brand-panel !border-x-0 py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <p className="eyebrow mb-4">Embedded Engineering & Talent</p>
            <h2 className="text-4xl md:text-5xl xl:text-6xl font-bold tracking-tight text-balance mb-6" data-testid="text-fde-title">
              Build Your Team in 72 Hours.
            </h2>
            <p className="text-lg leading-relaxed mb-8 text-foreground">
              Extend your engineering capability without a long recruitment cycle. Bring in Forward
              Deployed Engineers who own delivery, a dedicated team, or individual specialists for as
              long as you need them.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg">
                <Link href="/contact?interest=embedded-engineering">
                  Build Your Team
                  <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-background">
                <Link href="/contact?interest=fde">Hire FDE Engineers</Link>
              </Button>
            </div>
            <p className="mt-5 text-sm text-muted-foreground">
              Timelines depend on role, skills, and engagement scope.
            </p>
          </div>

          <StaffingComparison />
        </div>

        <ol className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map(({ title, text }, i) => (
            <li key={title} className="surface-static p-5">
              <span className="text-sm font-semibold text-link" aria-hidden="true">0{i + 1}</span>
              <h3 className="mt-1 text-lg font-semibold">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>

        <p className="mt-8">
          <Link href="/staffing#fde" className="inline-flex items-center gap-2 font-medium underline underline-offset-4">
            See how Forward Deployed Engineering works
            <ArrowRight className="w-4 h-4" />
          </Link>
        </p>
      </div>
    </section>
  );
}

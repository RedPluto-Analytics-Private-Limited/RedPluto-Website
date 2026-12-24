import { Button } from "@/components/ui/button";
import { HeroVisual } from "@/components/HeroVisual";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "wouter";

const stats = [
  { value: "50+", label: "Projects Delivered" },
  { value: "30+", label: "Expert Team" },
  { value: "15+", label: "Industries Served" },
  { value: "98%", label: "Client Satisfaction" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-card via-chart-2/10 to-background">
      <div className="absolute inset-0 bg-grid-pattern opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-12 lg:pt-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-background border border-primary/20 shadow-sm mb-6">
              <Sparkles className="w-4 h-4 shrink-0 text-[hsl(var(--brand-red))]" />
              <span className="text-sm font-medium text-link">Your Data, Our Expertise</span>
            </div>

            <h1 className="text-gradient text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight text-balance pb-2 mb-4">
              Start-to-Outcome as a Service
            </h1>

            <p className="text-xl font-semibold max-w-xl mx-auto lg:mx-0 mb-4">
              From Strategy to Outcomes. Technology. Engineering. Execution.
            </p>

            <p className="text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
              Bring us the business challenge. We help you define the solution, engineer it, deploy
              it, and stay until it delivers, with our own products, software teams, embedded
              engineers, and consultants.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Button asChild size="lg" className="w-full sm:w-auto sm:min-w-[200px]" data-testid="button-hero-contact">
                <Link href="/contact">
                  Talk to Our Experts
                  <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="w-full sm:w-auto sm:min-w-[200px] bg-background" data-testid="button-hero-build-team">
                <Link href="/contact?interest=embedded-engineering">
                  Build Your Team
                  <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>

          <HeroVisual />
        </div>

        <dl className="surface-static mt-14 grid grid-cols-2 md:grid-cols-4 gap-y-6 py-6 md:divide-x divide-border">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col-reverse text-center px-2">
              <dt className="text-sm text-muted-foreground">{stat.label}</dt>
              <dd className="text-3xl md:text-4xl font-bold text-primary mb-1" data-testid={`text-stat-${index}`}>
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

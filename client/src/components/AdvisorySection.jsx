import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

import { ScrollReveal } from "@/components/ScrollReveal";
import { advisoryServices } from "@/lib/verticals";

export function AdvisorySection() {
  return (
    <section className="section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-8 items-center">
          <ScrollReveal>
            <h2 className="section-title mb-4" data-testid="text-advisory-title">
              Technology Advisory
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Choose the right technology before you spend on it. Our consultants also build, so the
              roadmap you get is one that can be delivered.
            </p>
            <Button asChild size="lg">
              <Link href="/advisory">
                View Advisory Services
                <ArrowRight />
              </Link>
            </Button>
          </ScrollReveal>

          <ScrollReveal as="ul" stagger className="lg:col-span-2 grid sm:grid-cols-2 gap-3">
            {advisoryServices.map(({ icon: Icon, title }, index) => (
              <li key={title} className="surface-card flex items-center gap-4 p-3" data-testid={`item-advisory-${index}`}>
                <span className="icon-tile">
                  <Icon className="w-5 h-5" />
                </span>
                <span className="font-medium">{title}</span>
              </li>
            ))}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

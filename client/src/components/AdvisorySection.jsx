import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

import { advisoryServices } from "@/lib/verticals";

export function AdvisorySection() {
  return (
    <section className="section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-12 items-center">
          <div>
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
          </div>

          <ul className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
            {advisoryServices.map(({ icon: Icon, title }, index) => (
              <li key={title} className="surface-static flex items-center gap-4 p-4" data-testid={`item-advisory-${index}`}>
                <span className="icon-tile">
                  <Icon className="w-5 h-5" />
                </span>
                <span className="font-medium">{title}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

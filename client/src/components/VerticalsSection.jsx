import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check } from "lucide-react";
import { Link } from "wouter";
import { coreMessage, verticals } from "@/lib/verticals";

export function VerticalsSection() {
  return (
    <section className="section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title={coreMessage}
          intro="Four verticals, one partner accountable from the first conversation to the result"
          testId="text-verticals-title"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {verticals.map(({ icon: Icon, accent, tile, check, title, category, badge, description, points, href, cta }) => (
            <div key={href} className={`surface-card border-t-4 ${accent} p-6 flex flex-col`}>
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${tile}`}>
                <Icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold">{title}</h3>
              <p className="mt-1 mb-4 text-sm font-medium text-muted-foreground">{category}</p>
              {badge && (
                <p className="mb-4 self-start rounded-full bg-chart-2/10 border border-chart-2/30 px-3 py-1 text-sm font-semibold">
                  {badge}
                </p>
              )}
              <p className="text-muted-foreground leading-relaxed mb-6">{description}</p>
              <ul className="space-y-3 mb-8">
                {points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <Check className={`w-5 h-5 mt-0.5 flex-shrink-0 ${check}`} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <Button asChild className="mt-auto self-start">
                <Link href={href}>
                  {cta}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

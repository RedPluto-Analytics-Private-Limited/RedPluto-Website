import { Fragment } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check } from "lucide-react";
import { Link } from "wouter";
import { ScrollReveal } from "@/components/ScrollReveal";
import { corePhrases, verticals } from "@/lib/verticals";

function CoreMessage() {
  return corePhrases.map(({ lead, word, bar }, i) => (
    <Fragment key={word}>
      <span className="block sm:inline-block">
        {lead}{" "}
        <span className="relative inline-block">
          <span className="text-gradient">{word}.</span>
          <span
            className={`draw-line absolute inset-x-0 -bottom-0.5 h-1 origin-left rounded-full ${bar}`}
            style={{ "--line-d": `${0.4 + i * 0.25}s` }}
            aria-hidden="true"
          />
        </span>
      </span>{" "}
      {i === 1 && <br className="hidden sm:block" />}
    </Fragment>
  ));
}

export function VerticalsSection() {
  return (
    <section className="section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="What We Do"
          title={<span className="block leading-snug"><CoreMessage /></span>}
          intro="Four ways to work with us, and one partner accountable from the first conversation to the final result."
          testId="text-verticals-title"
        />

        <ScrollReveal stagger className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {verticals.map(({ icon: Icon, accent, tile, check, title, category, badge, description, points, href, cta }) => (
            <div key={href} className={`surface-card border-t-4 ${accent} p-5 flex flex-col`}>
              <div className="flex items-center gap-4 mb-4">
                <div className={`w-12 h-12 shrink-0 rounded-xl flex items-center justify-center ${tile}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold leading-snug">{title}</h3>
                  <p className="text-sm font-medium text-muted-foreground">{category}</p>
                </div>
              </div>
              {badge && (
                <p className="mb-4 self-start rounded-full bg-chart-2/10 border border-chart-2/30 px-3 py-1 text-sm font-semibold">
                  {badge}
                </p>
              )}
              <p className="text-muted-foreground leading-relaxed mb-4">{description}</p>
              <ul className="space-y-2 mb-6">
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
        </ScrollReveal>
      </div>
    </section>
  );
}

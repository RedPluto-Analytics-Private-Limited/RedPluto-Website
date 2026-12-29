import { SectionHeading } from "@/components/SectionHeading";
import { ScrollReveal } from "@/components/ScrollReveal";
import { ExpertiseCard } from "./ExpertiseCard";
import { Button } from "@/components/ui/button";
import { ArrowRight, Bot } from "lucide-react";
import { Link } from "wouter";
import { engineeringServices } from "@/lib/verticals";

const [agentic, ...services] = engineeringServices;

export function ExpertiseSection() {
  return (
    <section className="section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Digital Engineering"
          intro="Custom software, from the first requirement to long-term maintenance"
          testId="text-expertise-title"
        />
        
        <ScrollReveal className="surface-static border-primary/40 p-5 md:p-6 mb-6 flex flex-col md:flex-row md:items-center gap-6">
          <div className="w-16 h-16 shrink-0 rounded-2xl brand-panel flex items-center justify-center">
            <Bot className="w-8 h-8" />
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold mb-2">{agentic.title}</h3>
            <p className="text-muted-foreground leading-relaxed max-w-3xl">{agentic.description}</p>
          </div>
          <Button asChild size="lg" className="self-start md:self-center">
            <Link href={agentic.href}>
              Explore Agentic AI
              <ArrowRight />
            </Link>
          </Button>
        </ScrollReveal>

        <ScrollReveal stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((item, index) => (
            <ExpertiseCard key={index} {...item} />
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Link } from "wouter";

export function CTASection({
  title = "Let's Turn Your Ideas Into Outcomes.",
  flush = false, // drop the top padding when the section above has the same background
  interest,
  cta = "Talk to Our Experts",
  text = "Tell us about the product, project, or team you have in mind. We will help you work out the next step.",
}) {
  return (
    <section className={`section ${flush ? "!pt-0" : ""}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="brand-panel rounded-2xl px-6 py-10 md:px-16 text-center shadow-lg">
          <h2 className="max-w-3xl mx-auto text-3xl md:text-4xl font-bold tracking-tight text-balance mb-4" data-testid="text-cta-title">
            {title}
          </h2>
          <p className="text-lg max-w-2xl mx-auto mb-6 text-pretty">
            {text}
          </p>
          <Button asChild size="lg" className="min-w-[200px]" data-testid="button-cta-contact">
            <Link href={interest ? `/contact?interest=${interest}` : "/contact"}>
              {cta}
              <ArrowRight />
            </Link>
          </Button>
        </ScrollReveal>
      </div>
    </section>
  );
}

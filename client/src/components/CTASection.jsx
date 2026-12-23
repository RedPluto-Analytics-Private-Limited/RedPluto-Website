import { Button } from "@/components/ui/button";
import { ArrowRight, Mail } from "lucide-react";
import { Link } from "wouter";

export function CTASection() {
  return (
    <section className="py-24 bg-gradient-to-br from-primary/10 via-accent/5 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="text-cta-title">
            Reach out to our Team today for Data Analytics Consultation and Solutions!
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Transform your business with data-driven insights. Let's discuss how we can help you achieve your goals.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact">
              <Button
                size="lg"
                className="gap-2 min-w-[200px]"
                data-testid="button-cta-contact"
              >
                Contact Us
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            {/* <Button size="lg" variant="outline" className="gap-2 min-w-[200px]" data-testid="button-cta-schedule">
              <Mail className="w-5 h-5" />
              Schedule a Call
            </Button> */}
          </div>
        </div>
      </div>
    </section>
  );
}

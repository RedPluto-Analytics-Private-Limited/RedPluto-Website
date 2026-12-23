import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "wouter";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/10 to-background" />

      <div className="absolute inset-0 bg-grid-pattern opacity-[0.02]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 hover-elevate">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-primary">Transforming Data Into Business Intelligence</span>
        </div>

        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
          <span className="bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent">
            Your Data, Our Expertise
          </span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8 leading-relaxed">
          We are not just a company; we are the spark that ignites business transformation. 
          Centered on innovation, strategy, and tangible results, we offer a distinctive mix of 
          advanced data analytics, artificial intelligence, business intelligence, and Data Warehousing.
        </p>

        <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-12">
          We are your strategic partners in harnessing the full potential of your data.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/contact">
            <Button size="lg" className="gap-2 min-w-[200px]" data-testid="button-get-started">
              Get Started
              <ArrowRight className="w-5 h-5" />
            </Button>
            </Link>
          <Link href="/products">
            <Button size="lg" variant="outline" className="min-w-[200px] backdrop-blur-sm" data-testid="button-learn-more">
              Learn More
            </Button>
            </Link>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          {[
            { value: "50+", label: "Projects Delivered" },
            { value: "30+", label: "Expert Team" },
            { value: "15+", label: "Industries Served" },
            { value: "98%", label: "Client Satisfaction" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2" data-testid={`text-stat-${index}`}>
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
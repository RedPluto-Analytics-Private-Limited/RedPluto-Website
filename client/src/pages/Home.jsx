import { Hero } from "@/components/Hero";
import { VerticalsSection } from "@/components/VerticalsSection";
import { ExpertiseSection } from "@/components/ExpertiseSection";
import { AdvisorySection } from "@/components/AdvisorySection";
import { BenefitsSection } from "@/components/BenefitsSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { CTASection } from "@/components/CTASection";
import { EngagementModels } from "@/components/EngagementModels";
import { FDESpotlight } from "@/components/FDESpotlight";
import { IndustriesSection } from "@/components/IndustriesSection";
import { ProductsSection } from "@/components/ProductsSection";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SmoothScroll } from "@/components/SmoothScroll";

export default function Home() {
  return (
    <div>
      <SmoothScroll />
      <Hero />
      <ScrollReveal>
        <VerticalsSection />
      </ScrollReveal>
      <ScrollReveal>
        <FDESpotlight />
      </ScrollReveal>
      <ScrollReveal>
        <ExpertiseSection />
      </ScrollReveal>
      <ScrollReveal>
        <ProductsSection />
      </ScrollReveal>
      <ScrollReveal>
        <AdvisorySection />
      </ScrollReveal>
      <ScrollReveal>
        <BenefitsSection />
      </ScrollReveal>
      <ScrollReveal>
        <IndustriesSection tint={false} />
      </ScrollReveal>
      <ScrollReveal>
        <EngagementModels tint />
      </ScrollReveal>
      <ScrollReveal>
        <TestimonialsSection />
      </ScrollReveal>
      <ScrollReveal>
        <CTASection flush />
      </ScrollReveal>
    </div>
  );
}

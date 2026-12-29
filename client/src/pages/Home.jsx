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
import { SmoothScroll } from "@/components/SmoothScroll";

export default function Home() {
  return (
    <div>
      <SmoothScroll />
      <Hero />
      <VerticalsSection />
      <FDESpotlight />
      <ExpertiseSection />
      <ProductsSection />
      <AdvisorySection />
      <BenefitsSection />
      <IndustriesSection tint={false} />
      <EngagementModels tint />
      <TestimonialsSection />
      <CTASection flush />
    </div>
  );
}

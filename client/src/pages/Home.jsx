import { Hero } from "@/components/Hero";
import { ExpertiseSection } from "@/components/ExpertiseSection";
import { AdvisorySection } from "@/components/AdvisorySection";
import { BenefitsSection } from "@/components/BenefitsSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { CTASection } from "@/components/CTASection";
import { ContactForm } from "@/components/ContactForm";
import { ScrollReveal } from "@/components/ScrollReveal";
import { BackToTop } from "@/components/BackToTop";
import { SmoothScroll } from "@/components/SmoothScroll";

export default function Home() {
  return (
    <div>
      <SmoothScroll />
      <Hero />
      <ScrollReveal>
        <ExpertiseSection />
      </ScrollReveal>
      <ScrollReveal>
        <AdvisorySection />
      </ScrollReveal>
      <ScrollReveal>
        <BenefitsSection />
      </ScrollReveal>
      <ScrollReveal>
        <TestimonialsSection />
      </ScrollReveal>
      <ScrollReveal>
        <CTASection />
      </ScrollReveal>
      {/* <ScrollReveal>
        <ContactForm />
      </ScrollReveal>
      <BackToTop /> */}
    </div>
  );
}

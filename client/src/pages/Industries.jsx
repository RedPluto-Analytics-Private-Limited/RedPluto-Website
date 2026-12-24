import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/PageHeader";
import { IndustriesSection } from "@/components/IndustriesSection";
import { CTASection } from "@/components/CTASection";

export default function Industries() {
  return (
    <div>
      <PageHeader
        label="Industries"
        title="Industries & Use Cases"
        intro="Practical ways our products, engineers, and consultants help different kinds of businesses."
      >
        <Button asChild size="lg">
          <Link href="/contact">Talk to Our Experts</Link>
        </Button>
      </PageHeader>
      <h2 className="sr-only">Industries we support</h2>
      <IndustriesSection heading={false} tint={false} />
      <CTASection
        flush
        title="Working in a different industry?"
        text="Tell us the problem you want to solve. We will tell you plainly whether we are the right fit."
      />
    </div>
  );
}

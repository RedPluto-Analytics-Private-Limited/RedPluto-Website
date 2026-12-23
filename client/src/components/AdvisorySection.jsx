import { Card } from "@/components/ui/card";
import { Check } from "lucide-react";

const advisoryItems = [
  "Modern Data Architecture and Data Strategy",
  "Enterprise DevOps and Data Maturity Roadmap",
  "Cloud Analytics and Migration Strategy",
  "Business Intelligence and Predictive Modeling",
  "Report Automation and Data processing strategy",
  "Advocacy on Vendor, Platform, People and Tools",
];

export function AdvisorySection() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="text-advisory-title">
              Advisory and Consulting
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Our expert consultants bring deep industry knowledge and technical expertise to guide your data transformation journey.
            </p>
            <div className="space-y-4">
              {advisoryItems.map((item, index) => (
                <div key={index} className="flex items-start gap-3 hover-elevate p-3 rounded-md transition-all" data-testid={`item-advisory-${index}`}>
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-base font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
          
          <Card className="p-8 lg:p-12 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
            <div className="space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold">Trusted by Industry Leaders</h3>
              <p className="text-muted-foreground leading-relaxed">
                Our advisory services have helped numerous organizations achieve their data transformation goals, 
                resulting in measurable business outcomes and competitive advantages.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div>
                  <div className="text-3xl font-bold text-primary">50%</div>
                  <div className="text-sm text-muted-foreground">Cost Reduction</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary">3x</div>
                  <div className="text-sm text-muted-foreground">Faster Insights</div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

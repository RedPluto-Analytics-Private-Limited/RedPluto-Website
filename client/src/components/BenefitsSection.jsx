import { Card } from "@/components/ui/card";
import { TrendingUp, Zap, Lightbulb, HeadphonesIcon, Users } from "lucide-react";

const benefits = [
  {
    icon: TrendingUp,
    title: "Informed Decision-Making",
    description: "Harness the power of advanced analytics to transform raw data into actionable insights, empowering well-informed decision making across all organizational tiers.",
  },
  {
    icon: Zap,
    title: "Enhanced Operational Efficiency",
    description: "Streamline operations with data engineering and automation, leading to potential cost reductions of up to 50% resulting in overall boost in operational efficiency.",
  },
  {
    icon: Lightbulb,
    title: "Innovation Through AI and ML",
    description: "Implement state-of-the-art AI and machine learning models to proactively predict trends, identify growth opportunities, and maintain a competitive edge.",
  },
  {
    icon: HeadphonesIcon,
    title: "Technology Strategy and Advisory",
    description: "Address your existing IT challenges by choosing our advisory services led by industry experts.",
  },
  {
    icon: Users,
    title: "Customized Staffing Solutions",
    description: "Our proficiency in staffing and talent solutions ensures access to the suitable skill set for your data initiatives, cultivating a culture of innovation within your team while reducing costs by up to 30%.",
  },
];

export function BenefitsSection() {
  return (
    <section className="py-24 bg-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="text-benefits-title">
            Elevating Business Growth with Data-Driven Strategies
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Transform your organization with our comprehensive data solutions
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <Card key={index} className="p-8 hover:shadow-lg transition-all hover-elevate">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-6">
                <benefit.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3" data-testid={`text-benefit-${index}`}>
                {benefit.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {benefit.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

import { ExpertiseCard } from "./ExpertiseCard";
import { 
  Brain, 
  BarChart3, 
  Cloud, 
  Database, 
  PieChart, 
  ShieldCheck, 
  GitBranch, 
  Building2, 
  Smartphone 
} from "lucide-react";

const expertiseItems = [
  {
    icon: Brain,
    title: "Generative AI and ML",
    description: "Revolutionizing industries with optimization and automation using AI and ML.",
  },
  {
    icon: BarChart3,
    title: "Data Analytics",
    description: "Extract valuable insights from your data using advanced analytics techniques and tools.",
  },
  {
    icon: Cloud,
    title: "Cloud Transformation",
    description: "Modernize your infrastructure and migrate to the cloud for enhanced scalability, flexibility, and cost-efficiency.",
  },
  {
    icon: Database,
    title: "Data Engineering",
    description: "Optimize your data pipelines, enable efficient data storage, processing, and retrieval with end-to-end data engineering solutions.",
  },
  {
    icon: PieChart,
    title: "Data Visualization",
    description: "Transform complex data into visual representations that are easy to understand and interpret.",
  },
  {
    icon: ShieldCheck,
    title: "Data Governance",
    description: "Ensure the privacy, security, and compliance of your data assets with our comprehensive data governance framework.",
  },
  {
    icon: GitBranch,
    title: "ETL and Data Warehousing",
    description: "Specializing in comprehensive end-to-end ETL and Data Warehousing development.",
  },
  {
    icon: Building2,
    title: "ERP Application",
    description: "Custom-built ERP solutions to streamline processes, enable efficient resource management, and drive data-driven decision-making.",
  },
  {
    icon: Smartphone,
    title: "Web and Mobile Development",
    description: "Develop cost-effective Mobile app on IOS and Android, and cost-effective websites.",
  },
];

export function ExpertiseSection() {
  return (
    <section className="py-24 bg-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="text-expertise-title">
            Our Expertise
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive solutions to transform your data into actionable insights
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {expertiseItems.map((item, index) => (
            <ExpertiseCard key={index} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}

import { Link } from "wouter";
import { ArrowRight, FileSpreadsheet, GitBranch, Scale, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/PageHeader";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SectionHeading } from "@/components/SectionHeading";
import { ExpertiseCard } from "@/components/ExpertiseCard";
import { CTASection } from "@/components/CTASection";
import { advisoryServices } from "@/lib/verticals";
import GenAi from "../assets/genai.svg";
import Advocacy from "../assets/Advocacy.svg";
import Business from "../assets/Business_Intelligence.svg";

const featuredImages = [GenAi, Advocacy, Business];
const featured = advisoryServices.slice(0, featuredImages.length);
const services = advisoryServices.slice(featuredImages.length);

const specialist = [
  {
    icon: TrendingUp,
    title: "Business Intelligence & Predictive Modeling",
    description: "Identify what drives performance, forecast sales and revenue, and bring the results into planning through clear dashboards.",
  },
  {
    icon: FileSpreadsheet,
    title: "Report Automation & Data Processing",
    description: "Bring data from several sources together and replace manual reports with ones that arrive on time and reconcile.",
  },
  {
    icon: Scale,
    title: "Vendor, Platform, People & Tools",
    description: "Compare vendors and platforms, including open technologies, and plan the skills your team needs to run them.",
  },
  {
    icon: GitBranch,
    title: "DevOps & Data Maturity Roadmap",
    description: "Assess how you build, release, and manage data today, then set out the next practical improvements.",
  },
];

export default function Advisory_Consulting() {
  return (
    <div>
      <PageHeader
        label="Technology Advisory"
        title="Technology Decisions You Can Act On"
        intro="We help you select the right technology, optimize operations, modernize systems, and turn strategy into a roadmap that can be delivered."
      >
        <Button asChild size="lg">
          <Link href="/contact?interest=technology-advisory">Talk to Our Experts</Link>
        </Button>
      </PageHeader>

      <section className="section max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="AI, Agentic AI & ERP Consulting" intro="Clear direction on the decisions that are hardest to reverse" />
        <ScrollReveal stagger className="grid md:grid-cols-3 gap-6">
          {featured.map(({ title, description }, i) => (
            <div key={title} className="surface-card overflow-hidden">
              <div className="flex justify-center bg-primary/5 p-4">
                <img src={featuredImages[i]} alt="" loading="lazy" className="h-40 w-full object-contain" />
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-xl">{title}</h3>
                <p className="mt-2 text-muted-foreground leading-relaxed">{description}</p>
              </div>
            </div>
          ))}
        </ScrollReveal>
      </section>

      <section className="section section-tint">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Strategy, Architecture & Operations" intro="Advice that covers the technology and the way your business runs on it" />
          <ScrollReveal stagger className="flex flex-wrap justify-center gap-6">
            {services.map((item) => (
              <div key={item.title} className="w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] grid">
                <ExpertiseCard {...item} />
              </div>
            ))}
          </ScrollReveal>
        </div>
      </section>

      <section className="section max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Data & Platform Specialties" intro="Focused engagements that draw on our data background" />
        <ScrollReveal stagger className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {specialist.map((item) => (
            <ExpertiseCard key={item.title} {...item} />
          ))}
        </ScrollReveal>
        <p className="mt-6 text-center text-muted-foreground">
          Want engineers who can also build it?{" "}
          <Link href="/staffing#fde" className="inline-flex items-center gap-1 font-medium text-link hover:underline">
            See Forward Deployed Engineering
            <ArrowRight className="w-4 h-4" />
          </Link>
        </p>
      </section>

      <CTASection flush interest="technology-advisory" />
    </div>
  );
}

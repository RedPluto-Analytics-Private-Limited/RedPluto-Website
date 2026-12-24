import { Link } from "wouter";
import {
  Brain,
  Building2,
  CalendarRange,
  Check,
  Cloud,
  Database,
  Layers,
  PieChart,
  Rocket,
  Smartphone,
  SlidersHorizontal,
  UserPlus,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { ExpertiseCard } from "@/components/ExpertiseCard";
import { EngagementModels } from "@/components/EngagementModels";
import { StaffingComparison } from "@/components/StaffingComparison";
import { CTASection } from "@/components/CTASection";

const fdePoints = [
  "Work directly with your business and technology teams",
  "Understand the real business challenge and the technical constraints",
  "Translate the problem into a working technology solution",
  "Take part in architecture, development, integration, and deployment",
  "Keep improving the solution once people are using it",
  "Take ownership of execution and focus on the business outcome",
];

const offerings = [
  { icon: Rocket, title: "Forward Deployed Engineers (FDE)", description: "Engineers who embed with your team and carry a business problem through to a working solution." },
  { icon: UserPlus, title: "IT Staff Augmentation", description: "Skilled professionals who join your existing team and follow your process and tools." },
  { icon: Users, title: "Dedicated Engineering Teams", description: "A stable team that works only on your roadmap and builds up knowledge of your systems." },
  { icon: Layers, title: "Technical Resource Augmentation", description: "Specialists in areas such as data, AI, cloud, or ERP for the work your team cannot cover today." },
  { icon: SlidersHorizontal, title: "Flexible Staffing Models", description: "Adjust team size, skills, and working model as priorities shift." },
  { icon: CalendarRange, title: "Short-Term & Long-Term Engagements", description: "Cover a deadline or a single project, or extend your team for the long run." },
];

const skills = [
  { icon: Brain, title: "AI & Machine Learning", description: "Agentic AI, model development, NLP, computer vision, and AI assistants." },
  { icon: Database, title: "Data Engineering", description: "Data pipelines, ETL, governance, data lakes, and warehousing." },
  { icon: PieChart, title: "BI & Visualization", description: "Dashboards, reporting, and business intelligence." },
  { icon: Cloud, title: "Cloud & DevOps", description: "Cloud migration, CI/CD, Kubernetes, and infrastructure as code." },
  { icon: Smartphone, title: "Web & Mobile Development", description: "Web applications, iOS and Android apps, and UI/UX design." },
  { icon: Building2, title: "ERP Development", description: "Custom ERP modules, integrations, and process workflows." },
];

function CardSection({ id, title, intro, items, tint }) {
  return (
    <section id={id} className={`section scroll-mt-16 ${tint ? "section-tint" : ""}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title={title} intro={intro} />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <ExpertiseCard key={item.title} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Staffing() {
  return (
    <div>
      <PageHeader
        label="Embedded Engineering & Talent"
        title="Build Your Team in 72 Hours."
        intro="Forward Deployed Engineers, dedicated teams, and specialists who extend your engineering capability without a long recruitment process."
      >
        <Button asChild size="lg">
          <Link href="/contact?interest=embedded-engineering">Build Your Team</Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/contact?interest=fde">Hire FDE Engineers</Link>
        </Button>
        <p className="w-full text-sm text-muted-foreground">Timelines depend on role, skills, and engagement scope.</p>
      </PageHeader>

      <section id="fde" className="section scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <h2 className="section-title">What Is Forward Deployed Engineering?</h2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Forward Deployed Engineers sit where the problem is. Instead of waiting for a finished
              specification, they work alongside the people who need the solution, and they:
            </p>
            <ul className="mt-6 space-y-3">
              {fdePoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <Check className="w-5 h-5 mt-0.5 shrink-0 text-chart-2" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
          <StaffingComparison />
        </div>
      </section>

      <CardSection id="offerings" title="Ways to Scale Your Engineering Team" intro="From one specialist to a complete team" items={offerings} tint />
      <EngagementModels />
      <CardSection id="skills" title="Skills We Cover" intro="The same disciplines we use to build our own products" items={skills} tint />

      <CTASection
        title="Scale Your Engineering Team"
        text="Tell us the skills, the project, and the timeline. We will suggest the engagement model that fits."
        interest="embedded-engineering"
        cta="Build Your Team"
      />
    </div>
  );
}

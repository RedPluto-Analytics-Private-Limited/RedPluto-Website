import { Code2, Smartphone, Workflow } from "lucide-react";
import { Link } from "wouter";
import Our_Expertise from "./Our_Expertise";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/PageHeader";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SectionHeading } from "@/components/SectionHeading";
import { CTASection } from "@/components/CTASection";
import Data_report from "../assets/Data_report-amico.svg";
import Cloud_devops from "../assets/Cloud_devops.svg";
import web_dev from "../assets/web_dev.svg";
import GenAi from "../assets/genai.svg";
import Business from "../assets/Business_Intelligence.svg";

const steps = ["Requirements", "Architecture", "Development", "Integration", "Testing", "Deployment", "Maintenance"];

// Section ids are public anchors used by the navigation and older links. Keep them stable.
const services = [
  {
    id: "gen-ai",
    title: "Agentic AI Solutions",
    description: "We build AI agents that complete work, not only answer questions. They read documents, query your systems, make bounded decisions, and hand over to a person when they should.",
    features: [
      "Agents connected to your applications, documents, and data",
      "Approval steps and limits on what an agent may do",
      "Choice of language model, including ChatGPT, Gemini, and Claude",
    ],
    services: ["AI Agents & Assistants", "Generative AI Chatbots", "Natural Language Processing", "Computer Vision", "Custom ML Models"],
    image: GenAi,
  },
  {
    id: "custom-software",
    title: "Custom Software Development",
    description: "For the parts of your business that no standard product handles well, we design, build, and scale software that fits. We also modernize systems that have become slow or risky to change.",
    features: [
      "Discovery that starts with the business problem",
      "Working software shown early and often",
      "Step-by-step modernization of existing applications",
    ],
    services: ["Enterprise Applications", "Legacy Modernization", "API Development", "System Integration"],
    icon: Code2,
  },
  {
    id: "web-mobile-dev",
    title: "Web Application Development",
    description: "From customer portals to the internal platforms your teams use all day, we design and build web applications that are fast, clear, and straightforward to maintain.",
    features: [
      "Responsive across desktop, tablet, and mobile",
      "Integrated with your existing systems and data",
      "A codebase your own team can take over",
    ],
    services: ["Business Platforms", "Customer Portals", "Progressive Web Apps", "UI/UX Design & Prototyping"],
    image: web_dev,
  },
  {
    id: "mobile",
    title: "Mobile Application Development",
    description: "We build mobile apps for customers, field staff, and managers, and connect them to the business systems that keep them useful.",
    features: [
      "iOS and Android from a shared or native codebase",
      "Designed around the few tasks people do most",
      "Support for release, updates, and maintenance",
    ],
    services: ["iOS Apps", "Android Apps", "Cross-Platform Apps", "Backend & API Integration"],
    icon: Smartphone,
  },
  {
    id: "automation",
    title: "Business Process Automation",
    description: "We find the repetitive work in your operations, automate the routine cases, and route the exceptions to the right person.",
    features: [
      "Approvals, reminders, and handovers without chasing",
      "Data moved between systems without retyping",
      "Visibility of where each request stands",
    ],
    services: ["Workflow Automation", "Document Processing", "Report Automation", "WhatsApp & Email Workflows"],
    icon: Workflow,
  },
  {
    id: "data-engineering",
    title: "Data Engineering, ETL & Data Governance",
    description: "One integrated service that moves your data, shapes it, and keeps it trustworthy. We work on-premises and on AWS, Azure, and GCP, with platforms such as Databricks, Snowflake, and Spark.",
    features: [
      "Pipelines and ETL that are monitored and recoverable",
      "Quality checks, lineage, and access control built in",
      "A single base for reporting, analytics, and AI",
    ],
    services: ["Data Pipelines & ETL", "Data Lakes & Warehousing", "Real-Time Streaming", "Data Governance & Quality", "Analytics & Visualization"],
    image: Data_report,
  },
  {
    id: "erp",
    title: "ERP Development",
    description: "When packaged ERP does not match how you operate, we build one that does. Our own product, UdyamNX, is an ERP for commodity trading and processing.",
    features: [
      "Modules designed around your actual processes",
      "Role-based access and approval workflows",
      "Migration from spreadsheets and older systems",
    ],
    services: ["Custom ERP", "Finance & Inventory Modules", "Workflow & Approvals", "Reports & Dashboards"],
    image: Business,
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    description: "The foundation under everything we build. We set up, migrate, and automate cloud environments so that releases are routine.",
    features: ["Automated deployment and monitoring", "Support for multi-cloud and on-premises setups"],
    services: ["Cloud Migration", "CI/CD Pipelines", "Kubernetes", "Infrastructure as Code"],
    image: Cloud_devops,
  },
];

export default function Different_Expertise() {
  return (
    <>
      <PageHeader
        label="Digital Engineering"
        title="Custom Software, Engineered Around Your Business"
        intro="Applications, ERP systems, AI agents, and data platforms, designed, built, and maintained by one team."
      >
        <Button asChild size="lg">
          <Link href="/contact?interest=digital-engineering">Discuss Your Project</Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/advisory">Need Advice First?</Link>
        </Button>
      </PageHeader>

      <section className="section section-tint">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="End-to-End Delivery" intro="One accountable team through every stage" />
          <ScrollReveal as="ol" stagger className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {steps.map((step, i) => (
              <li key={step} className="surface-static p-3 text-center">
                <span className="block text-sm font-semibold text-link" aria-hidden="true">{i + 1}</span>
                <span className="text-sm font-medium">{step}</span>
              </li>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {services.map((service, i) => (
        <Our_Expertise key={service.id} {...service} reverse={i % 2 === 1} />
      ))}

      <CTASection interest="digital-engineering" cta="Discuss Your Project" />
    </>
  );
}

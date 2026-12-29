import {
  AppWindow,
  Blocks,
  Bot,
  Boxes,
  Brain,
  Building2,
  Cloud,
  Code2,
  Compass,
  Database,
  Factory,
  LineChart,
  Package,
  RefreshCcw,
  Smartphone,
  Users,
  Workflow,
} from "lucide-react";
import { products } from "./products";

// Each phrase pairs with the vertical in the same position below. `bar` is that vertical's accent.
export const corePhrases = [
  { lead: "We Build", word: "Products", bar: "bg-chart-3" },
  { lead: "We Engineer", word: "Solutions", bar: "bg-primary" },
  { lead: "We Embed", word: "Teams", bar: "bg-chart-2" },
  { lead: "We Deliver", word: "Outcomes", bar: "bg-chart-4" },
];

export const coreMessage = corePhrases.map(({ lead, word }) => `${lead} ${word}.`).join(" ");

export const engineeringServices = [
  {
    icon: Bot,
    title: "Agentic AI Solutions",
    href: "/expertise#gen-ai",
    description: "AI agents that read, reason, and act inside your business processes, connected to your systems and kept under human control.",
  },
  {
    icon: Code2,
    title: "Custom Software Development",
    href: "/expertise#custom-software",
    description: "Software for the workflows packaged products miss, and a way out of systems you have outgrown.",
    tags: ["Enterprise Applications", "Legacy Modernization"],
  },
  {
    icon: AppWindow,
    title: "Web Application Development",
    href: "/expertise#web-mobile-dev",
    description: "Portals and platforms that are fast, clear, and work well on every screen.",
    tags: ["Business Platforms", "Customer Portals"],
  },
  {
    icon: Smartphone,
    title: "Mobile Application Development",
    href: "/expertise#mobile",
    description: "Apps for your customers and field teams, linked to the systems behind them.",
    tags: ["iOS Apps", "Android Apps", "Cross-Platform Apps"],
  },
  {
    icon: Workflow,
    title: "Business Process Automation",
    href: "/expertise#automation",
    description: "Replace manual entry and chasing with workflows that run on their own and flag exceptions.",
    tags: ["Workflow Automation", "Document Processing"],
  },
  {
    icon: Database,
    title: "Data Engineering, ETL & Data Governance",
    href: "/expertise#data-engineering",
    description: "Pipelines, warehouses, and quality checks delivered together, so teams trust the numbers.",
    tags: ["Data Pipelines & ETL", "Data Lakes & Warehousing"],
  },
  {
    icon: Building2,
    title: "ERP Development",
    href: "/expertise#erp",
    description: "ERP shaped around how you buy, make, sell, and report, not around a template.",
    tags: ["Custom ERP", "Finance & Inventory Modules"],
  },
];

export const advisoryServices = [
  {
    icon: Brain,
    title: "AI Consulting",
    description: "Find where AI pays off in your business, test it on a real use case, and plan the path to production.",
  },
  {
    icon: Bot,
    title: "Agentic AI Consulting",
    description: "Decide which processes suit AI agents, what they may do on their own, and where people stay in control.",
  },
  {
    icon: Factory,
    title: "ERP Consulting",
    description: "Map your processes, weigh build against buy, and plan ERP selection, rollout, and data migration.",
  },
  {
    icon: RefreshCcw,
    title: "Digital Transformation Consulting",
    description: "Turn a broad transformation goal into a sequenced programme with owners, budgets, and measurable milestones.",
  },
  {
    icon: Cloud,
    title: "Cloud Strategy & Consulting",
    description: "Assess workloads and dependencies, choose the right platform, and plan a migration that controls cost and risk.",
  },
  {
    icon: LineChart,
    title: "Data Strategy & Consulting",
    description: "Set the architecture, ownership, and governance your data needs to support reporting, forecasting, and AI.",
  },
  {
    icon: Blocks,
    title: "Technology Architecture & Modernization",
    description: "Review what you run today and define a practical route from legacy systems to a maintainable architecture.",
  },
  {
    icon: Workflow,
    title: "Business Process Optimization",
    description: "Trace how work really moves through your teams, remove the delays, and automate what is worth automating.",
  },
];

// Accent classes are written out in full so Tailwind can find them.
export const verticals = [
  {
    id: "product-innovation",
    icon: Package,
    accent: "border-t-chart-3",
    tile: "bg-chart-3/10 text-chart-3",
    check: "text-chart-3",
    title: "Product Innovation",
    category: "Products",
    description: "Ready-to-use business products, built and run by our own engineering team.",
    points: products.map(({ name, summary }) => `${name}: ${summary}`),
    href: "/products",
    cta: "Explore Products",
  },
  {
    id: "digital-engineering",
    icon: Boxes,
    accent: "border-t-primary",
    tile: "bg-primary/10 text-primary",
    check: "text-primary",
    title: "Digital Engineering",
    category: "Custom Software Development",
    description: "Business software designed, built, modernized, and maintained around the way you work.",
    points: [
      "Agentic AI and Process Automation",
      "Web, Mobile, and ERP Applications",
      "Data Engineering, ETL, and Governance",
    ],
    href: "/expertise",
    cta: "Explore Engineering",
  },
  {
    id: "embedded-engineering",
    icon: Users,
    accent: "border-t-chart-2",
    tile: "bg-chart-2/10 text-chart-2",
    check: "text-chart-2",
    title: "Embedded Engineering & Talent",
    category: "FDE & Resource Augmentation",
    badge: "Build Your Team in 72 Hours",
    description: "Engineers who join your team, learn your business, and take ownership of delivery.",
    points: [
      "Forward Deployed Engineers (FDE)",
      "Dedicated Engineering Teams",
      "IT Staff and Resource Augmentation",
    ],
    href: "/staffing",
    cta: "Build Your Team",
  },
  {
    id: "technology-advisory",
    icon: Compass,
    accent: "border-t-chart-4",
    tile: "bg-chart-4/10 text-chart-4",
    check: "text-chart-4",
    title: "Technology Advisory",
    category: "Technology Consulting",
    description: "Clear direction on what to build, buy, modernize, or retire, and in what order.",
    points: [
      "AI, Agentic AI, and ERP Consulting",
      "Cloud and Data Strategy",
      "Architecture and Modernization Roadmaps",
    ],
    href: "/advisory",
    cta: "Explore Advisory",
  },
];

// Values for the contact form's "I'm interested in" field. Link with /contact?interest=<value>.
export const interests = [
  ...products.map(({ id, name }) => ({ value: id, label: `${name} Demo` })),
  { value: "digital-engineering", label: "Digital Engineering" },
  { value: "fde", label: "Forward Deployed Engineers (FDE)" },
  { value: "embedded-engineering", label: "Staff Augmentation / Dedicated Team" },
  { value: "technology-advisory", label: "Technology Advisory" },
  { value: "other", label: "Something Else" },
];

import { productPath, products } from "./products";

const productMeta = Object.fromEntries(
  products.map(({ id, name, summary, description }) => [
    productPath(id),
    { title: `${name}: ${summary} | RedPluto Analytics`, description },
  ]),
);

export const pageMeta = {
  ...productMeta,
  "/": {
    title: "RedPluto Analytics | Software, AI & Engineering Teams",
    description: "RedPluto Analytics takes technology from strategy to outcome: business products, custom software, Agentic AI, ERP, forward deployed engineers, and consulting.",
  },
  "/about": {
    title: "About Us | RedPluto Analytics",
    description: "Meet RedPluto Analytics, a technology partner that builds products, engineers software, embeds teams, and advises on technology and data.",
  },
  "/advisory": {
    title: "Technology Advisory & AI Consulting | RedPluto Analytics",
    description: "Technology consulting for AI, Agentic AI, ERP, cloud, data strategy, digital transformation, architecture modernization, and process optimization.",
  },
  "/expertise": {
    title: "Digital Engineering & Custom Software | RedPluto Analytics",
    description: "Agentic AI, web and mobile applications, ERP, custom software, process automation, and data engineering, from requirements to maintenance.",
  },
  "/staffing": {
    title: "Forward Deployed Engineers & Staff Augmentation | RedPluto Analytics",
    description: "Build your team in 72 hours with forward deployed engineers, dedicated engineering teams, and IT staff augmentation on flexible terms.",
  },
  "/products": {
    title: "Products: CPluto AI, UdyamNX, DocsNX, ExpoNX | RedPluto Analytics",
    description: "Business products from RedPluto Analytics: CPluto AI for call analysis, UdyamNX for commodity ERP, DocsNX for records, and ExpoNX for event leads.",
  },
  "/industries": {
    title: "Industries & Use Cases | RedPluto Analytics",
    description: "How RedPluto Analytics supports commodity trading, manufacturing, brokerage, contact centres, event teams, and technology companies.",
  },
  "/career": {
    title: "Careers | RedPluto Analytics",
    description: "Explore open positions in data, engineering, and business development at RedPluto Analytics.",
  },
  "/contact": {
    title: "Contact Us | RedPluto Analytics",
    description: "Talk to RedPluto Analytics about a product demo, a software project, engineers for your team, or technology consulting.",
  },
  "/privacy-policy": {
    title: "Privacy Policy | RedPluto Analytics",
    description: "How RedPluto Analytics collects, uses, stores, and protects your personal information, and the rights you have over it.",
  },
};

export const notFoundMeta = {
  title: "Page Not Found | RedPluto Analytics",
  description: "The page you are looking for does not exist or has moved.",
};

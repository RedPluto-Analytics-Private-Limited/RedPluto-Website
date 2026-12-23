import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import CallPlutoImage from "@assets/callcenter_photo_1763382124645.png";
import UnifyDataHubImage from "@assets/Data_engineering_1763382137118.png";

export default function Products() {
  const products = [
    {
      name: "CallPluto AI – AI based call center Recording Analytics ",
      image: CallPlutoImage,
      url: "https://callplutoai.com/",
      description:
        "CallPluto AI is Repluto’s proprietary call-center recording analytics platform, built to transform every customer conversation into clear, actionable insights. It helps organizations improve quality, recover missed opportunities, strengthen compliance, and elevate agent performance — all through automated, data-driven intelligence. Designed for industries where accuracy and customer experience matter most, CallPluto AI brings transparency and efficiency to every call.",
      features: [
        "Automated QA – Eliminate manual review with consistent, AI-driven call quality assessments.",
        "Missed Business Opportunities – Identify upsell, cross-sell, and revenue signals hidden in conversations.",
        "AI-Based Sentiment Analytics – Understand customer mood, emotion shifts, and conversational tone.",
        "Compliance Management – Detect violations, risky statements, and gaps in mandatory disclosures.",
        "Personalized Training for Agents – Deliver specific coaching tips based on individual performance insights.",
      ],
    },
    {
      name: "UnifyData AI -- Reimagine Data Engineering with AI",
      image: UnifyDataHubImage,
      url: "https://unifydatahub.com",
      description:
        "UnifyDataHub is RedPluto’s unified, no-code data platform engineered to streamline how organizations ingest, manage, govern, and activate their data. Built for teams that need speed without sacrificing control, it transforms fragmented data systems into a single trusted ecosystem. With a governance-first architecture, flexible schema evolution, and full cloud/platform independence, UnifyDataHub empowers businesses to build robust data pipelines, maintain data integrity, and unlock insights rapidly.",
      features: [
        "No-code Data Platform – Build and deploy end-to-end data pipelines without writing code.",
        "Data Governance Driven Architecture – Ensure trust, lineage, access control, and compliance by design.",
        "Built on Open-Source Stack – Transparent, scalable, and cost-effective foundation.",
        "Cloud / Platform Agnostic – Works seamlessly across AWS, Azure, GCP, on-premises, or hybrid setups.",
        "Dynamic Schema – Flexible schema evolution to adapt as your business grows.",
        "Chat With Your Data – Natural language interface to explore, query, and understand your datasets.",
        "10X Faster Development – Accelerate delivery with auto-generated workflows, components, and templates.",
      ],
    },
  ];

  return (
    <div>
      <section className="text-center pt-20 pb-8 px-6">
        <h1 className="text-4xl md:text-3xl font-extrabold bg-gradient-to-r from-blue-700 to-indigo-500 text-transparent bg-clip-text bg-[length:200%_100%] animate-gradient-move" data-testid="text-products-title">
          Our Products
        </h1>
        <p className="mt-4 text-lg text-[hsl(var(--muted-foreground))] max-w-3xl mx-auto" data-testid="text-products-intro">
          Innovative solutions powered by AI and data intelligence to transform your business operations
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-8">
          {products.map((product, i) => (
            <div
              key={i}
              className="bg-[hsl(var(--card))] border border-[hsl(var(--card-border))] rounded-xl shadow-md hover:shadow-lg hover-elevate transition overflow-hidden"
              data-testid={`card-product-${i}`}
            >
              <div className="flex justify-center">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover"
                  data-testid={`img-product-${i}`}
                />
              </div>
              <div className="p-8">
                <h2 className="text-2xl font-bold text-[hsl(var(--foreground))] mb-4" data-testid={`text-product-name-${i}`}>
                  {product.name}
                </h2>

                <p className="text-[hsl(var(--muted-foreground))] text-sm text-justify mb-6" data-testid={`text-product-description-${i}`}>
                  {product.description}
                </p>

                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-[hsl(var(--foreground))] mb-3" data-testid={`text-product-features-heading-${i}`}>
                    Key Features
                  </h3>
                  <ul className="space-y-2">
                    {product.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="text-[hsl(var(--muted-foreground))] text-sm flex items-start gap-2"
                        data-testid={`text-product-feature-${i}-${idx}`}
                      >
                        <span className="text-primary mt-1 flex-shrink-0">•</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  asChild
                  className="w-full gap-2"
                  data-testid={`button-read-more-${i}`}
                >
                  <a href={product.url} target="_blank" rel="noopener noreferrer">
                    Explore More
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

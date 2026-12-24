import { Link } from "wouter";
import { ArrowRight, Cpu, Factory, Handshake, Headphones, Ticket, Wheat } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";

const industries = [
  {
    icon: Wheat,
    title: "Agri-Commodity Trading & Processing",
    text: "Manage contracts, quality passing, claims, settlement, and credit exposure across trading firms, gins, and oil mills.",
    href: "/products#udyamnx",
    link: "See UdyamNX",
  },
  {
    icon: Factory,
    title: "Manufacturing",
    text: "Connect purchasing, production, stock, and finance in an ERP that follows your process, with reporting on top.",
    href: "/expertise#erp",
    link: "See ERP Development",
  },
  {
    icon: Handshake,
    title: "Brokerage",
    text: "Track deals, counterparties, and brokerage alongside your trading and processing entities.",
    href: "/products#udyamnx",
    link: "See UdyamNX",
  },
  {
    icon: Headphones,
    title: "Contact Centres",
    text: "Review call quality, compliance, and customer sentiment from recordings, and coach agents on specifics.",
    href: "/products#callpluto-ai",
    link: "See CallPluto AI",
  },
  {
    icon: Ticket,
    title: "Events & Exhibitions",
    text: "Capture booth visitors, assign follow-ups, and see which conversations turn into business.",
    href: "/products#exponx",
    link: "See ExpoNX",
  },
  {
    icon: Cpu,
    title: "Technology & IoT Companies",
    text: "Add engineers to your product team, make sense of device data, or build dashboards and prediction into your product.",
    href: "/staffing",
    link: "See Embedded Engineering",
  },
];

export function IndustriesSection({ heading = true, tint = true }) {
  return (
    <section className={`section ${tint ? "section-tint" : ""}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {heading && (
          <SectionHeading
            title="Industries & Use Cases"
            intro="Where our products and engineers are already a natural fit"
            testId="text-industries-title"
          />
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map(({ icon: Icon, title, text, href, link }) => (
            <div key={title} className="surface-card p-6 flex flex-col">
              <div className="icon-tile mb-5">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">{text}</p>
              <Link href={href} className="mt-auto self-start inline-flex items-center gap-2 py-1 font-medium text-link hover:underline" aria-label={`${link} for ${title}`}>
                {link}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

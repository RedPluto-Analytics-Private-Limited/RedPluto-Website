import React from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Link } from "wouter";

export default function Our_Expertise({
  id,
  title,
  description,
  features,
  services,
  image,
  icon: Icon,
  reverse = false,
  link = "/contact?interest=digital-engineering",
}) {
  return (
    <section id={id} className={`section scroll-mt-16 ${reverse ? "section-tint" : ""}`}>
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-8 lg:gap-12 ${
          reverse ? "lg:flex-row-reverse" : "lg:flex-row"
        }`}
      >
        <ScrollReveal className="w-full lg:w-3/5">
          <h2 className="section-title">{title}</h2>

          <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
            {description}
          </p>

          <ul className="mt-5 space-y-2">
            {features.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle2 className="text-primary w-5 h-5 mt-0.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <h3 className="mt-6 mb-3 font-semibold">What We Deliver</h3>
          <ul className="flex flex-wrap gap-2">
            {services.map((item) => (
              <li
                key={item}
                className="rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium"
              >
                {item}
              </li>
            ))}
          </ul>

          <Button asChild size="lg" className="mt-6">
            <Link href={link}>
              Discuss Your Project
              <ArrowRight />
            </Link>
          </Button>
        </ScrollReveal>

        <ScrollReveal className="w-full lg:w-2/5 flex justify-center">
          {image ? (
            <img src={image} alt="" loading="lazy" className="surface-static w-full max-w-sm p-4" />
          ) : (
            <div className="surface-static w-full max-w-sm aspect-[16/9] flex items-center justify-center bg-gradient-to-br from-primary/10 to-chart-2/15" aria-hidden="true">
              <span className="brand-panel w-24 h-24 rounded-3xl flex items-center justify-center shadow-xl">
                <Icon className="w-12 h-12" />
              </span>
            </div>
          )}
        </ScrollReveal>
      </div>
    </section>
  );
}

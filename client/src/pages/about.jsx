import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Award, ShieldCheck, Target, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/PageHeader";
import { VerticalsSection } from "@/components/VerticalsSection";
import { CTASection } from "@/components/CTASection";
import Harshit from "../assets/Harshit_Kothari_reduce.png";
import Kishan from "../assets/Kishan_Sanghani_removebg.png";
import Integrated from "../assets/Integrated-Solution.png";
import Leading from "../assets/Leading-Innovaton.png";
import Client from "../assets/Client-Centric-Approach.png";

function Counter({ target, suffix = "" }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const end = parseInt(target);
    let current = 0;
    const timer = setInterval(() => {
      current += 1;
      setCount(current);
      if (current >= end) clearInterval(timer);
    }, Math.floor(2000 / end));

    return () => clearInterval(timer);
  }, [target]);

  return <p className="text-3xl font-bold text-primary">{count}{suffix}</p>;
}

export default function About() {
  return (
    <div className="bg-[hsl(var(--background))] text-[hsl(var(--foreground))] min-h-screen transition-colors duration-300">
      <PageHeader
        label="About Us"
        title="About RedPluto Analytics"
        intro="We partner with businesses from understanding the challenge to delivering the outcome: products, custom software, embedded engineers, and technology advice from one team."
      >
        <Button asChild size="lg">
          <Link href="/contact">Get in Touch</Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/products">View Products</Link>
        </Button>
      </PageHeader>

      {/* Stats Section */}
      <section className="text-center py-10 border-b border-border">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { stat: "50+", suffix:"+", label: "Projects Delivered" },
            { stat: "30+", suffix:"+", label: "Expert Team" },
            { stat: "15+", suffix:"+", label: "Industries Served" },
            { stat: "98%", suffix:"%", label: "Client Satisfaction" },
          ].map((item, index) => (
            <div key={index}>
              {/* <h3 className="text-3xl font-bold text-blue-600 dark:text-blue-400">{item.stat}</h3> */}
              <Counter target={item.stat} suffix={item.suffix} />
              <p className="text-sm text-[hsl(var(--muted-foreground))] mt-2">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <VerticalsSection />

      {/* Our Story & Mission */}
      <section className="section section-tint">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="section-title">Our Story</h2>
          <p className="mt-4 text-[hsl(var(--muted-foreground))] leading-relaxed">
            RedPluto Analytics has deep roots in data: engineering, warehousing, visualization,
            and AI. Data creates value when the applications, systems, and people around it work
            too, so our services cover all of them.
          </p>
          <p className="mt-4 text-[hsl(var(--muted-foreground))] leading-relaxed">
            Today we call our approach <b>Start-to-Outcome as a Service</b>. We help define the
            solution, engineer it, deploy it, and stay involved until it delivers. Data and AI
            remain at the core, alongside our own products, custom software, Forward Deployed
            Engineers, and technology consulting.
          </p>
        </div>

        <div>
          <h2 className="section-title">Why Choose Us</h2>
          <ul className="mt-6 space-y-5">
            {[
              {
                icon: Award,
                text: "You work with experienced engineers and data professionals, not a chain of intermediaries.",
              },
              {
                icon: Target,
                text: "We fit the solution and the engagement model to your goals, and define the outcome before we start.",
              },
              {
                icon: Users,
                text: "Our engineers can embed with your team, so knowledge stays with you when the work is done.",
              },
              {
                icon: ShieldCheck,
                text: "We treat your data and business information as confidential, and design access controls into what we build.",
              },
            ].map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-start gap-4">
                <span className="icon-tile">
                  <Icon className="w-5 h-5" />
                </span>
                <span className="text-muted-foreground leading-relaxed">{text}</span>
              </li>
            ))}
          </ul>
        </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="section max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="section-title mb-10">
          Our Core Values
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {[
            {
              img: Integrated,
              title: "Integrated Solutions",
              text: "Strategy, engineering, data, and people work together, so you do not have to coordinate separate vendors.",
            },
            {
              img: Leading,
              title: "Leading Innovation",
              text: "We build with new technology such as Agentic AI ourselves, and recommend it where it solves a real problem.",
            },
            {
              img: Client,
              title: "Client Centric Approach",
              text: "We build lasting partnerships on trust, transparency, and work that holds up in daily use.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="surface-card p-6"
            >
              <div className="flex justify-center mb-4">
                <img src={item.img} alt={item.title} />
              </div>
              <h3 className="font-semibold text-lg text-[hsl(var(--foreground))]">
                {item.title}
              </h3>
              <p className="mt-2 text-muted-foreground leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Core Members */}
      <section className="section max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="section-title mb-10">
          The Dynamic Minds Leading RedPluto Analytics
        </h2>

        <div className="flex flex-wrap justify-center gap-8">
          {[
            {
              img: Kishan,
              name: "Kishan Sanghani - CEO",
              text: "Kishan Sanghani, the visionary leader propelling RedPluto Analytics, is a BE in IT from K.J. Somaiya, Mumbai. With 12+ years of professional experience, he excels in cloud migration and data management strategies.",
            },
            {
              img: Harshit,
              name: "Harshit Kothari - CTO",
              text: "Harshit Kothari, CTO at RedPluto Analytics and a fellow graduate from K.J. Somaiya, Mumbai, brings 12+ years of expertise in Data Architecture, ETL, and Cloud Solutions.",
            },
          ].map((member, index) => (
            <div
              key={index}
              className="surface-card w-full max-w-sm overflow-hidden"
            >
              <div className="flex justify-center items-end h-72 pt-6 bg-gradient-to-br from-primary/15 to-chart-2/15">
                <img src={member.img} alt={member.name} className="h-full w-auto object-contain object-bottom" />
              </div>
              <div className="p-6">
                <h3 className="font-semibold text-lg">{member.name}</h3>
                <p className="mt-2 text-muted-foreground leading-relaxed">
                  {member.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTASection flush />
    </div>
  );
}

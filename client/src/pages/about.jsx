import { useState, useEffect } from "react";
import { TestimonialCard } from "../components/TestimonialCard";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Harshit from "../assets/Harshit_Kothari_reduce.png";
import Kishan from "../assets/Kishan_Sanghani_removebg.png";
import Integrated from "../assets/Integrated-Solution.png";
import Leading from "../assets/Leading-Innovaton.png";
import Client from "../assets/Client-Centric-Approach.png";

export default function About() {
  // return (
  //   <div className="min-h-screen py-24">
  //     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
  //       <h1 className="text-5xl font-bold mb-6">About Us</h1>
  //       <p className="text-lg text-muted-foreground">
  //         About page content coming soon...
  //       </p>
  //     </div>
  //   </div>
  // );

  // return (
  //   <section className="container mx-auto px-6 py-16">
  //     {/* Hero */}
  //     <div className="text-center max-w-3xl mx-auto">
  //       <h2 className="text-3xl md:text-4xl font-extrabold">
  //         About RedPluto Analytics
  //       </h2>
  //       <p className="mt-4 text-gray-600">
  //         We help organizations transform raw data into measurable outcomes —
  //         through strategy, engineering, and machine intelligence.
  //       </p>
  //     </div>

  //     {/* Our Story & Mission */}
  //     <div className="mt-12 grid md:grid-cols-2 gap-10 items-start">
  //       <div>
  //         <h3 className="text-2xl font-semibold">Our Story</h3>
  //         <p className="mt-4 text-gray-700">
  //           Founded by a team of data scientists and engineers, we set out to
  //           close the gap between analytics research and real-world business
  //           impact. Our approach focuses on practical, production-ready
  //           solutions that deliver real ROI.
  //         </p>

  //         <h3 className="mt-8 text-2xl font-semibold">Our Mission</h3>
  //         <p className="mt-4 text-gray-700">
  //           To enable smarter decisions by making analytics accessible,
  //           explainable, and operational within our clients' workflows.
  //         </p>
  //       </div>

  //       <div>
  //         <h3 className="text-2xl font-semibold">What We Do</h3>
  //         <ul className="mt-4 space-y-3 text-gray-700">
  //           <li>
  //             <strong>Analytics Strategy</strong> — Align data initiatives with
  //             business goals.
  //           </li>
  //           <li>
  //             <strong>Model Development</strong> — Build and validate predictive
  //             models tailored to your needs.
  //           </li>
  //           <li>
  //             <strong>Deployment & MLOps</strong> — Productionize models with
  //             robust monitoring.
  //           </li>
  //           <li>
  //             <strong>Dashboards & Reporting</strong> — Interactive insights for
  //             stakeholders.
  //           </li>
  //         </ul>
  //       </div>
  //     </div>

  //     {/* Values */}
  //     <div className="mt-16">
  //       <h3 className="text-2xl font-semibold text-center">Core Values</h3>
  //       <div className="mt-6 grid sm:grid-cols-3 gap-6">
  //         <Card title="Practicality">
  //           Focus on solutions that are useful and actionable.
  //         </Card>
  //         <Card title="Transparency">
  //           Explainable models and clear communication.
  //         </Card>
  //         <Card title="Collaboration">
  //           Work closely with client teams to deliver impact.
  //         </Card>
  //       </div>
  //     </div>

  //     {/* Team */}
  //     <div className="mt-16">
  //       <h3 className="text-2xl font-semibold text-center">Leadership</h3>
  //       <div className="mt-8 grid sm:grid-cols-3 gap-6">
  //         <Person
  //           name="Harshit Kothari"
  //           role="Co-founder & CTO"
  //           bio="Product-focused leader with 10+ years in analytics."
  //           avatar={Harshit}
  //         />
  //         <Person
  //           name="Ravi Kumar"
  //           role="Head of Data Science"
  //           bio="Builds models that solve business problems at scale."
  //         />
  //         <Person
  //           name="Neha Singh"
  //           role="Head of Engineering"
  //           bio="Leads data engineering and platform teams."
  //         />
  //       </div>
  //     </div>

  //     {/* CTA */}
  //     <div className="mt-16 bg-gradient-to-r from-indigo-600 to-cyan-500 rounded-xl text-white p-8">
  //       <div className="max-w-3xl mx-auto text-center">
  //         <h4 className="text-2xl font-bold">
  //           Ready to turn data into impact?
  //         </h4>
  //         <p className="mt-2">
  //           Talk to our team about a tailored analytics plan for your
  //           organization.
  //         </p>
  //         <div className="mt-4">
  //           <a
  //             href="#"
  //             className="inline-block px-6 py-3 rounded-md bg-white text-indigo-600 font-medium"
  //           >
  //             Contact us
  //           </a>
  //         </div>
  //       </div>
  //     </div>
  //   </section>
  // );


  const Counter = ({ target, suffix = "" }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = parseInt(target);
    if (start === end) return;

    let duration = 2000; // total duration (2 seconds)
    let incrementTime = Math.abs(Math.floor(duration / end));

    let timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) clearInterval(timer);
    }, incrementTime);

    return () => clearInterval(timer);
  }, [target]);

  return <h3 className="text-3xl font-bold text-blue-700">{count}{suffix}</h3>;
};

  // Working About Us return
  // return (
  //   <div className="bg-gradient-to-b from-[#f8fbff] to-white min-h-screen">
  //     {/* Hero Section */}
  //     <section className="text-center py-20 px-6">
  //       <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-700 to-indigo-500 text-transparent bg-clip-text">
  //         About RedPluto Analytics
  //       </h1>
  //       <p className="max-w-3xl mx-auto mt-6 text-gray-600 leading-relaxed">
  //         We are a forward-thinking analytics and technology company committed
  //         to empowering organizations through data-driven transformation. Our
  //         mission is to enable smarter, faster, and more informed decisions by
  //         blending data science, business intelligence, and AI.
  //       </p>

  //       <div className="mt-8 flex flex-wrap justify-center gap-4">
  //         <button className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
  //           Get in Touch
  //         </button>
  //         <button className="px-6 py-3 border border-gray-300 rounded-md hover:bg-gray-100 transition">
  //           Learn More
  //         </button>
  //       </div>
  //     </section>

  //     {/* Stats Section */}
  //     <section className="text-center py-16 bg-gradient-to-r from-blue-50 to-white border-t">
  //       <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
  //         <div>
  //           <Counter target="50" suffix="+" />
  //           <p className="text-sm text-gray-600 mt-2">Projects Delivered</p>
  //         </div>
  //         <div>
  //           <Counter target="30" suffix="+" />
  //           <p className="text-sm text-gray-600 mt-2">Expert Team</p>
  //         </div>
  //         <div>
  //           <Counter target="15" suffix="+" />
  //           <p className="text-sm text-gray-600 mt-2">Industries Served</p>
  //         </div>
  //         <div>
  //           <Counter target="98" suffix="%" />
  //           <p className="text-sm text-gray-600 mt-2">Client Satisfaction</p>
  //         </div>
  //       </div>
  //     </section>

  //     {/* Our Story & Mission */}
  //     <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12">
  //       <div>
  //         <h2 className="text-3xl font-bold text-gray-800">Our Story</h2>
  //         <p className="mt-4 text-gray-600 leading-relaxed">
  //           At RedPluto Analytics, we offer cutting-edge data analytics
  //           advisory, consulting, and IT services aimed at delivering ROI and
  //           optimizing costs. Our expertise spans{" "}
  //           <b>
  //             Data Engineering, Data Warehousing, Data Visualization, ETL,
  //             AI/ML, Generative AI Chatbots, and ERP development
  //           </b>
  //           . Whether you require end-to-end project outsourcing, a hybrid
  //           collaboration model, or staff augmentation, we tailor our approach
  //           to maximize your data value, drive efficiency, and boost
  //           profitability.
  //         </p>
  //       </div>

  //       <div>
  //         <h2 className="text-3xl font-bold text-gray-800">Why Choose Us</h2>
  //         {/* <p className="mt-4 text-gray-600 leading-relaxed">
  //           Our mission is to make analytics accessible, understandable, and
  //           impactful for every organization. We help businesses turn raw data
  //           into actionable insights that improve efficiency, enhance customer
  //           experience, and drive sustainable growth.
  //         </p> */}
  //         <ul className="mt-4 text-gray-600 leading-relaxed list-disc pl-5">
  //           <li>
  //             Our team is composed of seasoned data professionals who have
  //             successfully tackled projects across various industries.
  //           </li>
  //           <li>
  //             We understand that each business is unique. That’s why we tailor
  //             our analytics solutions to address your specific needs and goals
  //           </li>
  //           <li>
  //             Our dedicated team of data analysts and scientists work tirelessly
  //             to uncover hidden patterns, trends, and opportunities within your
  //             data. With a commitment to excellence and a deep understanding of
  //             the power of data, we’re here to help you make informed decisions
  //             that drive your business forward.
  //           </li>
  //           <li>
  //             We take data security seriously. Your information is handled with
  //             the utmost confidentiality and in compliance with industry
  //             standards.
  //           </li>
  //         </ul>
  //       </div>
  //     </section>

  //     {/* Core Values / Cards Section */}
  //     <section className="max-w-6xl mx-auto px-6 py-16 text-center">
  //       <h2 className="text-3xl font-bold text-gray-800 mb-10">
  //         Our Core Values
  //       </h2>

  //       <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
  //         <div className="bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition border border-gray-100">
  //           <div className="text-blue-600 text-4xl mb-4">
  //             <img src={Integrated} alt="integrated-solutions" />
  //           </div>
  //           <h3 className="font-semibold text-lg">Integrated Solutions</h3>
  //           <p className="mt-2 text-gray-600 text-sm text-justify">
  //             Unlike our competitors, we offer a complete transformation package
  //             of integrated solutions that cover the entire spectrum of your
  //             needs, seamlessly weaving together the diverse shades of Data and
  //             Analytics. This comprehensive approach ensures our solution is
  //             tailor-made to meet your unique requirements.
  //           </p>
  //         </div>

  //         <div className="bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition border border-gray-100">
  //           <div className="text-blue-600 text-4xl mb-4">
  //             <img src={Leading} alt="" />
  //           </div>
  //           <h3 className="font-semibold text-lg">Leading Innovation</h3>
  //           <p className="mt-2 text-gray-600 text-sm text-justify">
  //             RedPluto’s relentless focus on emerging technologies and
  //             continuous innovation allows us to offer cutting-edge solutions.
  //             By partnering with us, you position your business ahead of the
  //             curve, ready to embrace the future.
  //           </p>
  //         </div>

  //         <div className="bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition border border-gray-100">
  //           <div className="text-blue-600 text-4xl mb-4">
  //             <img src={Client} alt="" />
  //           </div>
  //           <h3 className="font-semibold text-lg">Client Centric Approach</h3>
  //           <p className="mt-2 text-gray-600 text-sm text-justify">
  //             Our dedication to understanding your specific needs sets us apart.
  //             We’re here to deliver services and build lasting partnerships
  //             based on trust, transparency, and an unwavering commitment to
  //             excellence. At RedPluto Analytics, your success is our success.
  //           </p>
  //         </div>
  //       </div>
  //     </section>

  //     {/* Core members */}
  //     <section className="max-w-6xl mx-auto px-6 py-16 text-center">
  //       <h2 className="text-3xl font-bold text-gray-800 mb-10">
  //         The Dynamic Minds Leading RedPluto Analytics
  //       </h2>

  //       <div className="flex flex-wrap justify-center gap-8">
  //         <div className="w-80 bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition border border-gray-100">
  //           <div className="flex justify-center mb-4">
  //             <img src={Kishan} alt="integrated-solutions" />
  //           </div>
  //           <h3 className="font-semibold text-lg">Kishan Sanghani-CEO</h3>
  //           <p className="mt-2 text-gray-600 text-sm text-justify">
  //             Kishan Sanghani, the visionary leader propelling RedPluto
  //             Analytics is a graduate of BE in Information Technology from K.J.
  //             Somaiya, Mumbai. Kishan boasts over 12+ years of professional
  //             experience. His strategic brilliance and technical acumen enables
  //             seamless migration and data management on cloud platforms,
  //             enhancing efficiency and scalability.
  //           </p>
  //         </div>

  //         <div className="w-80 bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition border border-gray-100">
  //           <div className="flex justify-center mb-4">
  //             <img src={Harshit} alt="" />
  //           </div>
  //           <h3 className="font-semibold text-lg">Harshit Kothari-CTO</h3>
  //           <p className="mt-2 text-gray-600 text-sm text-justify">
  //             Harshit Kothari, the visionary Chief Technology Officer of
  //             RedPluto Analytics, shares roots with Kishan and is also a
  //             graduate from K.J. Somaiya, Mumbai. With 12+ professional
  //             experience, Harshit specializes in data development and
  //             architecture. The technical wizard masters Cloud Data
  //             Architecture, ETL Architecture, Data Modeling, and Project
  //             Management.
  //           </p>
  //         </div>
  //       </div>
  //     </section>
  //   </div>
  // );


  return (
    <div className="bg-[hsl(var(--background))] text-[hsl(var(--foreground))] min-h-screen transition-colors duration-300">
      {/* Hero Section */}
      <section className="text-center py-20 px-6">
        <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-700 to-indigo-500 text-transparent bg-clip-text">
          About RedPluto Analytics
        </h1>
        <p className="max-w-3xl mx-auto mt-6 text-[hsl(var(--muted-foreground))] leading-relaxed">
          We are a forward-thinking analytics and technology company committed
          to empowering organizations through data-driven transformation. Our
          mission is to enable smarter, faster, and more informed decisions by
          blending data science, business intelligence, and AI.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <button className="px-6 py-3 bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] rounded-md hover:bg-[hsl(var(--primary)/0.9)] transition">
            Get in Touch
          </button>
          <button className="px-6 py-3 border border-[hsl(var(--border))] rounded-md hover:bg-[hsl(var(--elevate-1))] transition">
            Learn More
          </button>
        </div>
      </section>

      {/* Stats Section */}
      <section className="text-center py-16 bg-gradient-to-r from-[hsl(var(--card))] to-[hsl(var(--background))] border-t border-[hsl(var(--border))]">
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

      {/* Our Story & Mission */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-3xl font-bold text-[hsl(var(--foreground))]">Our Story</h2>
          <p className="mt-4 text-[hsl(var(--muted-foreground))] leading-relaxed">
            At RedPluto Analytics, we offer cutting-edge data analytics
            advisory, consulting, and IT services aimed at delivering ROI and
            optimizing costs. Our expertise spans{" "}
            <b>Data Engineering, Data Warehousing, Data Visualization, ETL,
              AI/ML, Generative AI Chatbots, and ERP development</b>. Whether
            you require end-to-end project outsourcing, a hybrid collaboration
            model, or staff augmentation, we tailor our approach to maximize
            your data value, drive efficiency, and boost profitability.
          </p>
        </div>

        <div>
          <h2 className="text-3xl font-bold text-[hsl(var(--foreground))]">Why Choose Us</h2>
          <ul className="mt-4 text-[hsl(var(--muted-foreground))] leading-relaxed list-disc pl-5 space-y-2">
            <li>
              Our team is composed of seasoned data professionals who have
              successfully tackled projects across various industries.
            </li>
            <li>
              We understand that each business is unique. That’s why we tailor
              our analytics solutions to address your specific needs and goals.
            </li>
            <li>
              Our dedicated team of data analysts and scientists work tirelessly
              to uncover hidden patterns, trends, and opportunities within your
              data.
            </li>
            <li>
              We take data security seriously. Your information is handled with
              the utmost confidentiality and in compliance with industry
              standards.
            </li>
          </ul>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-bold text-[hsl(var(--foreground))] mb-10">
          Our Core Values
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {[
            {
              img: Integrated,
              title: "Integrated Solutions",
              text: "We offer a complete transformation package of integrated solutions that cover the entire spectrum of your needs.",
            },
            {
              img: Leading,
              title: "Leading Innovation",
              text: "Our relentless focus on emerging technologies allows us to offer cutting-edge solutions that keep you ahead of the curve.",
            },
            {
              img: Client,
              title: "Client Centric Approach",
              text: "We build lasting partnerships based on trust, transparency, and an unwavering commitment to excellence.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-[hsl(var(--card))] border border-[hsl(var(--card-border))] rounded-xl shadow-md p-8 hover:shadow-lg transition"
            >
              <div className="flex justify-center mb-4">
                <img src={item.img} alt={item.title} />
              </div>
              <h3 className="font-semibold text-lg text-[hsl(var(--foreground))]">
                {item.title}
              </h3>
              <p className="mt-2 text-[hsl(var(--muted-foreground))] text-sm text-justify">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Core Members */}
      <section className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-bold text-[hsl(var(--foreground))] mb-10">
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
              className="w-80 bg-[hsl(var(--card))] border border-[hsl(var(--card-border))] rounded-xl shadow-md p-8 hover:shadow-lg transition"
            >
              <div className="flex justify-center mb-4">
                <img src={member.img} alt={member.name} />
              </div>
              <h3 className="font-semibold text-lg text-[hsl(var(--foreground))]">{member.name}</h3>
              <p className="mt-2 text-[hsl(var(--muted-foreground))] text-sm text-justify">
                {member.text}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

// function Card({ title, children }) {
//   return (
//     <div className="bg-white rounded-xl shadow p-6">
//       <h5 className="font-semibold">{title}</h5>
//       <p className="mt-3 text-gray-600">{children}</p>
//     </div>
//   );
// }

// function Person({ name, role, bio, avatar }) {
//   const initials = name
//     .split(" ")
//     .map((n) => n[0])
//     .join("");
//   return (
//     <div className="bg-white rounded-xl shadow p-6 text-center">
//       {/* <div className="w-20 h-20 rounded-full bg-gray-200 mx-auto flex items-center justify-center text-xl font-bold">
//         {name.split(" ")[0][0]}
//       </div> */}
//       <Avatar className="w-12 h-12">
//         <AvatarImage src={avatar} alt={name} />
//         <AvatarFallback className="bg-primary/10 text-primary font-semibold">
//           {initials}
//         </AvatarFallback>
//       </Avatar>
//       <h6 className="mt-4 font-semibold">{name}</h6>
//       <p className="text-sm text-indigo-600">{role}</p>
//       <p className="mt-3 text-gray-600 text-sm">{bio}</p>
//     </div>
//   );
// }

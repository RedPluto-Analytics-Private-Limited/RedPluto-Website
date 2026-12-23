import React from "react";
import Advocacy from "../assets/Advocacy.svg";
import Business from "../assets/Business_Intelligence.svg";
import ModernData from "../assets/Data_Architecture.svg";
import Cloud_Analytics from "../assets/Cloud_Analytics.svg"

export default function Advisory_Consulting() {
  return (
    <div>
      <section className="text-center pt-20 pb-8 px-6">
        <h1 className="text-4xl md:text-3xl font-extrabold bg-gradient-to-r from-blue-700 to-indigo-500 text-transparent bg-clip-text bg-[length:200%_100%] animate-gradient-move">
          Strategic IT Advisory and Data Analytics Consulting Solutions
        </h1>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16 text-center">
        {/* <h2 className="text-3xl font-bold text-[hsl(var(--foreground))] mb-10">
          Our Core Values
        </h2> */}

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {[
            {
              img: Business,
              title: "Business Intelligence and Predictive Modeling",
              text: "Predict revenue models using advanced business intelligence tools, statistical techniques, and machine learning algorithms to uncover key performance drivers and future growth opportunities. Utilize data visualization platforms, dashboards, and trend analysis to translate complex data into actionable business insights. Develop forecasting models to estimate sales performance, optimize pricing strategies, and identify potential risks. Integrate predictive analytics into strategic planning processes to support evidence-based decision-making and improve operational efficiency.",
            },
            {
              img: Advocacy,
              title: "Advocacy on Vendor, Platform, People and Tools",
              text: "Enable companies to reshape their Data Platform through unique platform services, skilled people, and modern tools. Advocate for adopting innovative vendor solutions and open technologies that enhance scalability, interoperability, and data governance. Promote a culture of data-driven decision-making by empowering teams with the right skills, frameworks, and automation practices.",
            },
            {
              img: ModernData,
              title: "Modern Data Architecture and Data Strategy",
              text: `Empower businesses to achieve operational excellence and product leadership through innovative, agile, and tailored data architecture. Leverage cloud-native, scalable, and secure data platforms to enable seamless data integration, governance, and accessibility across the enterprise. Transform raw data into actionable insights using advanced analytics, AI, and machine learning, driving smarter, faster, and more informed decision-making. Foster a data-driven culture that aligns technology with business goals, ensuring agility, transparency, and measurable outcomes.`,
            },
            {
              img: ModernData,
              title: "Report Automation and Data Processing Strategy",
              text: `Our consulting service streamlines complex data processing workflows and automates report generation to enhance efficiency, accuracy, and speed in data-driven decision-making. By leveraging advanced data integration, transformation, and visualization tools, we enable organizations to consolidate information from multiple sources into unified, actionable insights.
              We design tailored automation frameworks that minimize manual intervention, reduce reporting errors, and ensure real-time data availability. Our solutions incorporate best practices in data governance, quality assurance, and analytics to support strategic planning and operational excellence.`,
            },
            {
              img: Cloud_Analytics,
              title: "Cloud Analytics and Migration Strategy",
              text: `Facilitate the acceleration of cloud migration strategies through in-depth impact analysis leveraging enterprise data, assessing business needs, and identifying opportunities to maximize ROI.
Enable data-driven decision-making by evaluating existing infrastructure, workloads, and application dependencies to determine optimal migration pathways.
Design scalable cloud architectures that align with organizational goals while ensuring cost efficiency, security, and compliance.
Leverage advanced analytics to forecast migration outcomes, mitigate risks, and enhance operational performance post-migration.`,
            },
            {
              img: ModernData,
              title: "Enterprise DevOps and Data Maturity Roadmap",
              text: `Promote collaboration by breaking organizational silos, enhancing data quality, and accelerating application development and delivery to gain a competitive advantage.
Foster a culture of continuous integration, continuous delivery (CI/CD), and automation to streamline operations and reduce time-to-market.
Leverage advanced analytics and data governance frameworks to ensure trusted, actionable insights across the enterprise.
Enable cross-functional teams to adopt agile practices that drive innovation, transparency, and accountability.
Integrate modern cloud-native technologies and scalable infrastructure to support evolving business demands.`,
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-[hsl(var(--card))] border border-[hsl(var(--card-border))] rounded-xl shadow-md hover:shadow-lg hover:scale-[1.03] transition"
            >
              <div className="flex justify-center mb-4">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full rounded-md object-cover"
                />
              </div>
              <div className="p-8">
                <h3 className="font-semibold text-lg text-[hsl(var(--foreground))]">
                {item.title}
              </h3>
              <p className="mt-2 text-[hsl(var(--muted-foreground))] text-sm text-justify">
                {item.text}
              </p>
              </div>
              
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

//export default Advisory_Consulting

import React, { useEffect } from "react"; // ✅ React hook
import { useLocation } from "wouter";     // if you really are using wouter
import Our_Expertise from "./Our_Expertise"
import Data_report from "../assets/Data_report-amico.svg"
import Cloud_devops from "../assets/Cloud_devops.svg"
import web_dev from "../assets/web_dev.svg"
import GenAi from "../assets/genai.svg"

export default function Different_Expertise(){

//     const location = useLocation();

//   useEffect(() => {
//     // Scroll to section if there is a hash
//     if (location.hash) {
//       const id = location.hash.replace("#", "");
//       const element = document.getElementById(id);
//       if (element) {
//         // Delay slightly to ensure DOM has rendered
//         setTimeout(() => {
//           element.scrollIntoView({ behavior: "smooth" });
//         }, 50);
//       }
//     } else {
//       // Scroll to top if no hash
//       window.scrollTo({ top: 0, behavior: "smooth" });
//     }
//   }, [location]);

    return (
    <>
      <Our_Expertise
        id="gen-ai"
        title="Generative AI & ML"
        description="We harness the power of cutting-edge AI and ML technologies to deliver innovative solutions that drive business growth and operational efficiency..."
        features={[
          "Custom-trained AI and ML models for specific business needs",
    "LLM integration (ChatGPT, Gemini, Claude, etc.) for enterprise workflows",
    "Data-driven decision systems using deep learning and NLP",
        ]}
        services={[
          "AI Model Development & Fine-tuning",
    "Natural Language Processing (NLP) Solutions",
    "Computer Vision Applications",
    "Generative AI Chatbots & Assistants",
        ]}
        image={GenAi}
        link="/expertise/ai-ml"
      />

      <Our_Expertise
        id="data-engineering"
        title="Data Engineering"
        description="Specializing in Data Engineering, we offer expertise in implementing data platforms both on-premises and on cloud environments, including AWS, Azure, and GCP. Our team excels in deploying big-data platforms on technologies such as Hadoop, DataBricks, and Snowflake, utilizing Spark / Pyspark for efficient…"
        features={[
          "Cloud-native data pipelines",
          "High-performance ETL processes",
          "Secure and compliant data storage",
        ]}
        services={[
          "Data Lake Design",
          "ETL Development",
          "Real-time Data Streaming",
          "Data Warehousing",
        ]}
        image={Data_report}
        reverse
        link="/expertise/data-engineering"
      />

      <Our_Expertise
        id="cloud"
        title="Cloud & DevOps"
        description="Specializing in Cloud Transformation, our services encompass expertise across a range of Cloud Platforms including AWS, Azure, GCP, and domestic cloud platforms. With seasoned professionals adept at migrating on-premise data to the cloud and code migration or redevelopment tailored to specific platform …"
        features={[
          "Automated deployment and monitoring",
          "Multi-cloud strategy support",
        ]}
        services={[
          "Kubernetes Management",
          "CI/CD Pipeline Setup",
          "Cloud Migration",
          "Infrastructure as Code",
        ]}
        image={Cloud_devops}
        link="/expertise/cloud"
      />

      <Our_Expertise
  id="web-mobile-dev"
  title="Web & Mobile Development"
  description="We build responsive, high-performance websites and mobile applications tailored to your business needs. Our solutions ensure seamless user experiences across devices and platforms, leveraging modern frameworks and best practices."
  features={[
    "Responsive design across all devices",
    "Performance-optimized web & mobile apps",
    "Cross-platform development with latest technologies",
    "Scalable & maintainable codebase",
  ]}
  services={[
    "Custom Web Development",
    "iOS & Android App Development",
    "Progressive Web Apps (PWA)",
    "UI/UX Design & Prototyping",
  ]}
  image={web_dev}
  link="/expertise/web-mobile"
/>

    </>
  );
}
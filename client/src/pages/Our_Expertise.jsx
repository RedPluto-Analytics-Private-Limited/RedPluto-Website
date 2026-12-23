import React from "react";
import { CheckCircle2 } from "lucide-react";

export default function Our_Expertise({
  id,
  title,
  description,
  features,
  services,
  image,
  reverse = false,
  link = "#",
}) {

  //   return (
  //     <div>
  //       <div id="web-crawling" class="py-[6.25rem] overflow-visible">
  //   <div class="justify-between items-center mx-0 mb-0 px-0 flex flex-row overflow-visible">

  //      {/* Left Column: Content */}
  //     <div class="pr-16 order-1 pl-0 w-[58%]">
  //       <div class="service-content">

  //         <h2 id="Web-Crawling-Solutions" class="service-heading heading-mobile">
  //           Web Crawling Solutions
  //         </h2>

  //         <div class="text-size-xmedium text-0-9rem">
  //           Efficiently crawl vast amounts of web data for your enterprise's growth, enabling you
  //           to make informed decisions with our hosted crawling solutions.
  //         </div>

  //         <div class="service-tag-container">
  //           <div class="tag-grid">

  //             <div class="service-tag bg-none">
  //               <img loading="lazy" src="https://cdn.prod.website-files.com/65d7787caae19304122b9284/66d55e7e539c62c4c396f1ec_correct.webp" alt=""/>
  //               <div class="text-size-xmedium text-color-576579 text-0-8rem">
  //                 Optimized for complex websites &amp; large-scale data
  //               </div>
  //             </div>

  //             <div class="service-tag bg-none">
  //               <img loading="lazy" src="https://cdn.prod.website-files.com/65d7787caae19304122b9284/66d55e7e539c62c4c396f1ec_correct.webp" alt=""/>
  //               <div class="text-size-xmedium text-color-576579 text-0-8rem">
  //                 Quality-assured datasets for enhanced insights
  //               </div>
  //             </div>

  //             <div class="service-list-wrapper">
  //               <div class="service-list-heading">
  //                 <strong class="bold-text-2">Service list</strong>
  //               </div>

  //               <div class="service-list-itemwrapper">
  //                 <div class="service-tag bg-none">
  //                   <img loading="lazy" src="https://cdn.prod.website-files.com/65d7787caae19304122b9284/66d55e7e539c62c4c396f1ec_correct.webp" alt=""/>
  //                   <div class="text-size-xmedium text-color-576579 text-0-8rem">Enterprise Crawling</div>
  //                 </div>

  //                 <div class="service-tag bg-none">
  //                   <img loading="lazy" src="https://cdn.prod.website-files.com/65d7787caae19304122b9284/66d55e7e539c62c4c396f1ec_correct.webp" alt=""/>
  //                   <div class="text-size-xmedium text-color-576579 text-0-8rem">Hosted Crawling</div>
  //                 </div>

  //                 <div class="service-tag bg-none">
  //                   <img loading="lazy" src="https://cdn.prod.website-files.com/65d7787caae19304122b9284/66d55e7e539c62c4c396f1ec_correct.webp" alt=""/>
  //                   <div class="text-size-xmedium text-color-576579 text-0-8rem">Cloud Crawling</div>
  //                 </div>

  //                 <div class="service-tag bg-none">
  //                   <img loading="lazy" src="https://cdn.prod.website-files.com/65d7787caae19304122b9284/66d55e7e539c62c4c396f1ec_correct.webp" alt=""/>
  //                   <div class="text-size-xmedium text-color-576579 text-0-8rem">Autonomous web Crawler</div>
  //                 </div>

  //               </div>
  //             </div>

  //           </div>
  //         </div>

  //         <a href="/web-crawling" class="button-2 is-white-button max-width-xxsmall btn-small w-button">
  //           Learn More
  //         </a>

  //       </div>

  //     </div>

  //      {/* Right Column: Image */}
  //     <div class="service-col-6 w-col w-col-5">
  //       <div data-w-id="fee48380-e794-7c9b-bfc1-a225f7425ea5">
  //         <img
  //           sizes="(max-width: 479px) 100vw, (max-width: 767px) 97vw, 40vw"
  //           srcset="https://cdn.prod.website-files.com/65d7787caae19304122b9284/68838882bb57dba653039de3_service%20page-%20web%20crawling-p-500.webp 500w, https://cdn.prod.website-files.com/65d7787caae19304122b9284/68838882bb57dba653039de3_service%20page-%20web%20crawling.webp 800w"
  //           src="https://cdn.prod.website-files.com/65d7787caae19304122b9284/68838882bb57dba653039de3_service%20page-%20web%20crawling.webp"
  //           alt=""
  //           loading="lazy"
  //           class="full-width-image d-none"
  //         />
  //       </div>
  //     </div>
  //     {/* end right column */}

  //   </div>
  //    {/* end service-row */}
  // </div>
  //  {/* end web-crawling section */}

  //     </div>
  //   )

  console.log("Features", features);
  // return (
  //   <section
  //     id={id}
  //     className="py-8 px-8 md:pr-16 pl-16 flex flex-col lg:flex-row items-center justify-between bg-white overflow-visible"
  //   >
  //     {/* Left Section */}
  //     <div className="lg:w-1/2 space-y-6 lg:pl-8">
  //       {/* Heading */}
  //       <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
  //         {title}
  //       </h2>

  //       {/* Description */}
  //       <p className="text-gray-600 text-lg leading-relaxed">{description}</p>

  //       {/* Feature List */}
  //       <div className="space-y-4">
  //         {features.map((item, i) => (
  //           <div
  //             key={i}
  //             className="flex items-center gap-3 bg-blue-50 rounded-full px-5 py-3 w-fit"
  //           >
  //             <CheckCircle2 className="text-blue-600 w-5 h-5" />
  //             <span className="text-gray-700 text-base">{item}</span>
  //           </div>
  //         ))}
  //       </div>

  //       {/* Service List */}
  //       <div className="pt-8">
  //         <h3 className="font-semibold text-gray-900 text-lg mb-4">
  //           Service list
  //         </h3>
  //         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
  //           {services.map((item, index) => (
  //             <div
  //               key={index}
  //               className="flex items-center gap-3 bg-blue-50 rounded-full px-5 py-3 w-fit"
  //             >
  //               <CheckCircle2 className="text-blue-600 w-5 h-5" />
  //               <span className="text-gray-700 text-base">{item}</span>
  //             </div>
  //           ))}
  //         </div>
  //       </div>

  //       {/* Button */}
  //       <a
  //         href="/web-crawling"
  //         className="inline-block mt-8 bg-blue-600 text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-blue-700 transition"
  //       >
  //         Learn More
  //       </a>
  //     </div>

  //     {/* Right Section - Image */}
  //     <div className="lg:w-1/2 flex justify-center mt-12 lg:mt-0">
  //       <img src={image} alt={title} className="w-[85%] max-w-md lg:max-w-lg" />
  //     </div>
  //   </section>
  // );

  return (
    <section
      id={id}
      className={`py-8 px-8 md:pr-16 pl-16 flex flex-col lg:flex-row items-center justify-between 
        bg-background text-foreground overflow-visible transition-colors duration-300
        ${reverse ? "lg:flex-row-reverse" : ""}`}
    >
      {/* Left Section */}
      <div className="lg:w-1/2 space-y-6 lg:pl-8">
        {/* Heading */}
        <h2 className="text-4xl lg:text-5xl font-bold">
          {title}
        </h2>

        {/* Description */}
        <p className="text-muted-foreground text-lg leading-relaxed">
          {description}
        </p>

        {/* Feature List */}
        <div className="space-y-4">
          {features.map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-3 bg-secondary text-secondary-foreground rounded-full px-5 py-3 w-fit hover-elevate transition"
            >
              <CheckCircle2 className="text-primary w-5 h-5" />
              <span className="text-base">{item}</span>
            </div>
          ))}
        </div>

        {/* Service List */}
        <div className="pt-8">
          <h3 className="font-semibold text-lg mb-4 text-foreground">
            Service list
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {services.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-3 bg-secondary text-secondary-foreground rounded-full px-5 py-3 w-fit hover-elevate transition"
              >
                <CheckCircle2 className="text-primary w-5 h-5" />
                <span className="text-base">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Button */}
        <a
          href={link}
          className="inline-block mt-8 bg-primary text-primary-foreground px-6 py-3 rounded-full text-sm font-medium hover:bg-opacity-90 transition"
        >
          Learn More
        </a>
      </div>

      {/* Right Section - Image */}
      <div className="lg:w-1/2 flex justify-center mt-12 lg:mt-0">
        <img
          src={image}
          alt={title}
          className="w-[85%] max-w-md lg:max-w-lg rounded-xl shadow-md"
        />
      </div>
    </section>
  );
}

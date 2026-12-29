import { SectionHeading } from "@/components/SectionHeading";
import { ScrollReveal } from "@/components/ScrollReveal";
import { useState } from "react";
import { TestimonialCard } from "./TestimonialCard";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    quote: "We have been working with RedPluto Analytics team for over 6 months now and they have done an amazing job with the reports, dashboards, and machine learning work for our ERP product. Their skills and fresh ideas helped us better understand our data and make smarter choices. The easy-to-use dashboards and prediction models they built are now really valuable tools for our company. We definitely recommend RedPluto Analytics for their excellent data analysis services.",
    name: "Mukesh Prasad Sahu",
    role: "Founder and Managing Director",
    company: "Vedant Tech Solutions",
  },
  {
    quote: "I highly recommend RedPluto Analytics for their Outstanding data analytics team. Their staff augmentation services have been invaluable to us, providing the right solutions for our customer's needs. Their team's expertise and dedication have greatly contributed to our project's success. Working with them has been a seamless and rewarding experience.",
    name: "Jyoti Rani",
    role: "Founder & CEO",
    company: "CloudArv Consulting",
  },
  {
    quote: "It is a great experience working with the RedPluto Analytics team. They have got exceptional expertise in data analytics for IoT devices. Their advisory and consulting services have been invaluable to us, providing insightful guidance on harnessing data from IoT devices. Working with them has been a great experience, and I confidently endorse their services.",
    name: "Madhan Babu Sondur",
    role: "Founder & CEO",
    company: "Ylectric Labs Pvt Ltd",
  },
];

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Client Testimonials"
          intro="Hear what our clients say about their experience with RedPluto Analytics"
          testId="text-testimonials-title"
        />

        <div className="relative">
          <ScrollReveal stagger className="hidden md:grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} />
            ))}
          </ScrollReveal>

          <div className="md:hidden">
            <div key={currentIndex} className="page-enter">
              <TestimonialCard {...testimonials[currentIndex]} />
            </div>
            
            <div className="flex items-center justify-center gap-4 mt-6">
              <Button
                variant="outline"
                size="icon"
                onClick={prev}
                aria-label="Previous testimonial"
                data-testid="button-testimonial-prev"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>
              
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    aria-label={`Show testimonial ${index + 1}`}
                    aria-current={index === currentIndex}
                    className={`h-6 bg-clip-content py-2 rounded-full transition-all ${
                      index === currentIndex ? 'bg-primary w-8' : 'bg-input w-6'
                    }`}
                    onClick={() => setCurrentIndex(index)}
                    data-testid={`button-testimonial-dot-${index}`}
                  />
                ))}
              </div>
              
              <Button
                variant="outline"
                size="icon"
                onClick={next}
                aria-label="Next testimonial"
                data-testid="button-testimonial-next"
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

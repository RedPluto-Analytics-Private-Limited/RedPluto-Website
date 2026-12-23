import { TestimonialCard } from "../TestimonialCard";

export default function TestimonialCardExample() {
  return (
    <div className="p-8 max-w-md">
      <TestimonialCard
        quote="We have been working with RedPluto Analytics team for over 6 months now and they have done an amazing job with the reports, dashboards, and machine learning work for our ERP product."
        name="Mukesh Prasad Sahu"
        role="Founder and Managing Director"
        company="Vedant Tech Solutions"
      />
    </div>
  );
}

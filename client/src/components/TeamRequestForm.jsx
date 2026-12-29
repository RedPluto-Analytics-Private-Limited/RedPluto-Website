import { useEffect } from "react";
import { Check } from "lucide-react";
import { useSearch } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { PrivacyNotice } from "@/components/PrivacyNotice";
import { ScrollReveal } from "@/components/ScrollReveal";
import { useEnquiryForm } from "@/hooks/useEnquiryForm";

// Preselect one with /staffing?engagement=<value>#team-request.
const engagements = [
  { value: "fde", label: "Forward Deployed Engineers (FDE)" },
  { value: "dedicated-team", label: "Dedicated Engineering Team" },
  { value: "staff-augmentation", label: "IT Staff Augmentation" },
  { value: "not-sure", label: "Not Sure Yet" },
];

const teamSizes = ["1 Person", "2-5 People", "6-10 People", "More Than 10 People"];
const startDates = ["As Soon as Possible", "Within a Month", "In 1-3 Months", "Still Planning"];

const emptyForm = { name: "", email: "", company: "", engagement: "", skills: "", teamSize: "", start: "", message: "" };

const toEnquiry = (form) => {
  const engagement = engagements.find(({ value }) => value === form.engagement)?.label ?? "";
  return {
    subject: `Team request: ${engagement || "General"}`,
    fields: {
      name: form.name,
      email: form.email,
      company: form.company,
      engagement,
      skills: form.skills,
      "team size": form.teamSize,
      start: form.start,
      message: form.message,
    },
  };
};

const points = [
  "Tell us the skills and the size of the team you need.",
  "We suggest the engagement model that fits.",
  "You decide how and when the team starts.",
];

function Field({ name, label, wide = false, children }) {
  return (
    <div className={`space-y-2 ${wide ? "sm:col-span-2" : ""}`}>
      <label htmlFor={`team-${name}`} className="text-sm font-medium">{label}</label>
      {children}
    </div>
  );
}

const selectClass =
  "flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-base md:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

export function TeamRequestForm() {
  const search = useSearch();
  const { formData, setFormData, handleChange, handleSubmit, isSubmitting } = useEnquiryForm({
    emptyForm,
    required: ["name", "email", "skills"],
    toEnquiry,
  });

  useEffect(() => {
    const engagement = new URLSearchParams(search).get("engagement");
    if (engagements.some(({ value }) => value === engagement)) {
      setFormData((current) => ({ ...current, engagement }));
    }
  }, [search, setFormData]);

  const control = (name) => ({
    id: `team-${name}`,
    name,
    value: formData[name],
    onChange: handleChange,
    "data-testid": `input-team-${name}`,
  });

  return (
    <section id="team-request" className="section scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-5 gap-8 lg:gap-12 items-start">
        <ScrollReveal className="lg:col-span-2">
          <p className="eyebrow mb-3">Team Request</p>
          <h2 className="section-title">Tell Us Who You Need</h2>
          <p className="section-intro">
            Share the skills, the project, and the timeline. Our team will reply with the next step.
          </p>
          <ul className="mt-6 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <Check className="w-5 h-5 mt-0.5 shrink-0 text-chart-2" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </ScrollReveal>

        <ScrollReveal className="lg:col-span-3 surface-static p-5 sm:p-6 shadow-lg">
          <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4" data-testid="form-team-request">
            <Field name="name" label="Name *">
              <Input {...control("name")} placeholder="Your name" autoComplete="name" required />
            </Field>
            <Field name="email" label="Email *">
              <Input {...control("email")} type="email" placeholder="your@email.com" autoComplete="email" required />
            </Field>
            <Field name="company" label="Company">
              <Input {...control("company")} placeholder="Your company name" autoComplete="organization" />
            </Field>
            <Field name="engagement" label="Engagement Type">
              <select {...control("engagement")} className={selectClass}>
                <option value="">Select a Type</option>
                {engagements.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
              </select>
            </Field>
            <Field name="skills" label="Skills Needed *" wide>
              <Input {...control("skills")} placeholder="For example: React, Python, data engineering" required />
            </Field>
            <Field name="teamSize" label="Team Size">
              <select {...control("teamSize")} className={selectClass}>
                <option value="">Select a Size</option>
                {teamSizes.map((size) => <option key={size}>{size}</option>)}
              </select>
            </Field>
            <Field name="start" label="Start Date">
              <select {...control("start")} className={selectClass}>
                <option value="">Select a Start Date</option>
                {startDates.map((date) => <option key={date}>{date}</option>)}
              </select>
            </Field>
            <Field name="message" label="Project Details" wide>
              <Textarea {...control("message")} placeholder="What will the team work on?" rows={3} />
            </Field>
            <div className="sm:col-span-2 space-y-3">
              <Button type="submit" size="lg" className="w-full" disabled={isSubmitting} data-testid="button-submit-team">
                {isSubmitting ? "Sending..." : "Request Your Team"}
              </Button>
              <PrivacyNotice className="text-center" />
            </div>
          </form>
        </ScrollReveal>
      </div>
    </section>
  );
}

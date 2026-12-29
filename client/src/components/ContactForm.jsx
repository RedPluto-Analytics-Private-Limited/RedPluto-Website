import { useEffect } from 'react';
import { useSearch } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { PrivacyNotice } from '@/components/PrivacyNotice';
import { useEnquiryForm } from '@/hooks/useEnquiryForm';
import { getProduct } from '@/lib/products';
import { interests } from '@/lib/verticals';
import { Mail, User, MessageSquare, Building2, ListChecks } from 'lucide-react';

const emptyForm = { name: '', email: '', company: '', interest: '', message: '' };

const toEnquiry = ({ name, email, company, interest, message }) => {
  const topic = interests.find(({ value }) => value === interest)?.label;
  return {
    subject: `Website enquiry: ${topic ?? 'General'}`,
    fields: { name, email, company, interest: topic ?? '', message },
  };
};

export function ContactForm() {
  const search = useSearch();
  const { formData, setFormData, handleChange, handleSubmit, isSubmitting } = useEnquiryForm({
    emptyForm,
    required: ['name', 'email', 'message'],
    toEnquiry,
  });

  // Preselect the topic from links such as /contact?interest=fde
  useEffect(() => {
    const requested = new URLSearchParams(search).get('interest');
    const interest = getProduct(requested)?.id ?? requested;
    if (interests.some(({ value }) => value === interest)) {
      setFormData((current) => ({ ...current, interest }));
    }
  }, [search, setFormData]);

  return (
    <section className="section section-tint" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          <div className="enter-stagger">
            <h1 className="text-gradient text-4xl md:text-5xl font-bold tracking-tight pb-1 mb-4" data-testid="text-contact-title">
              Get in Touch
            </h1>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Ask for a product demo, discuss a software project, build your team, or get advice on your technology plans. Share a few details and our team will reply.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Email Us</h3>
                  <a href="mailto:info@redplutoanalytics.com" className="text-muted-foreground hover:text-primary transition-colors">info@redplutoanalytics.com</a>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Building2 className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Visit Us</h3>
                  <p className="text-muted-foreground">Bengaluru | Pune</p>
                </div>
              </div>
            </div>
          </div>

          <Card className="surface-static bg-background dark:bg-card hero-rise p-5 sm:p-6 shadow-lg">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="contact-name" className="text-sm font-medium flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Name *
                </label>
                <Input
                  type="text"
                  id="contact-name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                  data-testid="input-name"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-email" className="text-sm font-medium flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Email *
                </label>
                <Input
                  type="email"
                  id="contact-email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                  data-testid="input-email"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-company" className="text-sm font-medium flex items-center gap-2">
                  <Building2 className="w-4 h-4" />
                  Company
                </label>
                <Input
                  type="text"
                  id="contact-company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Your company name"
                  data-testid="input-company"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-interest" className="text-sm font-medium flex items-center gap-2">
                  <ListChecks className="w-4 h-4" />
                  I'm Interested In
                </label>
                <select
                  id="contact-interest"
                  name="interest"
                  value={formData.interest}
                  onChange={handleChange}
                  className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-2 text-base md:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  data-testid="select-interest"
                >
                  <option value="">Select a Topic</option>
                  {interests.map(({ value, label }) => (
                    <option key={value} value={value}>{label}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-message" className="text-sm font-medium flex items-center gap-2">
                  <MessageSquare className="w-4 h-4" />
                  Message *
                </label>
                <Textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your project..."
                  rows={5}
                  required
                  data-testid="input-message"
                />
              </div>

              <Button 
                type="submit"
                size="lg"
                className="w-full"
                disabled={isSubmitting}
                data-testid="button-submit-contact"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </Button>
              <PrivacyNotice className="text-center" />
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
}

import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { CONTACT_EMAIL, submitEnquiry } from "@/lib/submitEnquiry";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * State, validation, and sending for the enquiry forms.
 * `toEnquiry` turns the form values into the `{ subject, fields }` that submitEnquiry sends.
 */
export function useEnquiryForm({ emptyForm, required, toEnquiry }) {
  const { toast } = useToast();
  const [formData, setFormData] = useState(emptyForm);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = ({ target: { name, value } }) => {
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (required.some((name) => !formData[name].trim())) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    if (!EMAIL_PATTERN.test(formData.email)) {
      toast({
        title: "Invalid Email",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await submitEnquiry(toEnquiry(formData));
      if (result === "sent") {
        toast({
          title: "Message Sent!",
          description: "Thank you for contacting us. We'll get back to you soon.",
        });
        setFormData(emptyForm);
      } else {
        toast({
          title: "Finish in Your Email App",
          description: `We opened an email with your details. Press send there, or write to ${CONTACT_EMAIL}.`,
        });
      }
    } catch {
      toast({
        title: "Message Not Sent",
        description: `Something went wrong. Please try again or write to ${CONTACT_EMAIL}.`,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return { formData, setFormData, handleChange, handleSubmit, isSubmitting };
}

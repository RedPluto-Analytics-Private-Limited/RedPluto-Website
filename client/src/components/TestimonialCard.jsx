import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Quote } from "lucide-react";

export function TestimonialCard({ quote, name, role, company, avatar }) {
  const initials = name.split(' ').map(n => n[0]).join('');
  
  return (
    <figure className="surface-card p-6 h-full flex flex-col">
      <Quote className="w-10 h-10 text-primary/40 mb-4" />
      <blockquote className="text-muted-foreground leading-relaxed mb-6 flex-grow" data-testid={`text-testimonial-${name.toLowerCase().replace(/\s+/g, '-')}`}>
        {quote}
      </blockquote>
      <figcaption className="flex items-center gap-4 pt-5 border-t border-border">
        <Avatar className="w-12 h-12 shrink-0">
          <AvatarImage src={avatar} alt={name} />
          <AvatarFallback className="bg-primary/10 text-link font-semibold">
            {initials}
          </AvatarFallback>
        </Avatar>
        <div>
          <div className="font-semibold" data-testid={`text-name-${name.toLowerCase().replace(/\s+/g, '-')}`}>
            {name}
          </div>
          <div className="text-sm text-muted-foreground">
            {role}, {company}
          </div>
        </div>
      </figcaption>
    </figure>
  );
}

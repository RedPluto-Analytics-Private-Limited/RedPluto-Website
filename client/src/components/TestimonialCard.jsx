import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Quote } from "lucide-react";

export function TestimonialCard({ quote, name, role, company, avatar }) {
  const initials = name.split(' ').map(n => n[0]).join('');
  
  return (
    <Card className="p-8 h-full flex flex-col hover:shadow-lg transition-all hover-elevate">
      <Quote className="w-10 h-10 text-primary/20 mb-4" />
      <p className="text-muted-foreground leading-relaxed mb-6 flex-grow" data-testid={`text-testimonial-${name.toLowerCase().replace(/\s+/g, '-')}`}>
        {quote}
      </p>
      <div className="flex items-center gap-4">
        <Avatar className="w-12 h-12">
          <AvatarImage src={avatar} alt={name} />
          <AvatarFallback className="bg-primary/10 text-primary font-semibold">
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
      </div>
    </Card>
  );
}

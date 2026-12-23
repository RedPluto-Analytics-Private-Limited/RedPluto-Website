import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function ExpertiseCard({ icon: Icon, title, description, href }) {
  return (
    <Card className="p-8 hover:shadow-xl transition-all duration-300 group border-l-4 border-l-primary hover-elevate">
      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
        <Icon className="w-6 h-6 text-primary" />
      </div>
      
      <h3 className="text-xl font-semibold mb-3" data-testid={`text-expertise-${title.toLowerCase().replace(/\s+/g, '-')}`}>
        {title}
      </h3>
      
      <p className="text-muted-foreground mb-6 leading-relaxed">
        {description}
      </p>
      
      <Button variant="ghost" className="gap-2 p-0 h-auto" data-testid={`button-learn-${title.toLowerCase().replace(/\s+/g, '-')}`}>
        Learn More
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </Button>
    </Card>
  );
}

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

export function ExpertiseCard({ icon: Icon, title, description, href }) {
  const slug = title.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="surface-card group p-6 flex flex-col">
      <div className="icon-tile mb-5">
        <Icon className="w-6 h-6" />
      </div>

      <h3 className="text-xl font-semibold mb-2" data-testid={`text-expertise-${slug}`}>
        {title}
      </h3>

      <p className="text-muted-foreground leading-relaxed">
        {description}
      </p>

      {href && (
        <div className="mt-auto pt-4">
          <Button asChild variant="ghost" className="gap-2 px-0 text-link" data-testid={`button-learn-${slug}`}>
            <Link href={href} aria-label={`Learn more about ${title}`}>
              Learn More
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      )}
    </div>
  );
}

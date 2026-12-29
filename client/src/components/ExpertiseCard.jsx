import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { IconHeading } from "@/components/IconHeading";

// `tags` and `href` are optional. With `href`, the whole card is a link.
export function ExpertiseCard({ icon, title, description, tags, href }) {
  const slug = title.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="surface-card relative overflow-hidden p-5 flex flex-col">
      {href && (
        <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary to-chart-2" aria-hidden="true" />
      )}
      <IconHeading icon={icon} title={title} testId={`text-expertise-${slug}`} />

      <p className="text-muted-foreground leading-relaxed">
        {description}
      </p>

      {tags && (
        <ul className="mt-4 mb-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li key={tag} className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium">
              {tag}
            </li>
          ))}
        </ul>
      )}

      {href && (
        <Link
          href={href}
          className="card-link mt-auto self-start inline-flex items-center gap-2 text-sm font-medium text-link"
          aria-label={`Learn more about ${title}`}
          data-testid={`button-learn-${slug}`}
        >
          Learn More
          <ArrowRight className="w-4 h-4" />
        </Link>
      )}
    </div>
  );
}

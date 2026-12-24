import { ArrowRight, Check, ExternalLink } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export function ProductCard({ product, compact = false }) {
  const { id, name, tagline, image, description, benefits, url } = product;
  const Heading = compact ? "h3" : "h2";
  const imageHeight = compact ? "h-40" : "h-64";

  return (
    <div
      id={compact ? undefined : id}
      className="surface-card overflow-hidden flex flex-col scroll-mt-20"
      data-testid={`card-product-${id}`}
    >
      {image ? (
        <img src={image} alt="" loading="lazy" className={`w-full object-cover ${imageHeight}`} />
      ) : (
        <div className={`w-full brand-panel flex items-center justify-center !border-0 text-4xl font-bold ${imageHeight}`} aria-hidden="true">
          {name}
        </div>
      )}
      <div className={`flex flex-col flex-1 ${compact ? "p-6" : "p-6 lg:p-8"}`}>
        <Heading className="text-2xl font-bold">{name}</Heading>
        <p className="mt-1 mb-4 text-sm font-medium text-link">{tagline}</p>
        <p className="text-muted-foreground leading-relaxed mb-6">{description}</p>

        {!compact && (
          <>
            <h3 className="text-lg font-semibold mb-3">Key Benefits</h3>
            <ul className="space-y-2 mb-8">
              {benefits.map((benefit) => (
                <li key={benefit} className="text-muted-foreground flex items-start gap-3">
                  <Check className="w-4 h-4 mt-1 text-primary flex-shrink-0" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </>
        )}

        <div className="mt-auto flex flex-wrap gap-3">
          <Button asChild size={compact ? "default" : "lg"} className="flex-1">
            <Link href={`/contact?interest=${id}`} aria-label={`Request a demo of ${name}`}>
              Request a Demo
            </Link>
          </Button>
          {compact ? (
            <Button asChild variant="outline" className="flex-1">
              <Link href={`/products#${id}`} aria-label={`See details of ${name}`}>
                Details
                <ArrowRight />
              </Link>
            </Button>
          ) : (
            url && (
              <Button asChild size="lg" variant="outline" className="flex-1">
                <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`Visit the ${name} website`}>
                  Visit Website
                  <ExternalLink />
                </a>
              </Button>
            )
          )}
        </div>
      </div>
    </div>
  );
}

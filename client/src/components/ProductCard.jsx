import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ProductImage } from "@/components/ProductImage";
import { productPath } from "@/lib/products";

export function ProductCard({ product, headingLevel: Heading = "h3" }) {
  const { id, name, summary, description } = product;

  return (
    <div className="surface-card group relative overflow-hidden flex flex-col" data-testid={`card-product-${id}`}>
      <div className="overflow-hidden">
        <ProductImage product={product} className="aspect-[2/1] text-3xl transition-transform duration-500 group-hover:scale-105" />
      </div>
      <div className="flex flex-col flex-1 p-5">
        <Heading className="text-xl font-bold">{name}</Heading>
        <p className="mb-3 text-sm font-medium text-link">{summary}</p>
        <p className="text-muted-foreground leading-relaxed mb-5">{description}</p>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
          <Button asChild className="!z-10">
            <Link href={`/contact?interest=${id}`} aria-label={`Request a demo of ${name}`}>
              Request a Demo
            </Link>
          </Button>
          <Link href={productPath(id)} className="card-link inline-flex items-center gap-2 text-sm font-medium text-link" aria-label={`View details of ${name}`}>
            View Details
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

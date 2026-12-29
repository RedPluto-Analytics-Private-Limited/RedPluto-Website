import { ArrowLeft, Check, ExternalLink } from "lucide-react";
import { Link, Redirect } from "wouter";
import { Button } from "@/components/ui/button";
import { CTASection } from "@/components/CTASection";
import { ProductImage } from "@/components/ProductImage";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SectionHeading } from "@/components/SectionHeading";
import { getProduct, productPath } from "@/lib/products";
import NotFound from "@/pages/not-found";

export default function ProductDetail({ params }) {
  const product = getProduct(params.id);
  if (!product) return <NotFound />;

  const { id, name, summary, tagline, description, benefits, url } = product;
  if (id !== params.id) return <Redirect to={productPath(id)} replace />;

  return (
    <div data-testid={`page-product-${id}`}>
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-br from-card via-chart-2/10 to-background">
        <div className="drift-glow" aria-hidden="true" />
        <div className="section relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 !pt-6">
          <Link href="/products" className="mb-6 inline-flex items-center gap-2 py-1 text-sm font-medium text-link hover:underline">
            <ArrowLeft className="w-4 h-4" />
            All Products
          </Link>
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="enter-stagger">
              <p className="eyebrow mb-3">{summary}</p>
              <h1 className="text-gradient pb-1 text-4xl md:text-5xl font-bold tracking-tight" data-testid="text-page-title">{name}</h1>
              {tagline !== summary && <p className="mt-2 text-xl font-semibold">{tagline}</p>}
              <p className="mt-4 text-lg text-muted-foreground leading-relaxed">{description}</p>
              <div className="mt-6 flex flex-wrap gap-4">
                <Button asChild size="lg">
                  <Link href={`/contact?interest=${id}`}>Request a Demo</Link>
                </Button>
                {url && (
                  <Button asChild size="lg" variant="outline" className="bg-background">
                    <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`Visit the ${name} website`}>
                      Visit Website
                      <ExternalLink />
                    </a>
                  </Button>
                )}
              </div>
            </div>
            <div className="hero-rise surface-static overflow-hidden shadow-xl">
              <ProductImage product={product} className="aspect-[16/10] text-5xl" />
            </div>
          </div>
        </div>
      </section>

      <section className="section max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Key Benefits" />
        <ScrollReveal as="ul" stagger className="flex flex-wrap justify-center gap-4">
          {benefits.map(({ title, text }) => (
            <li key={title} className="surface-card w-full p-5 sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.67rem)]">
              <h3 className="flex items-center gap-3 font-semibold">
                <Check className="w-5 h-5 shrink-0 text-primary" />
                {title}
              </h3>
              <p className="mt-2 text-muted-foreground leading-relaxed">{text}</p>
            </li>
          ))}
        </ScrollReveal>
      </section>

      <CTASection
        flush
        title={`See ${name} in Action`}
        text="Tell us how you work today, and we will show you the parts that matter to your team."
        interest={id}
        cta="Request a Demo"
      />
    </div>
  );
}

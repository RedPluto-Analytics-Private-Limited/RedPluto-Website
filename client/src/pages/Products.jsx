import { Redirect } from "wouter";
import { PageHeader } from "@/components/PageHeader";
import { CTASection } from "@/components/CTASection";
import { ProductCard } from "@/components/ProductCard";
import { ScrollReveal } from "@/components/ScrollReveal";
import { getProduct, productPath, products } from "@/lib/products";

export default function Products() {
  // Older links used /products#<id>. Send them to the product's own page.
  const linked = getProduct(window.location.hash.slice(1));
  if (linked) return <Redirect to={productPath(linked.id)} replace />;

  return (
    <div>
      <PageHeader
        label="Product Innovation"
        title="Products Built for Real Business Problems"
        intro="Customer calls, commodity operations, records, and event leads: four focused products, designed and supported by our own team."
      />

      <section className="section max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal stagger className="grid md:grid-cols-2 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} headingLevel="h2" />
          ))}
        </ScrollReveal>
      </section>

      <CTASection
        flush
        title="Need Something These Products Do Not Cover?"
        text="Our engineers can extend a product, connect it to your systems, or build what you need from the ground up."
        interest="digital-engineering"
      />
    </div>
  );
}

import { PageHeader } from "@/components/PageHeader";
import { CTASection } from "@/components/CTASection";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/products";

export default function Products() {
  return (
    <div>
      <PageHeader
        label="Product Innovation"
        title="Products Built for Real Business Problems"
        intro="Records, event leads, commodity operations, and customer calls: four focused products, designed and supported by our own team."
      />

      <section className="section max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <CTASection
        flush
        title="Need something these products do not cover?"
        text="Our engineers can extend a product, connect it to your systems, or build what you need from the ground up."
        interest="digital-engineering"
      />
    </div>
  );
}

import { ProductCard } from "@/components/ProductCard";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SectionHeading } from "@/components/SectionHeading";
import { products } from "@/lib/products";

export function ProductsSection() {
  return (
    <section className="section section-tint">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Our Products"
          intro="Four products we designed, built, and support ourselves"
          testId="text-products-section-title"
        />
        <ScrollReveal stagger className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}

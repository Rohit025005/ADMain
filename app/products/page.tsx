import type { Metadata } from "next";
import { getProductsData } from "@/lib/products";
import ProductGrid from "@/components/product/ProductGrid";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse our complete catalog of industrial flow meters, conductivity meters, pH instruments, and precision measurement solutions.",
};

export default function ProductsPage() {
  const productsData = getProductsData();
  const allProducts = productsData.categories.flatMap((cat) => cat.products);
  const categories = productsData.categories.map((cat) => ({
    slug: cat.slug,
    name: cat.name,
  }));

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-primary py-20 px-8 lg:px-24 flex flex-col items-start gap-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `linear-gradient(30deg, #101a77 12%, transparent 12.5%, transparent 87%, #101a77 87.5%, #101a77), linear-gradient(150deg, #101a77 12%, transparent 12.5%, transparent 87%, #101a77 87.5%, #101a77)`,
              backgroundSize: "80px 140px",
            }}
          />
        </div>
        <div className="z-10">
          <p className="technical-label text-secondary mb-2">
            Technical Catalog v4.0
          </p>
          <h1 className="text-white text-5xl md:text-7xl font-bold tracking-tighter max-w-4xl leading-none">
            PRECISION MEASUREMENT SOLUTIONS.
          </h1>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 px-8 md:px-20">
        <ProductGrid products={allProducts} categories={categories} />
      </section>
    </div>
  );
}

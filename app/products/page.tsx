import type { Metadata } from "next";
import Image from "next/image";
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
      <section className="relative min-h-[400px] flex items-center px-4 sm:px-6 md:px-20 py-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/products/banner101.png"
            alt="Precision Measurement Banner"
            fill
            preload
            sizes="100vw"
            className="object-cover"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0f1c]/90 via-[#0a0f1c]/70 to-transparent z-10" />

        <div className="relative z-20">
          <p className="technical-label text-secondary mb-2">
            Technical Catalog v4.0
          </p>
          <h1 className="text-white text-4xl sm:text-5xl md:text-7xl font-bold tracking-tighter max-w-4xl leading-none">
            PRECISION MEASUREMENT SOLUTIONS.
          </h1>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 md:px-20">
        <ProductGrid products={allProducts} categories={categories} />
      </section>
    </div>
  );
}

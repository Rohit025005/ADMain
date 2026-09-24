import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { FileText, Phone, Mail, ArrowRight } from "lucide-react";
import { getProductBySlug, getRelatedProducts, getAllProducts } from "@/lib/products";
import { CONTACT_INFO, WHATSAPP_CONFIG } from "@/lib/constants";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ProductGallery from "@/components/product/ProductGallery";
import type { Metadata } from "next";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const products = getAllProducts();
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  return {
    title: product.name,
    description: product.shortDescription,
    openGraph: {
      title: `${product.name} | Accurate Devices`,
      description: product.shortDescription,
      images: [{ url: product.image }],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product, 3);

  return (
    <div className="max-w-7xl mx-auto pt-8 sm:pt-12 px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24">
      <Breadcrumbs
        items={[
          { label: "Products", href: "/products" },
          { label: product.category },
          { label: product.name },
        ]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Product Gallery */}
        <div className="lg:col-span-7 min-w-0">
          <ProductGallery
            name={product.name}
            image={product.image}
            gallery={product.gallery}
          />
          </div>

        {/* Product Info */}
        <div className="lg:col-span-5 min-w-0 flex flex-col gap-8">
          <div>
            <p className="technical-label text-secondary mb-2">{product.category}</p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-headline font-bold text-primary leading-[0.95] sm:leading-[0.9] tracking-tighter mb-6">
              {product.name}
            </h1>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              {product.fullDescription}
            </p>
          </div>

          {/* Specs Table */}
          <div className="bg-surface-container-lowest border-l-4 border-primary">
            <div className="bg-tertiary px-4 sm:px-6 py-3">
              <span className="text-[10px] font-black text-white tracking-[0.2em] uppercase">
                Technical Specifications
              </span>
            </div>
            <div className="divide-y divide-outline-variant/10">
              {product.specs.slice(0, 6).map((spec, index) => (
                <div
                  key={spec.label}
                  className={`grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-4 px-4 sm:px-6 py-4 ${
                    index % 2 === 1 ? "bg-surface-container-low" : ""
                  }`}
                >
                  <span className="text-[10px] font-bold text-outline uppercase tracking-wider">
                    {spec.label}
                  </span>
                  <span className="text-sm font-headline font-semibold text-primary break-words min-w-0">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick CTAs */}
          <div className="flex flex-col gap-4">
            <Link
              href={`/quote/standard?product=${product.slug}`}
              className="w-full bg-primary text-on-primary py-4 font-headline uppercase text-[10px] font-bold tracking-[0.15em] text-center hover:bg-primary-container transition-all active:scale-[0.98]"
            >
              Request Quote
            </Link>

            {product.datasheet && (
              <a
                href={product.datasheet}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full border-2 border-primary text-primary py-3 font-headline uppercase text-xs tracking-widest text-center hover:bg-primary hover:text-white transition-all flex items-center justify-center gap-3"
              >
                <FileText className="h-5 w-5" />
                Download PDF Datasheet
              </a>
            )}

            <div className="flex gap-2">
              <a
                href={`https://wa.me/${WHATSAPP_CONFIG.number}?text=${encodeURIComponent(WHATSAPP_CONFIG.message(product.name))}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-3 border border-outline-variant py-3 text-[10px] font-bold uppercase tracking-widest hover:border-primary transition-colors"
              >
                <Phone className="h-4 w-4" /> WhatsApp
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(`Enquiry about ${product.name}`)}`}
                className="flex-1 flex items-center justify-center gap-3 border border-outline-variant py-3 text-[10px] font-bold uppercase tracking-widest hover:border-primary transition-colors"
              >
                <Mail className="h-4 w-4" /> Email Us
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Specs */}
      {product.specs.length > 6 && (
        <div className="mt-16">
          <h2 className="text-2xl font-headline font-bold text-primary uppercase tracking-tighter mb-8">
            Complete Specifications
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {product.specs.slice(6).map((spec) => (
              <div
                key={spec.label}
                className="bg-surface-container-low p-4 flex flex-col sm:flex-row justify-between gap-2"
              >
                <span className="text-xs text-outline uppercase">{spec.label}</span>
                <span className="text-sm font-semibold text-primary break-words min-w-0">{spec.value}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Pipe Size Range */}
      {product.pipeRange && product.pipeRange.length > 0 && (
        <div className="mt-16">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8">
            <h2 className="text-2xl font-headline font-bold text-primary uppercase tracking-tighter">
              Pipe Size Selection Guide
            </h2>
            <div className="h-[2px] flex-grow bg-outline-variant/30" />
          </div>
          <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-surface-container text-primary border-b border-outline-variant/20">
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest">
                    Pipe Size (NB)
                  </th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest">
                    Min Flow
                  </th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest">
                    Max Flow
                  </th>
                  {product.pipeRange[0].unit && (
                    <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest">
                      Unit
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10 text-sm">
                {product.pipeRange.map((range) => (
                  <tr
                    key={range.size}
                    className="hover:bg-surface-container-low transition-colors"
                  >
                    <td className="px-6 py-4 font-bold text-primary">{range.size}</td>
                    <td className="px-6 py-4">{range.minFlow}</td>
                    <td className="px-6 py-4">{range.maxFlow}</td>
                    {range.unit && <td className="px-6 py-4">{range.unit}</td>}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Applications */}
      {product.applications && product.applications.length > 0 && (
        <div className="mt-16">
          <h2 className="text-2xl font-headline font-bold text-primary uppercase tracking-tighter mb-8">
            Applications
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {product.applications.map((app) => (
              <div
                key={app}
                className="bg-surface-container-low p-4 text-center text-sm text-on-surface-variant hover:bg-secondary hover:text-white transition-colors"
              >
                {app}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-24">
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-2xl font-headline font-bold text-primary uppercase tracking-tighter">
              Related Products
            </h2>
            <div className="h-[2px] flex-grow bg-outline-variant/30" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedProducts.map((relProduct) => (
              <Link
                key={relProduct.id}
                href={`/products/${relProduct.slug}`}
                className="group bg-surface-container-low p-4 sm:p-6 flex flex-col"
              >
                <div className="aspect-square bg-white mb-4 relative overflow-hidden">
                  <Image
                    src={relProduct.image}
                    alt={relProduct.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-contain"
                  />
                </div>
                <h3 className="text-lg font-bold text-primary group-hover:text-secondary transition-colors">
                  {relProduct.name}
                </h3>
                <p className="text-sm text-on-surface-variant mt-2 line-clamp-2">
                  {relProduct.shortDescription}
                </p>
                <div className="mt-4 flex items-center gap-2 text-secondary">
                  View Details <ArrowRight className="h-4 w-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

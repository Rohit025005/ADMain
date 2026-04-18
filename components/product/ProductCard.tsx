import Link from "next/link";
import Image from "next/image";
import { ArrowRight, FileText } from "lucide-react";
import type { Product } from "@/types/product";
import { cn } from "@/lib/products";

interface ProductCardProps {
  product: Product;
  className?: string;
}

export default function ProductCard({ product, className }: ProductCardProps) {
  return (
    <div
      className={cn(
        "group bg-surface-container-lowest flex flex-col hover:bg-surface-container transition-colors duration-300",
        className
      )}
    >
      <div className="aspect-square bg-surface-container-low mb-6 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center p-8">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-contain transition-all duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
        {product.inStock && (
          <div className="absolute top-4 right-4 bg-secondary text-white text-[9px] font-bold uppercase tracking-widest px-2 py-1">
            In Stock
          </div>
        )}
      </div>

      <div className="flex-1 px-6 pb-6 flex flex-col">
        <p className="text-[10px] font-medium text-secondary uppercase tracking-widest mb-2">
          {product.category}
        </p>
        <h3 className="text-lg font-bold text-primary mb-3 uppercase tracking-tight group-hover:text-primary-container transition-colors">
          {product.name}
        </h3>
        <p className="text-sm text-on-surface-variant mb-6 line-clamp-3 flex-1">
          {product.shortDescription}
        </p>

        <div className="flex flex-col gap-2">
          <Link
            href={`/products/${product.slug}`}
            className="w-full bg-primary text-on-primary py-3 text-xs font-bold uppercase tracking-widest text-center hover:bg-primary-container transition-all"
          >
            View Details
          </Link>
          <Link
            href={`/quote/standard?product=${product.slug}`}
            className="w-full border border-outline-variant text-primary py-3 text-xs font-bold uppercase tracking-widest text-center hover:bg-surface transition-all"
          >
            Request Quote
          </Link>
        </div>
      </div>
    </div>
  );
}

interface FeaturedProductCardProps {
  product: Product;
  className?: string;
}

export function FeaturedProductCard({
  product,
  className,
}: FeaturedProductCardProps) {
  return (
    <div
      className={cn(
        "bg-surface-container-low flex flex-col group",
        className
      )}
    >
      <div className="aspect-square bg-white flex items-center justify-center p-12 overflow-hidden relative">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-contain transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="p-8">
        <p className="technical-label text-outline mb-2">{product.category}</p>
        <h4 className="text-xl font-bold text-primary mb-4">{product.name}</h4>
        <div className="flex justify-between items-center pt-6 border-t border-outline-variant/30">
          <span className="text-xs font-bold text-secondary uppercase">
            {product.datasheet && (
              <span className="inline-flex items-center gap-1">
                <FileText className="h-3 w-3" /> Datasheet Available
              </span>
            )}
          </span>
          <Link
            href={`/products/${product.slug}`}
            className="text-primary hover:text-secondary transition-colors"
          >
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

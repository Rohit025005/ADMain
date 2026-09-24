"use client";

import { useState, useMemo } from "react";
import type { Product } from "@/types/product";
import ProductCard from "./ProductCard";
import { Search, Filter, X } from "lucide-react";

interface ProductGridProps {
  products: Product[];
  categories: { slug: string; name: string }[];
}

export default function ProductGrid({ products, categories }: ProductGridProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = useMemo(() => {
    let filtered = products;

    if (selectedCategory) {
      filtered = filtered.filter(
        (p) => p.categorySlug === selectedCategory
      );
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.shortDescription.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query) ||
          p.specs.some(
            (s) =>
              s.label.toLowerCase().includes(query) ||
              s.value.toLowerCase().includes(query)
          )
      );
    }

    return filtered;
  }, [products, selectedCategory, searchQuery]);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory(null);
  };

  const hasActiveFilters = searchQuery || selectedCategory;

  return (
    <div>
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="flex-1 min-w-0 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-outline" />
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-surface-container-lowest border border-outline-variant/30 focus:border-secondary focus:ring-0 transition-colors text-sm"
          />
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="lg:hidden flex items-center justify-center gap-2 px-4 py-3 bg-surface-container-lowest border border-outline-variant/30"
        >
          <Filter className="h-4 w-4" />
          Filters
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <aside
          className={`w-full lg:w-64 flex-shrink-0 ${
            showFilters ? "block" : "hidden lg:block"
          }`}
        >
          <div className="sticky top-24 space-y-8">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-outline mb-4">
                Categories
              </h3>
              <ul className="space-y-3">
                <li>
                  <button
                    onClick={() => setSelectedCategory(null)}
                    className={`w-full text-left text-sm py-2 border-b-2 transition-colors ${
                      !selectedCategory
                        ? "border-secondary text-primary font-semibold"
                        : "border-transparent text-on-surface-variant hover:text-primary"
                    }`}
                  >
                    All Products
                  </button>
                </li>
                {categories.map((cat) => (
                  <li key={cat.slug}>
                    <button
                      onClick={() => setSelectedCategory(cat.slug)}
                      className={`w-full text-left text-sm py-2 border-b-2 transition-colors ${
                        selectedCategory === cat.slug
                          ? "border-secondary text-primary font-semibold"
                          : "border-transparent text-on-surface-variant hover:text-primary"
                      }`}
                    >
                      {cat.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-2 text-sm text-secondary hover:text-secondary/80 transition-colors"
              >
                <X className="h-4 w-4" />
                Clear Filters
              </button>
            )}
          </div>
        </aside>

        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-end mb-6">
            <div>
              <p className="text-sm text-on-surface-variant">
                Showing {filteredProducts.length} of {products.length} products
              </p>
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-lg text-on-surface-variant mb-4">
                No products found matching your criteria.
              </p>
              <button
                onClick={clearFilters}
                className="text-secondary hover:text-secondary/80 transition-colors"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

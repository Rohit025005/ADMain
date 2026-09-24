import type { Product, ProductsData } from "@/types/product";
import productsData from "@/data/products.json";

export function generateWhatsAppUrl(
  number: string,
  message: string
): string {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${number}?text=${encodedMessage}`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function formatPhoneNumber(phone: string): string {
  return phone.replace(/(\d{2})(\d{4})(\d{4})/, "+$1 $2 $3");
}

export function getProductsData(): ProductsData {
  return productsData as ProductsData;
}

export function getAllProducts(): Product[] {
  const data = getProductsData();
  return data.categories.flatMap((cat) => cat.products);
}

export function getProductBySlug(slug: string): Product | undefined {
  const allProducts = getAllProducts();
  return allProducts.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  const data = getProductsData();
  const category = data.categories.find((c) => c.slug === categorySlug);
  return category?.products || [];
}

export function getFeaturedProducts(): Product[] {
  const allProducts = getAllProducts();
  return allProducts.filter((p) => p.featured);
}

export function getRelatedProducts(
  currentProduct: Product,
  limit = 3
): Product[] {
  const categoryProducts = getProductsByCategory(currentProduct.categorySlug);
  return categoryProducts
    .filter((p) => p.id !== currentProduct.id)
    .slice(0, limit);
}

export function searchProducts(
  query: string,
  products?: Product[]
): Product[] {
  const allProducts = products || getAllProducts();
  const lowerQuery = query.toLowerCase();
  
  return allProducts.filter(
    (p) =>
      p.name.toLowerCase().includes(lowerQuery) ||
      p.shortDescription.toLowerCase().includes(lowerQuery) ||
      p.category.toLowerCase().includes(lowerQuery) ||
      p.specs.some((s) =>
        s.label.toLowerCase().includes(lowerQuery) ||
        s.value.toLowerCase().includes(lowerQuery)
      )
  );
}

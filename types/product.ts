export interface ProductSpec {
  label: string;
  value: string;
}

export interface PipeRange {
  size: string;
  minFlow: number;
  maxFlow: number;
  unit?: string;
}

export interface CustomizableField {
  key: string;
  label: string;
  type: "select" | "text" | "number" | "checkbox";
  options?: string[];
  required?: boolean;
  unit?: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  categorySlug: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  gallery?: string[];
  datasheet?: string;
  specs: ProductSpec[];
  pipeRange?: PipeRange[];
  customizableFields?: CustomizableField[];
  applications?: string[];
  installations?: string[];
  quoteType: "standard" | "custom" | "both";
  featured?: boolean;
  inStock?: boolean;
  leadTime?: string;
  warranty?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  products: Product[];
}

export interface ProductsData {
  categories: Category[];
}

export interface QuoteFormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  product?: string;
  quantity: number;
  requirements?: string;
  deliveryAddress?: string;
}

export interface CustomQuoteFormData extends QuoteFormData {
  customFields: Record<string, string | boolean | number>;
  file?: File;
}

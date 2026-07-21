export interface ProductVariant {
  id: string;
  name: string;
  price: number;
  compareAtPrice: number;
  stock: number;
  options: { [key: string]: string };
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  verified: boolean;
  title: string;
  content: string;
}

export interface Product {
  id: string;
  title: string;
  handle: string;
  price: number;
  compareAtPrice: number;
  rating: number;
  reviewsCount: number;
  images: string[];
  description: string;
  shortDescription: string;
  features: string[];
  specifications: { [key: string]: string };
  warranty: string;
  stockStatus: 'in_stock' | 'low_stock' | 'out_of_stock';
  stockCount: number;
  badge?: string;
  bestseller?: boolean;
  overlayTitle?: string;
  overlaySubtitle?: string;
  overlayBadge?: string;
  secondaryBadge?: string;
  tag?: string;
  colors?: string[];
  colorCodes?: string[];
  soldCountText?: string;
  variants: ProductVariant[];
  reviews: Review[];
}

export interface CartItem {
  product: Product;
  variant: ProductVariant;
  quantity: number;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'general' | 'shipping' | 'technical' | 'orders';
}

import type { Product } from "@/types";

type RawProduct = {
  id: string;
  name: string;
  description: string;
  price: number;
  images: string;
  stock: number;
  isActive: boolean;
  featured: boolean;
  tags: string;
  categoryId: string | null;
  category: { id: string; name: string; slug: string; icon: string | null } | null;
  createdAt: Date;
  updatedAt: Date;
};

function safeParseJson<T>(raw: string, fallback: T): T {
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function serializeProduct(p: RawProduct): Product {
  return {
    id: p.id,
    name: p.name,
    description: p.description,
    price: p.price,
    images: safeParseJson<string[]>(p.images, []),
    stock: p.stock,
    isActive: p.isActive,
    featured: p.featured,
    tags: safeParseJson<string[]>(p.tags, []),
    categoryId: p.categoryId,
    category: p.category
      ? {
          id: p.category.id,
          name: p.category.name,
          slug: p.category.slug,
          icon: p.category.icon,
        }
      : null,
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
  };
}

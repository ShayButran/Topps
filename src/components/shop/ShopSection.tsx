"use client";

import { useState, useEffect, useRef } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { ProductGrid } from "./ProductGrid";
import { CategoryFilter } from "./CategoryFilter";
import type { Category, Product } from "@/types";

interface ShopSectionProps {
  categories: Category[];
  initialProducts: Product[];
}

export function ShopSection({ categories, initialProducts }: ShopSectionProps) {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Capture the initial category once — never put searchParams-derived values
  // in the useEffect deps or it double-fetches when router.push updates the URL.
  const initialCategory = useRef(searchParams.get("category") ?? "all");

  const [selected, setSelected] = useState(initialCategory.current);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Skip the fetch triggered on first render when we already have SSR data for "all"
    if (selected === initialCategory.current) return;

    const controller = new AbortController();

    const fetchProducts = async () => {
      setIsLoading(true);
      try {
        const params = new URLSearchParams({ limit: "40" });
        if (selected !== "all") params.set("category", selected);
        const res = await fetch(`/api/products?${params}`, { signal: controller.signal });
        const data = await res.json();
        setProducts(data.products ?? []);
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          // keep previous products on error
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
    return () => controller.abort();
  }, [selected]); // only selected — not initialCategory (ref, stable) or searchParams

  const handleCategoryChange = (slug: string) => {
    setSelected(slug);
    router.push(slug === "all" ? "/" : `/?category=${slug}`, { scroll: false });
  };

  return (
    <section id="products-grid" className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="mb-8 space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl">
              {selected === "all"
                ? "All Cards"
                : categories.find((c) => c.slug === selected)?.name ?? "Cards"}
            </h2>
            <p className="text-muted-foreground text-sm mt-1">
              {products.length} card{products.length !== 1 ? "s" : ""} available
            </p>
          </div>
        </div>

        <CategoryFilter
          categories={categories}
          selected={selected}
          onChange={handleCategoryChange}
        />
      </div>

      <ProductGrid products={products} isLoading={isLoading} />
    </section>
  );
}

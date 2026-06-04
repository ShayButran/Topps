import { Suspense } from "react";
import { prisma } from "@/lib/prisma";
import { serializeProduct } from "@/lib/serialize";
import { HeroSection } from "@/components/shop/HeroSection";
import { ShopSection } from "@/components/shop/ShopSection";
import type { Category } from "@/types";

async function getInitialData() {
  const [categoriesRaw, productsRaw] = await Promise.all([
    prisma.category.findMany({ orderBy: { name: "asc" } }),
    prisma.product.findMany({
      where: { isActive: true },
      include: { category: true },
      orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
      take: 40,
    }),
  ]);

  const categories: Category[] = categoriesRaw.map((c) => ({
    id: c.id,
    name: c.name,
    slug: c.slug,
    icon: c.icon,
  }));

  return { categories, products: productsRaw.map(serializeProduct) };
}

export default async function HomePage() {
  const { categories, products } = await getInitialData();

  return (
    <>
      <HeroSection />
      <Suspense fallback={<div className="h-96" />}>
        <ShopSection categories={categories} initialProducts={products} />
      </Suspense>
    </>
  );
}

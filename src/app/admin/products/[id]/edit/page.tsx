import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { serializeProduct } from "@/lib/serialize";
import { ProductForm } from "@/components/admin/ProductForm";
import type { Category } from "@/types";

async function getData(id: string) {
  const [productRaw, catsRaw] = await Promise.all([
    prisma.product.findUnique({ where: { id }, include: { category: true } }),
    prisma.category.findMany({ orderBy: { name: "asc" } }),
  ]);

  if (!productRaw) return null;

  const categories: Category[] = catsRaw.map((c) => ({
    id: c.id,
    name: c.name,
    slug: c.slug,
    icon: c.icon,
  }));

  return { product: serializeProduct(productRaw), categories };
}

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const data = await getData(id);
  if (!data) notFound();

  return (
    <div className="p-6 sm:p-8 max-w-3xl">
      <div className="mb-8">
        <h1 className="font-heading font-bold text-2xl sm:text-3xl">Edit Product</h1>
        <p className="text-muted-foreground text-sm mt-1 truncate">{data.product.name}</p>
      </div>
      <ProductForm mode="edit" product={data.product} categories={data.categories} />
    </div>
  );
}

import { prisma } from "@/lib/prisma";
import { ProductForm } from "@/components/admin/ProductForm";
import type { Category } from "@/types";

async function getCategories(): Promise<Category[]> {
  const cats = await prisma.category.findMany({ orderBy: { name: "asc" } });
  return cats.map((c) => ({ id: c.id, name: c.name, slug: c.slug, icon: c.icon }));
}

export default async function NewProductPage() {
  const categories = await getCategories();

  return (
    <div className="p-6 sm:p-8 max-w-3xl">
      <div className="mb-8">
        <h1 className="font-heading font-bold text-2xl sm:text-3xl">Add New Product</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Fill in the details to add a card to your shop
        </p>
      </div>
      <ProductForm mode="create" categories={categories} />
    </div>
  );
}

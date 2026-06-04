import { prisma } from "@/lib/prisma";
import { serializeProduct } from "@/lib/serialize";
import { ProductTable } from "@/components/admin/ProductTable";

async function getAllProducts() {
  const products = await prisma.product.findMany({
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });
  return products.map(serializeProduct);
}

export default async function AdminProductsPage() {
  const products = await getAllProducts();

  const active = products.filter((p) => p.isActive).length;
  const outOfStock = products.filter((p) => p.stock === 0).length;

  return (
    <div className="p-6 sm:p-8">
      <div className="mb-8">
        <h1 className="font-heading font-bold text-2xl sm:text-3xl">Products</h1>
        <p className="text-muted-foreground text-sm mt-1">Manage your card catalog</p>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: "Total", value: products.length, color: "text-foreground" },
          { label: "Active", value: active, color: "text-emerald-500" },
          { label: "Out of Stock", value: outOfStock, color: "text-[#f59e0b]" },
        ].map((stat) => (
          <div key={stat.label} className="bg-white border border-border rounded-xl p-4 text-center shadow-sm">
            <p className={`font-heading font-bold text-2xl ${stat.color}`}>{stat.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      <ProductTable products={products} />
    </div>
  );
}

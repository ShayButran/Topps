import Link from "next/link";
import { Package, Plus, ShoppingBag } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";

export default async function AdminDashboardPage() {
  const [totalProducts, activeProducts, outOfStock] = await Promise.all([
    prisma.product.count(),
    prisma.product.count({ where: { isActive: true } }),
    prisma.product.count({ where: { stock: 0 } }),
  ]);

  return (
    <div className="p-6 sm:p-8">
      <div className="mb-8">
        <h1 className="font-heading font-bold text-2xl sm:text-3xl">Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-1">Welcome to your TOPPS store</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
        {[
          { label: "Total Products", value: totalProducts, icon: Package, color: "text-primary", bg: "bg-primary/10" },
          { label: "Active in Shop", value: activeProducts, icon: ShoppingBag, color: "text-emerald-600", bg: "bg-emerald-50" },
          { label: "Out of Stock", value: outOfStock, icon: Package, color: "text-amber-600", bg: "bg-amber-50" },
        ].map((stat) => (
          <div key={stat.label} className="bg-white border border-border rounded-xl p-5 flex items-center gap-4 shadow-sm">
            <div className={`w-10 h-10 rounded-lg ${stat.bg} flex items-center justify-center`}>
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
            <div>
              <p className={`font-heading font-bold text-2xl ${stat.color}`}>{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white border border-border rounded-xl p-6 shadow-sm">
        <h2 className="font-heading font-semibold text-base mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          <Link href="/admin/products/new">
            <Button className="btn-neon font-heading font-semibold">
              <Plus className="w-4 h-4 mr-2" />
              Add New Card
            </Button>
          </Link>
          <Link href="/admin/products">
            <Button variant="outline" className="border-border text-muted-foreground hover:text-foreground hover:bg-muted">
              <Package className="w-4 h-4 mr-2" />
              Manage Products
            </Button>
          </Link>
          <Link href="/" target="_blank">
            <Button variant="outline" className="border-border text-muted-foreground hover:text-foreground hover:bg-muted">
              <ShoppingBag className="w-4 h-4 mr-2" />
              View Shop
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

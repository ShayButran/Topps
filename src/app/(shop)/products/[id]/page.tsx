import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Package, Tag, Shield } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { serializeProduct } from "@/lib/serialize";
import { Badge } from "@/components/ui/badge";
import { AddToCartButton } from "@/components/shop/AddToCartButton";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types";

async function getProduct(id: string): Promise<Product | null> {
  const p = await prisma.product.findFirst({
    where: { id, isActive: true },
    include: { category: true },
  });
  return p ? serializeProduct(p) : null;
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) notFound();

  const isOutOfStock = product.stock === 0;
  const isLowStock = product.stock > 0 && product.stock <= 3;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8 group"
      >
        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
        Back to Shop
      </Link>

      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
        {/* Images */}
        <div className="space-y-3">
          <div className="relative aspect-[3/4] rounded-2xl overflow-hidden glass">
            <Image
              src={product.images[0] ?? "/placeholder-card.svg"}
              alt={product.name}
              fill
              className="object-contain p-4"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
            {product.featured && (
              <div className="absolute top-4 right-4">
                <Badge className="bg-[#f59e0b]/20 text-[#f59e0b] border-[#f59e0b]/30">
                  ⭐ Featured
                </Badge>
              </div>
            )}
          </div>

          {product.images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-1">
              {product.images.map((img, i) => (
                <div
                  key={i}
                  className="relative w-16 h-20 flex-shrink-0 rounded-lg overflow-hidden glass cursor-pointer hover:border-primary/50 transition-colors"
                >
                  <Image
                    src={img}
                    alt={`${product.name} view ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="space-y-6">
          {product.category && (
            <Link href={`/?category=${product.category.slug}`}>
              <Badge
                variant="secondary"
                className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 transition-colors cursor-pointer"
              >
                {product.category.icon} {product.category.name}
              </Badge>
            </Link>
          )}

          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl leading-tight">
            {product.name}
          </h1>

          <div className="flex items-baseline gap-3">
            <span className="font-heading font-bold text-4xl text-primary">
              {formatPrice(product.price)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Package className="w-4 h-4 text-muted-foreground" />
            <span
              className={
                isOutOfStock
                  ? "text-muted-foreground text-sm"
                  : isLowStock
                  ? "text-[#f59e0b] text-sm font-medium"
                  : "text-emerald-500 text-sm font-medium"
              }
            >
              {isOutOfStock
                ? "Out of Stock"
                : isLowStock
                ? `Only ${product.stock} remaining`
                : `${product.stock} in stock`}
            </span>
          </div>

          <AddToCartButton product={product} />

          <div className="border-t border-border" />

          <div>
            <h2 className="font-heading font-semibold text-base mb-2 flex items-center gap-2">
              <Shield className="w-4 h-4 text-primary" />
              About This Card
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {product.description}
            </p>
          </div>

          {product.tags.length > 0 && (
            <div>
              <h3 className="text-xs font-medium text-muted-foreground/70 uppercase tracking-wider mb-2 flex items-center gap-1">
                <Tag className="w-3 h-3" /> Tags
              </h3>
              <div className="flex flex-wrap gap-2">
                {product.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="outline"
                    className="border-border text-muted-foreground text-xs"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-3 gap-3 pt-2">
            {[
              { icon: "🔒", label: "Secure Checkout" },
              { icon: "✅", label: "Authenticated" },
              { icon: "📦", label: "Fast Shipping" },
            ].map((badge) => (
              <div key={badge.label} className="glass rounded-xl p-3 text-center">
                <div className="text-xl mb-1">{badge.icon}</div>
                <p className="text-[10px] text-muted-foreground">{badge.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

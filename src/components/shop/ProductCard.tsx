"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, CheckCircle, Package } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCart } from "@/stores/cart";
import { formatPrice, cn } from "@/lib/utils";
import { toast } from "sonner";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const [imgError, setImgError] = useState(false);
  const [adding, setAdding] = useState(false);

  const isOutOfStock = product.stock === 0;
  const isLowStock = product.stock > 0 && product.stock <= 3;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isOutOfStock || adding) return;
    setAdding(true);
    addItem(product);
    toast.success("Added to cart!", { description: product.name, duration: 2000 });
    setTimeout(() => setAdding(false), 600);
  };

  return (
    <Link href={`/products/${product.id}`} className="group block">
      <article
        className={cn(
          "bg-white rounded-2xl overflow-hidden transition-all duration-200 border border-border",
          "hover:-translate-y-1",
          isOutOfStock ? "opacity-75" : "hover:shadow-[var(--shadow-card-hover)]",
          !isOutOfStock && "shadow-[var(--shadow-card)]"
        )}
      >
        {/* Image */}
        <div className="relative aspect-[3/4] overflow-hidden bg-muted/40">
          <Image
            src={imgError ? "/placeholder-card.svg" : (product.images[0] ?? "/placeholder-card.svg")}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
            onError={() => setImgError(true)}
          />

          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {product.category && (
              <Badge className="bg-white/90 text-foreground border-border text-[10px] px-1.5 py-0.5 shadow-sm">
                {product.category.icon} {product.category.name}
              </Badge>
            )}
          </div>

          {product.featured && (
            <div className="absolute top-2 right-2">
              <Badge className="bg-amber-50 text-amber-700 border-amber-200 text-[10px] px-1.5 py-0.5">
                ⭐ Featured
              </Badge>
            </div>
          )}

          {isOutOfStock && (
            <div className="absolute inset-0 bg-white/70 backdrop-blur-[2px] flex items-center justify-center">
              <span className="font-heading font-bold text-muted-foreground text-sm">Out of Stock</span>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-3 space-y-2">
          <h3 className="font-heading font-semibold text-sm leading-tight line-clamp-2 min-h-[2.5rem] text-foreground">
            {product.name}
          </h3>

          <div className="flex items-center justify-between">
            <span className="font-heading font-bold text-primary text-base">
              {formatPrice(product.price)}
            </span>
            <div className="flex items-center gap-1">
              <Package className="w-3 h-3 text-muted-foreground" />
              <span className={cn(
                "text-[10px] font-medium",
                isOutOfStock ? "text-muted-foreground" : isLowStock ? "text-amber-600" : "text-emerald-600"
              )}>
                {isOutOfStock ? "Out" : isLowStock ? `${product.stock} left` : "In stock"}
              </span>
            </div>
          </div>

          <Button
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className={cn(
              "w-full h-8 text-xs font-heading font-semibold",
              isOutOfStock ? "bg-muted text-muted-foreground cursor-not-allowed" : "btn-neon"
            )}
            aria-label={`Add ${product.name} to cart`}
          >
            {adding ? (
              <span className="flex items-center gap-1">
                <CheckCircle className="w-3 h-3" /> Added!
              </span>
            ) : (
              <span className="flex items-center gap-1">
                <ShoppingCart className="w-3 h-3" />
                {isOutOfStock ? "Out of Stock" : "Add to Cart"}
              </span>
            )}
          </Button>
        </div>
      </article>
    </Link>
  );
}

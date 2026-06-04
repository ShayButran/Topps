"use client";

import { useState } from "react";
import { ShoppingCart, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/stores/cart";
import { toast } from "sonner";
import type { Product } from "@/types";

interface AddToCartButtonProps {
  product: Product;
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const { addItem, openCart } = useCart();
  const [added, setAdded] = useState(false);
  const isOutOfStock = product.stock === 0;

  const handleAdd = () => {
    if (isOutOfStock || added) return;
    addItem(product);
    setAdded(true);
    toast.success("Added to cart!", {
      description: product.name,
      action: {
        label: "View Cart",
        onClick: openCart,
      },
    });
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <Button
      onClick={handleAdd}
      disabled={isOutOfStock}
      className={`w-full h-12 text-base font-heading font-semibold rounded-xl transition-all duration-200 ${
        isOutOfStock
          ? "bg-muted/20 text-muted-foreground cursor-not-allowed"
          : added
          ? "bg-emerald-600 hover:bg-emerald-600"
          : "btn-neon"
      }`}
      aria-label={isOutOfStock ? "Out of stock" : `Add ${product.name} to cart`}
    >
      {added ? (
        <span className="flex items-center gap-2">
          <Check className="w-5 h-5" />
          Added to Cart!
        </span>
      ) : (
        <span className="flex items-center gap-2">
          <ShoppingCart className="w-5 h-5" />
          {isOutOfStock ? "Out of Stock" : "Add to Cart"}
        </span>
      )}
    </Button>
  );
}

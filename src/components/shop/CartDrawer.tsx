"use client";

import { ShoppingCart, X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import Image from "next/image";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/stores/cart";
import { formatPrice } from "@/lib/utils";
import { toast } from "sonner";

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQty, total, clearCart } = useCart();

  const handleCheckout = () => {
    toast.info("Checkout coming soon!", {
      description: "Payment integration will be available shortly.",
    });
  };

  return (
    <Sheet open={isOpen} onOpenChange={closeCart}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-md flex flex-col p-0 bg-white border-l border-border"
      >
        {/* Header */}
        <SheetHeader className="px-6 py-4 border-b border-border">
          <div className="flex items-center justify-between">
            <SheetTitle className="font-heading text-xl flex items-center gap-2 text-foreground">
              <ShoppingCart className="w-5 h-5 text-primary" />
              Your Cart
              {items.length > 0 && (
                <Badge className="bg-primary/10 text-primary border-primary/20 text-xs">
                  {items.length}
                </Badge>
              )}
            </SheetTitle>
            <button
              onClick={closeCart}
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </SheetHeader>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center py-16">
              <ShoppingBag className="w-14 h-14 text-muted-foreground/30" />
              <div>
                <p className="font-heading text-lg font-semibold text-foreground/70">Your cart is empty</p>
                <p className="text-sm text-muted-foreground mt-1">Add some cards to get started</p>
              </div>
              <Button onClick={closeCart} variant="outline" className="border-primary/30 text-primary hover:bg-primary/5">
                Browse Cards
              </Button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.product.id} className="bg-muted/40 border border-border rounded-xl p-3 flex gap-3">
                <div className="relative w-14 h-18 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                  <Image
                    src={item.product.images[0] ?? "/placeholder-card.svg"}
                    alt={item.product.name}
                    fill
                    className="object-cover"
                    sizes="56px"
                    onError={(e) => { (e.target as HTMLImageElement).src = "/placeholder-card.svg"; }}
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="font-heading text-sm font-semibold leading-tight truncate text-foreground">
                    {item.product.name}
                  </p>
                  <p className="text-primary font-bold text-sm mt-0.5">
                    {formatPrice(item.product.price)}
                  </p>

                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => updateQty(item.product.id, item.quantity - 1)}
                      className="w-6 h-6 rounded-md bg-white border border-border flex items-center justify-center hover:bg-muted transition-colors shadow-sm"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-sm font-semibold w-6 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQty(item.product.id, item.quantity + 1)}
                      disabled={item.quantity >= item.product.stock}
                      className="w-6 h-6 rounded-md bg-white border border-border flex items-center justify-center hover:bg-muted transition-colors shadow-sm disabled:opacity-40"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => removeItem(item.product.id)}
                      className="ml-auto text-muted-foreground hover:text-destructive transition-colors"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-6 py-4 border-t border-border space-y-3 bg-white">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground text-sm">Subtotal</span>
              <span className="font-heading font-bold text-lg text-primary">
                {formatPrice(total())}
              </span>
            </div>
            <Button onClick={handleCheckout} className="w-full btn-neon font-heading font-semibold h-11">
              Checkout
            </Button>
            <button
              onClick={clearCart}
              className="w-full text-xs text-muted-foreground hover:text-destructive transition-colors text-center"
            >
              Clear cart
            </button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

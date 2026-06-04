"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Pencil, Trash2, Plus, Search, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types";

interface ProductTableProps {
  products: Product[];
}

export function ProductTable({ products: initialProducts }: ProductTableProps) {
  const router = useRouter();
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);
  const [deleting, setDeleting] = useState(false);

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = async () => {
    if (!deleteTarget || deleting) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/products/${deleteTarget.id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete");
      setProducts((prev) => prev.filter((p) => p.id !== deleteTarget.id));
      toast.success(`"${deleteTarget.name}" removed from shop`);
      setDeleteTarget(null);
      router.refresh();
    } catch {
      toast.error("Failed to delete product");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <>
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search productsâ€¦"
            className="pl-9 bg-white border-border"
            aria-label="Search products"
          />
        </div>
        <Link href="/admin/products/new">
          <Button className="btn-neon font-heading font-semibold whitespace-nowrap">
            <Plus className="w-4 h-4 mr-2" />
            Add Product
          </Button>
        </Link>
      </div>

      {/* Table */}
      <div className="bg-white border border-border rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-white/08 hover:bg-transparent">
                <TableHead className="text-muted-foreground">Product</TableHead>
                <TableHead className="text-muted-foreground">Category</TableHead>
                <TableHead className="text-muted-foreground">Price</TableHead>
                <TableHead className="text-muted-foreground">Stock</TableHead>
                <TableHead className="text-muted-foreground">Status</TableHead>
                <TableHead className="text-muted-foreground text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center text-muted-foreground py-12">
                    {search ? "No products match your search" : "No products yet"}
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((product) => (
                  <TableRow key={product.id} className="border-white/08 hover:bg-white/02">
                    {/* Product */}
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="relative w-10 h-14 rounded-lg overflow-hidden bg-muted/20 flex-shrink-0">
                          <Image
                            src={product.images[0] ?? "/placeholder-card.svg"}
                            alt={product.name}
                            fill
                            className="object-cover"
                            sizes="40px"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = "/placeholder-card.svg";
                            }}
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="font-medium text-sm truncate max-w-[180px]">
                            {product.name}
                          </p>
                          {product.featured && (
                            <span className="text-[10px] text-[#f59e0b]">â­ Featured</span>
                          )}
                        </div>
                      </div>
                    </TableCell>

                    {/* Category */}
                    <TableCell>
                      {product.category ? (
                        <span className="text-sm text-muted-foreground">
                          {product.category.icon} {product.category.name}
                        </span>
                      ) : (
                        <span className="text-sm text-muted-foreground/40">â€”</span>
                      )}
                    </TableCell>

                    {/* Price */}
                    <TableCell>
                      <span className="font-heading font-semibold text-primary text-sm">
                        {formatPrice(product.price)}
                      </span>
                    </TableCell>

                    {/* Stock */}
                    <TableCell>
                      <span
                        className={`text-sm font-medium ${
                          product.stock === 0
                            ? "text-muted-foreground/50"
                            : product.stock <= 3
                            ? "text-[#f59e0b]"
                            : "text-emerald-400"
                        }`}
                      >
                        {product.stock}
                      </span>
                    </TableCell>

                    {/* Status */}
                    <TableCell>
                      {product.isActive ? (
                        <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/20 text-[10px]">
                          <Eye className="w-2.5 h-2.5 mr-1" />
                          Active
                        </Badge>
                      ) : (
                        <Badge
                          variant="secondary"
                          className="bg-muted/30 text-muted-foreground text-[10px]"
                        >
                          <EyeOff className="w-2.5 h-2.5 mr-1" />
                          Hidden
                        </Badge>
                      )}
                    </TableCell>

                    {/* Actions */}
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Link href={`/admin/products/${product.id}/edit`}>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="h-8 w-8 p-0 hover:bg-primary/10 hover:text-primary"
                            aria-label={`Edit ${product.name}`}
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </Button>
                        </Link>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-8 w-8 p-0 hover:bg-destructive/10 hover:text-destructive"
                          onClick={() => setDeleteTarget(product)}
                          aria-label={`Delete ${product.name}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Delete confirmation dialog */}
      <Dialog open={!!deleteTarget} onOpenChange={(open) => !open && setDeleteTarget(null)}>
        <DialogContent className="bg-white border-border max-w-sm shadow-xl">
          <DialogHeader>
            <DialogTitle className="font-heading">Remove Product?</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              &ldquo;{deleteTarget?.name}&rdquo; will be hidden from the shop. This can be undone
              by editing the product and setting it to active again.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setDeleteTarget(null)}
              className="border-border text-muted-foreground"
            >
              Cancel
            </Button>
            <Button
              onClick={handleDelete}
              disabled={deleting}
              className="bg-destructive hover:bg-destructive/80 text-white"
            >
              {deleting ? "Removingâ€¦" : "Remove from Shop"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

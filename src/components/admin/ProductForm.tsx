"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Save, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import type { Product, Category } from "@/types";

interface ProductFormProps {
  mode: "create" | "edit";
  product?: Product;
  categories: Category[];
}

export function ProductForm({ mode, product, categories }: ProductFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const [name, setName] = useState(product?.name ?? "");
  const [description, setDescription] = useState(product?.description ?? "");
  const [price, setPrice] = useState(product?.price?.toString() ?? "");
  const [stock, setStock] = useState(product?.stock?.toString() ?? "0");
  const [categoryId, setCategoryId] = useState(product?.categoryId ?? "none");
  const [imagesRaw, setImagesRaw] = useState(product?.images.join("\n") ?? "");
  const [tagsRaw, setTagsRaw] = useState(product?.tags.join(", ") ?? "");
  const [featured, setFeatured] = useState(product?.featured ?? false);
  const [isActive, setIsActive] = useState(product?.isActive ?? true);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (loading) return;

    const images = imagesRaw
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    const tags = tagsRaw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    if (!name.trim()) return toast.error("Name is required");
    if (!description.trim()) return toast.error("Description is required");
    if (!price || isNaN(Number(price)) || Number(price) <= 0)
      return toast.error("Please enter a valid price");
    if (images.length === 0) return toast.error("At least one image URL is required");

    setLoading(true);
    try {
      const url =
        mode === "create" ? "/api/products" : `/api/products/${product!.id}`;
      const method = mode === "create" ? "POST" : "PUT";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          description: description.trim(),
          price: Number(price),
          stock: parseInt(stock),
          categoryId: categoryId === "none" ? null : categoryId,
          images,
          tags,
          featured,
          isActive,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error ?? "Failed to save product");
      }

      toast.success(mode === "create" ? "Product created!" : "Product updated!");
      router.push("/admin/products");
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
      {/* Name */}
      <div className="space-y-1.5">
        <Label htmlFor="name">
          Name <span className="text-destructive">*</span>
        </Label>
        <Input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Charizard Base Set Holo"
          className="bg-white border-border"
          required
        />
      </div>

      {/* Description */}
      <div className="space-y-1.5">
        <Label htmlFor="description">
          Description <span className="text-destructive">*</span>
        </Label>
        <Textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe the card, condition, grading, etc."
          className="bg-white border-border min-h-[100px] resize-y"
          required
        />
      </div>

      {/* Price + Stock */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="price">
            Price (₪) <span className="text-destructive">*</span>
          </Label>
          <Input
            id="price"
            type="number"
            min="0.01"
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="e.g. 850"
            className="bg-white border-border"
            required
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="stock">Stock Quantity</Label>
          <Input
            id="stock"
            type="number"
            min="0"
            step="1"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            className="bg-white border-border"
          />
        </div>
      </div>

      {/* Category */}
      <div className="space-y-1.5">
        <Label htmlFor="category">Category</Label>
        <Select value={categoryId} onValueChange={(v) => setCategoryId(v ?? "none")}>
          <SelectTrigger className="bg-white border-border">
            <SelectValue placeholder="Select a category" />
          </SelectTrigger>
          <SelectContent className="bg-white border-border shadow-md">
            <SelectItem value="none">No category</SelectItem>
            {categories.map((cat) => (
              <SelectItem key={cat.id} value={cat.id}>
                {cat.icon} {cat.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Images */}
      <div className="space-y-1.5">
        <Label htmlFor="images">
          Image URLs <span className="text-destructive">*</span>
          <span className="text-muted-foreground font-normal ml-1 text-xs">(one per line)</span>
        </Label>
        <Textarea
          id="images"
          value={imagesRaw}
          onChange={(e) => setImagesRaw(e.target.value)}
          placeholder={"https://example.com/card-front.jpg\nhttps://example.com/card-back.jpg"}
          className="bg-white border-border min-h-[80px] resize-y font-mono text-xs"
        />
      </div>

      {/* Tags */}
      <div className="space-y-1.5">
        <Label htmlFor="tags">
          Tags
          <span className="text-muted-foreground font-normal ml-1 text-xs">(comma-separated)</span>
        </Label>
        <Input
          id="tags"
          value={tagsRaw}
          onChange={(e) => setTagsRaw(e.target.value)}
          placeholder="e.g. holo, rare, graded, vintage"
          className="bg-white border-border"
        />
      </div>

      {/* Toggles */}
      <div className="flex gap-6">
        <label className="flex items-center gap-2 cursor-pointer group">
          <div
            className={`w-10 h-6 rounded-full transition-colors ${
              featured ? "bg-primary" : "bg-muted"
            } relative`}
            onClick={() => setFeatured(!featured)}
          >
            <div
              className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${
                featured ? "translate-x-5" : "translate-x-1"
              }`}
            />
          </div>
          <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
            Featured
          </span>
        </label>

        <label className="flex items-center gap-2 cursor-pointer group">
          <div
            className={`w-10 h-6 rounded-full transition-colors ${
              isActive ? "bg-emerald-500" : "bg-muted"
            } relative`}
            onClick={() => setIsActive(!isActive)}
          >
            <div
              className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${
                isActive ? "translate-x-5" : "translate-x-1"
              }`}
            />
          </div>
          <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
            Active (visible in shop)
          </span>
        </label>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3 pt-2">
        <Button
          type="submit"
          disabled={loading}
          className="btn-neon font-heading font-semibold px-6 h-10"
        >
          <Save className="w-4 h-4 mr-2" />
          {loading
            ? "Saving…"
            : mode === "create"
            ? "Create Product"
            : "Save Changes"}
        </Button>
        <Button
          type="button"
          variant="ghost"
          onClick={() => router.push("/admin/products")}
          className="text-muted-foreground hover:text-foreground h-10"
        >
          <X className="w-4 h-4 mr-2" />
          Cancel
        </Button>
      </div>
    </form>
  );
}

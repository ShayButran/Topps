"use client";

import { cn } from "@/lib/utils";
import type { Category } from "@/types";

interface CategoryFilterProps {
  categories: Category[];
  selected: string;
  onChange: (slug: string) => void;
}

export function CategoryFilter({ categories, selected, onChange }: CategoryFilterProps) {
  const all = [
    { id: "all", name: "All Cards", slug: "all", icon: "🃏" },
    ...categories,
  ];

  return (
    <div
      className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide"
      role="tablist"
      aria-label="Filter by category"
    >
      {all.map((cat) => {
        const isActive = selected === cat.slug;
        return (
          <button
            key={cat.id}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(cat.slug)}
            className={cn(
              "flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-150 flex-shrink-0",
              isActive
                ? "bg-primary text-white shadow-neon"
                : "bg-white border border-border text-muted-foreground hover:text-foreground hover:bg-muted shadow-sm"
            )}
          >
            {cat.icon && <span>{cat.icon}</span>}
            {cat.name}
          </button>
        );
      })}
    </div>
  );
}

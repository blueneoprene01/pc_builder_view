"use client";

import { Layers3 } from "lucide-react";
import { motion } from "motion/react";

import { CategoryIcon } from "@/components/catalog/CategoryIcon";
import { componentCatalog } from "@/data/components";
import type { ComponentCategory } from "@/types/components";

const categoryOrder: Array<{ category: ComponentCategory; label: string }> = [
  { category: "case", label: "Cases" },
  { category: "motherboard", label: "Boards" },
  { category: "cpu", label: "CPUs" },
  { category: "gpu", label: "GPUs" },
  { category: "memory", label: "Memory" },
  { category: "storage", label: "Storage" },
  { category: "power-supply", label: "PSUs" },
  { category: "cpu-cooler", label: "Coolers" },
  { category: "aio", label: "AIOs" },
  { category: "case-fan", label: "Fans" },
  { category: "cable", label: "Cables" },
  { category: "rgb-lighting", label: "RGB lights" },
  { category: "monitor", label: "Monitors" },
];

const categoryCounts = new Map<ComponentCategory, number>();
for (const component of componentCatalog) {
  categoryCounts.set(component.category, (categoryCounts.get(component.category) ?? 0) + 1);
}

interface CategoryGridProps {
  selected: ComponentCategory | null;
  onSelect: (category: ComponentCategory) => void;
  onShowAll: () => void;
}

export function CategoryGrid({ selected, onSelect, onShowAll }: CategoryGridProps) {
  return (
    <nav className="category-rail" aria-label="Component categories">
      <p className="category-rail-label">Component types</p>
      <motion.button
        type="button"
        onClick={onShowAll}
        whileTap={{ scale: 0.97 }}
        className={`category-rail-item ${selected === null ? "active" : ""}`}
        aria-pressed={selected === null}
      >
        <span className="category-rail-icon">
          <Layers3 aria-hidden="true" className="size-4" />
        </span>
        <span className="min-w-0 flex-1 text-left">
          <span>All parts</span>
          <small>{componentCatalog.length}</small>
        </span>
      </motion.button>

      {categoryOrder.map(({ category, label }) => {
        const count = categoryCounts.get(category) ?? 0;
        const isActive = selected === category;
        return (
          <motion.button
            key={category}
            type="button"
            onClick={() => onSelect(category)}
            whileTap={{ scale: 0.97 }}
            className={`category-rail-item ${isActive ? "active" : ""}`}
            aria-pressed={isActive}
          >
            <span className="category-rail-icon">
              <CategoryIcon category={category} className="size-4" />
            </span>
            <span className="min-w-0 flex-1 text-left">
              <span>{label}</span>
              <small>{count}</small>
            </span>
          </motion.button>
        );
      })}
    </nav>
  );
}

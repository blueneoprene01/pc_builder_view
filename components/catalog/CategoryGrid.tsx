"use client";

import { ChevronRight } from "lucide-react";
import { motion } from "motion/react";

import { CategoryIcon } from "@/components/catalog/CategoryIcon";
import { componentCatalog } from "@/data/components";
import type { ComponentCategory } from "@/types/components";

const categoryOrder: Array<{ category: ComponentCategory; label: string }> = [
  { category: "cpu", label: "CPU" },
  { category: "gpu", label: "GPU" },
  { category: "motherboard", label: "Motherboard" },
  { category: "memory", label: "RAM" },
  { category: "storage", label: "Storage" },
  { category: "cpu-cooler", label: "Cooler" },
  { category: "aio", label: "AIO" },
  { category: "power-supply", label: "PSU" },
  { category: "case", label: "Case" },
  { category: "case-fan", label: "Fans" },
  { category: "cable", label: "Cables" },
];

interface CategoryGridProps {
  onSelect: (category: ComponentCategory) => void;
}

export function CategoryGrid({ onSelect }: CategoryGridProps) {
  return (
    <div className="category-grid">
      {categoryOrder.map(({ category, label }, index) => {
        const count = componentCatalog.filter((component) => component.category === category).length;
        return (
          <motion.button
            key={category}
            type="button"
            onClick={() => onSelect(category)}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: index * 0.025 }}
            whileHover={{ y: -2 }}
            className="category-card"
          >
            <span className="category-icon-shell">
              <CategoryIcon category={category} className="size-6" />
            </span>
            <span className="min-w-0 flex-1 text-left">
              <span className="block text-[0.9375rem] font-medium text-white/88">{label}</span>
              <span className="mt-0.5 block text-xs text-white/36">
                {count === 0 ? "Coming soon" : `${count} sample${count === 1 ? "" : "s"}`}
              </span>
            </span>
            <ChevronRight aria-hidden="true" className="size-4 text-white/24" />
          </motion.button>
        );
      })}
    </div>
  );
}

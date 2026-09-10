import Fuse from "fuse.js";

import { componentCatalog } from "@/data/components";
import type { PcComponent } from "@/lib/compatibility/component-schema";
import { evaluateCompatibility, type CompatibilityStatus } from "@/lib/compatibility/evaluate-compatibility";
import type { ComponentCategory } from "@/types/components";

export type PriceBand = "all" | "under-100" | "100-250" | "250-500" | "500-plus";

export interface CatalogFilters {
  manufacturer: string;
  priceBand: PriceBand;
  compatibility: "all" | CompatibilityStatus;
  category: "all" | ComponentCategory;
}

const fuse = new Fuse(componentCatalog, {
  threshold: 0.32,
  distance: 120,
  ignoreLocation: true,
  minMatchCharLength: 2,
  keys: [
    { name: "manufacturer", weight: 1.3 },
    { name: "name", weight: 1.5 },
    { name: "category", weight: 0.9 },
    { name: "compatibility.socket", weight: 1.2 },
    { name: "compatibility.chipsets", weight: 1.2 },
    { name: "compatibility.memoryType", weight: 1.1 },
    { name: "compatibility.interfaces", weight: 0.8 },
    { name: "search.aliases", weight: 1.1 },
    { name: "search.keywords", weight: 1 },
    { name: "search.importantSpecifications", weight: 1 },
  ],
});

export function searchCatalog(query: string): PcComponent[] {
  const normalizedQuery = query.trim();
  return normalizedQuery ? fuse.search(normalizedQuery).map((result) => result.item) : componentCatalog;
}

function matchesPriceBand(component: PcComponent, band: PriceBand) {
  const min = component.commerce.offlineEstimatedPriceMin;
  const max = component.commerce.offlineEstimatedPriceMax;

  switch (band) {
    case "under-100":
      return min < 100;
    case "100-250":
      return max >= 100 && min < 250;
    case "250-500":
      return max >= 250 && min < 500;
    case "500-plus":
      return max >= 500;
    default:
      return true;
  }
}

export function filterCatalog(
  components: readonly PcComponent[],
  filters: CatalogFilters,
  installed: readonly PcComponent[],
) {
  return components.filter((component) => {
    if (filters.category !== "all" && component.category !== filters.category) return false;
    if (filters.manufacturer !== "all" && component.manufacturer !== filters.manufacturer) return false;
    if (!matchesPriceBand(component, filters.priceBand)) return false;
    if (
      filters.compatibility !== "all" &&
      evaluateCompatibility(component, installed) !== filters.compatibility
    ) {
      return false;
    }
    return true;
  });
}

export const manufacturers = Array.from(
  new Set(componentCatalog.map((component) => component.manufacturer)),
).sort((left, right) => left.localeCompare(right));

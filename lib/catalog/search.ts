import Fuse from "fuse.js";

import { componentCatalog } from "@/data/components";
import type { PcComponent } from "@/lib/compatibility/component-schema";
import { evaluateCompatibility, type CompatibilityStatus } from "@/lib/compatibility/evaluate-compatibility";
import {
  componentCategories,
  pcCaseTypes,
  type ComponentCategory,
  type PcCaseType,
  type MonitorPanelType,
} from "@/types/components";

export type PriceBand = "all" | "under-100" | "100-250" | "250-500" | "500-plus";

export interface CatalogFilters {
  manufacturer: string;
  priceBand: PriceBand;
  compatibility: "all" | CompatibilityStatus;
  category: "all" | ComponentCategory;
  caseType: "all" | PcCaseType;
  panelType?: "all" | MonitorPanelType;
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
    { name: "compatibility.caseType", weight: 1.1 },
    { name: "compatibility.interfaces", weight: 0.8 },
    { name: "search.aliases", weight: 1.1 },
    { name: "search.keywords", weight: 1 },
    { name: "search.importantSpecifications", weight: 1 },
    { name: "display.panelType", weight: 1.2 },
    { name: "display.refreshRateHz", weight: 0.8 },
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
    if (filters.caseType !== "all" && component.compatibility.caseType !== filters.caseType) return false;
    if (filters.panelType && filters.panelType !== "all" && component.display?.panelType !== filters.panelType) return false;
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

const categoryOrder = new Map(componentCategories.map((category, index) => [category, index]));
const caseTypeOrder = new Map(pcCaseTypes.map((caseType, index) => [caseType, index]));

export function sortCatalog(components: readonly PcComponent[]) {
  return [...components].sort((left, right) => {
    const categoryDifference =
      (categoryOrder.get(left.category) ?? Number.MAX_SAFE_INTEGER) -
      (categoryOrder.get(right.category) ?? Number.MAX_SAFE_INTEGER);
    if (categoryDifference) return categoryDifference;

    if (left.category === "case" && right.category === "case") {
      const glassPriority = Number(right.search.keywords.includes("showcase")) - Number(left.search.keywords.includes("showcase"));
      if (glassPriority) return glassPriority;
      const caseTypeDifference =
        (caseTypeOrder.get(left.compatibility.caseType ?? "Mid Tower") ?? Number.MAX_SAFE_INTEGER) -
        (caseTypeOrder.get(right.compatibility.caseType ?? "Mid Tower") ?? Number.MAX_SAFE_INTEGER);
      if (caseTypeDifference) return caseTypeDifference;
    }

    return `${left.manufacturer} ${left.name}`.localeCompare(`${right.manufacturer} ${right.name}`);
  });
}

export const manufacturers = Array.from(
  new Set(componentCatalog.map((component) => component.manufacturer)),
).sort((left, right) => left.localeCompare(right));

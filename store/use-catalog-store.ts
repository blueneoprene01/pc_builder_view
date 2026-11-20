import { create } from "zustand";

import type { PriceBand } from "@/lib/catalog/search";
import type { SupportedCurrency } from "@/lib/commerce/currency";
import type { CompatibilityStatus } from "@/lib/compatibility/evaluate-compatibility";
import type { ComponentCategory, PcCaseType } from "@/types/components";

interface CatalogState {
  isOpen: boolean;
  hasOpened: boolean;
  query: string;
  selectedCategory: ComponentCategory | null;
  manufacturer: string;
  priceBand: PriceBand;
  compatibility: "all" | CompatibilityStatus;
  categoryFilter: "all" | ComponentCategory;
  caseType: "all" | PcCaseType;
  currency: SupportedCurrency;
  toggleCatalog: () => void;
  closeCatalog: () => void;
  showCategories: () => void;
  selectCategory: (category: ComponentCategory) => void;
  setQuery: (query: string) => void;
  setManufacturer: (manufacturer: string) => void;
  setPriceBand: (priceBand: PriceBand) => void;
  setCompatibility: (compatibility: "all" | CompatibilityStatus) => void;
  setCategoryFilter: (category: "all" | ComponentCategory) => void;
  setCaseType: (caseType: "all" | PcCaseType) => void;
  setCurrency: (currency: SupportedCurrency) => void;
  resetFilters: () => void;
}

export const useCatalogStore = create<CatalogState>((set) => ({
  isOpen: false,
  hasOpened: false,
  query: "",
  selectedCategory: null,
  manufacturer: "all",
  priceBand: "all",
  compatibility: "all",
  categoryFilter: "all",
  caseType: "all",
  currency: "INR",
  toggleCatalog: () =>
    set((state) => ({ isOpen: !state.isOpen, hasOpened: state.hasOpened || !state.isOpen })),
  closeCatalog: () => set({ isOpen: false }),
  showCategories: () =>
    set({
      query: "",
      selectedCategory: null,
      categoryFilter: "all",
      manufacturer: "all",
      priceBand: "all",
      compatibility: "all",
      caseType: "all",
    }),
  selectCategory: (category) =>
    set({
      isOpen: true,
      hasOpened: true,
      query: "",
      selectedCategory: category,
      categoryFilter: category,
      manufacturer: "all",
      priceBand: "all",
      compatibility: "all",
      caseType: "all",
    }),
  setQuery: (query) =>
    set(() =>
      query.trim().length > 0
        ? {
            query,
            isOpen: true,
            hasOpened: true,
            selectedCategory: null,
            categoryFilter: "all",
            caseType: "all",
          }
        : { query },
    ),
  setManufacturer: (manufacturer) => set({ manufacturer }),
  setPriceBand: (priceBand) => set({ priceBand }),
  setCompatibility: (compatibility) => set({ compatibility }),
  setCategoryFilter: (categoryFilter) =>
    set({
      categoryFilter,
      selectedCategory: categoryFilter === "all" ? null : categoryFilter,
      caseType: "all",
    }),
  setCaseType: (caseType) => set({ caseType }),
  setCurrency: (currency) => set({ currency }),
  resetFilters: () =>
    set({
      query: "",
      manufacturer: "all",
      priceBand: "all",
      compatibility: "all",
      categoryFilter: "all",
      selectedCategory: null,
      caseType: "all",
    }),
}));

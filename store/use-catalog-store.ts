import { create } from "zustand";

import type { PriceBand } from "@/lib/catalog/search";
import type { CompatibilityStatus } from "@/lib/compatibility/evaluate-compatibility";
import type { ComponentCategory } from "@/types/components";

type CatalogView = "categories" | "products";

interface CatalogState {
  isOpen: boolean;
  hasOpened: boolean;
  view: CatalogView;
  query: string;
  selectedCategory: ComponentCategory | null;
  manufacturer: string;
  priceBand: PriceBand;
  compatibility: "all" | CompatibilityStatus;
  categoryFilter: "all" | ComponentCategory;
  toggleCatalog: () => void;
  closeCatalog: () => void;
  showCategories: () => void;
  selectCategory: (category: ComponentCategory) => void;
  setQuery: (query: string) => void;
  setManufacturer: (manufacturer: string) => void;
  setPriceBand: (priceBand: PriceBand) => void;
  setCompatibility: (compatibility: "all" | CompatibilityStatus) => void;
  setCategoryFilter: (category: "all" | ComponentCategory) => void;
  resetFilters: () => void;
}

export const useCatalogStore = create<CatalogState>((set) => ({
  isOpen: false,
  hasOpened: false,
  view: "categories",
  query: "",
  selectedCategory: null,
  manufacturer: "all",
  priceBand: "all",
  compatibility: "all",
  categoryFilter: "all",
  toggleCatalog: () =>
    set((state) => ({ isOpen: !state.isOpen, hasOpened: state.hasOpened || !state.isOpen })),
  closeCatalog: () => set({ isOpen: false }),
  showCategories: () =>
    set({
      view: "categories",
      query: "",
      selectedCategory: null,
      categoryFilter: "all",
      manufacturer: "all",
      priceBand: "all",
      compatibility: "all",
    }),
  selectCategory: (category) =>
    set({
      isOpen: true,
      hasOpened: true,
      view: "products",
      query: "",
      selectedCategory: category,
      categoryFilter: category,
      manufacturer: "all",
      priceBand: "all",
      compatibility: "all",
    }),
  setQuery: (query) =>
    set(() =>
      query.trim().length > 0
        ? {
            query,
            isOpen: true,
            hasOpened: true,
            view: "products",
            selectedCategory: null,
            categoryFilter: "all",
          }
        : { query },
    ),
  setManufacturer: (manufacturer) => set({ manufacturer }),
  setPriceBand: (priceBand) => set({ priceBand }),
  setCompatibility: (compatibility) => set({ compatibility }),
  setCategoryFilter: (categoryFilter) =>
    set({ categoryFilter, selectedCategory: categoryFilter === "all" ? null : categoryFilter }),
  resetFilters: () =>
    set({
      manufacturer: "all",
      priceBand: "all",
      compatibility: "all",
      categoryFilter: "all",
      selectedCategory: null,
    }),
}));

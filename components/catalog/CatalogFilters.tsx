"use client";

import { RotateCcw } from "lucide-react";

import { manufacturers, type PriceBand } from "@/lib/catalog/search";
import { useCatalogStore } from "@/store/use-catalog-store";
import { componentCategories, componentCategoryLabels, type ComponentCategory } from "@/types/components";

export function CatalogFilters() {
  const manufacturer = useCatalogStore((state) => state.manufacturer);
  const priceBand = useCatalogStore((state) => state.priceBand);
  const compatibility = useCatalogStore((state) => state.compatibility);
  const category = useCatalogStore((state) => state.categoryFilter);
  const setManufacturer = useCatalogStore((state) => state.setManufacturer);
  const setPriceBand = useCatalogStore((state) => state.setPriceBand);
  const setCompatibility = useCatalogStore((state) => state.setCompatibility);
  const setCategory = useCatalogStore((state) => state.setCategoryFilter);
  const resetFilters = useCatalogStore((state) => state.resetFilters);

  return (
    <div className="catalog-filter-row" aria-label="Catalog filters">
      <label className="catalog-filter">
        <span>Category</span>
        <select
          aria-label="Filter by category"
          value={category}
          onChange={(event) => setCategory(event.target.value as "all" | ComponentCategory)}
        >
          <option value="all">All categories</option>
          {componentCategories.map((item) => (
            <option key={item} value={item}>
              {componentCategoryLabels[item]}
            </option>
          ))}
        </select>
      </label>

      <label className="catalog-filter">
        <span>Manufacturer</span>
        <select
          aria-label="Filter by manufacturer"
          value={manufacturer}
          onChange={(event) => setManufacturer(event.target.value)}
        >
          <option value="all">All manufacturers</option>
          {manufacturers.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>

      <label className="catalog-filter">
        <span>Price</span>
        <select
          aria-label="Filter by price"
          value={priceBand}
          onChange={(event) => setPriceBand(event.target.value as PriceBand)}
        >
          <option value="all">Any price</option>
          <option value="under-100">Under $100</option>
          <option value="100-250">$100–$249</option>
          <option value="250-500">$250–$499</option>
          <option value="500-plus">$500+</option>
        </select>
      </label>

      <label className="catalog-filter">
        <span>Compatibility</span>
        <select
          aria-label="Filter by compatibility"
          value={compatibility}
          onChange={(event) =>
            setCompatibility(event.target.value as "all" | "compatible" | "incompatible")
          }
        >
          <option value="all">Any status</option>
          <option value="compatible">Compatible so far</option>
          <option value="incompatible">Conflicts only</option>
        </select>
      </label>

      <button type="button" onClick={resetFilters} className="filter-reset" aria-label="Reset catalog filters">
        <RotateCcw aria-hidden="true" className="size-3.5" />
        Reset
      </button>
    </div>
  );
}

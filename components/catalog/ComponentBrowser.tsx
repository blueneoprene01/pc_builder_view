"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, Search, SlidersHorizontal, X } from "lucide-react";
import { useMemo } from "react";

import { CatalogFilters } from "@/components/catalog/CatalogFilters";
import { CategoryGrid } from "@/components/catalog/CategoryGrid";
import { ProductCard } from "@/components/catalog/ProductCard";
import { filterCatalog, searchCatalog } from "@/lib/catalog/search";
import { useBuildStore } from "@/store/use-build-store";
import { useCatalogStore } from "@/store/use-catalog-store";
import { componentCategoryLabels } from "@/types/components";

export function ComponentBrowser() {
  const isOpen = useCatalogStore((state) => state.isOpen);
  const view = useCatalogStore((state) => state.view);
  const query = useCatalogStore((state) => state.query);
  const selectedCategory = useCatalogStore((state) => state.selectedCategory);
  const manufacturer = useCatalogStore((state) => state.manufacturer);
  const priceBand = useCatalogStore((state) => state.priceBand);
  const compatibility = useCatalogStore((state) => state.compatibility);
  const category = useCatalogStore((state) => state.categoryFilter);
  const closeCatalog = useCatalogStore((state) => state.closeCatalog);
  const showCategories = useCatalogStore((state) => state.showCategories);
  const selectCategory = useCatalogStore((state) => state.selectCategory);
  const setQuery = useCatalogStore((state) => state.setQuery);
  const resetFilters = useCatalogStore((state) => state.resetFilters);
  const installed = useBuildStore((state) => state.components);

  const results = useMemo(() => {
    const searched = searchCatalog(query);
    return filterCatalog(
      searched,
      { manufacturer, priceBand, compatibility, category },
      installed,
    );
  }, [category, compatibility, installed, manufacturer, priceBand, query]);

  const productTitle = query.trim()
    ? "Search results"
    : selectedCategory
      ? componentCategoryLabels[selectedCategory]
      : "All components";

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.section
          id="component-browser"
          role="dialog"
          aria-label="Component browser"
          aria-modal="false"
          initial={{ opacity: 0, y: 20, scale: 0.975 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.985 }}
          transition={{ type: "spring", stiffness: 420, damping: 34, mass: 0.8 }}
          className="component-browser"
        >
          <header className="catalog-header">
            <div className="flex min-w-0 items-center gap-3">
              {view === "products" ? (
                <button type="button" onClick={showCategories} className="catalog-icon-button" aria-label="Back to categories">
                  <ArrowLeft aria-hidden="true" className="size-4" />
                </button>
              ) : (
                <span className="catalog-icon-button pointer-events-none">
                  <SlidersHorizontal aria-hidden="true" className="size-4" />
                </span>
              )}
              <div className="min-w-0">
                <p className="truncate text-base font-semibold tracking-[-0.02em] text-white/90">
                  {view === "categories" ? "Components" : productTitle}
                </p>
                <p className="mt-0.5 text-xs text-white/38">
                  {view === "categories" ? "Choose a category" : `${results.length} matching product${results.length === 1 ? "" : "s"}`}
                </p>
              </div>
            </div>
            <button type="button" onClick={closeCatalog} className="catalog-icon-button" aria-label="Close component browser">
              <X aria-hidden="true" className="size-4" />
            </button>
          </header>

          <div className="catalog-dev-note">
            Development catalog · Prices are mock offline estimates, never live retailer data.
          </div>

          <AnimatePresence mode="wait" initial={false}>
            {view === "categories" ? (
              <motion.div
                key="categories"
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.2 }}
                className="catalog-scroll-region"
              >
                <CategoryGrid onSelect={selectCategory} />
              </motion.div>
            ) : (
              <motion.div
                key="products"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                transition={{ duration: 0.2 }}
                className="flex min-h-0 flex-1 flex-col"
              >
                <label className="catalog-inline-search">
                  <span className="sr-only">Search catalog</span>
                  <Search aria-hidden="true" className="size-4 text-white/36" />
                  <input
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search manufacturer, model, socket, chipset, specs…"
                  />
                </label>
                <CatalogFilters />

                <div className="catalog-scroll-region product-grid-wrap">
                  {results.length ? (
                    <div className="product-grid">
                      {results.map((component) => (
                        <ProductCard key={component.id} component={component} installed={installed} />
                      ))}
                    </div>
                  ) : (
                    <div className="catalog-empty-state">
                      <Search aria-hidden="true" className="size-6 text-white/24" />
                      <p className="mt-3 text-sm font-medium text-white/76">No components match</p>
                      <p className="mt-1 max-w-xs text-center text-xs leading-5 text-white/38">
                        Try a broader search or clear the active filters.
                      </p>
                      <button type="button" onClick={resetFilters} className="catalog-empty-action">
                        Clear filters
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.section>
      ) : null}
    </AnimatePresence>
  );
}

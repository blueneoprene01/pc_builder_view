"use client";

import { ReactLenis, type LenisRef } from "lenis/react";
import { AnimatePresence, motion } from "motion/react";
import { Search, SlidersHorizontal, Sparkles, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import { CatalogFilters } from "@/components/catalog/CatalogFilters";
import { CategoryGrid } from "@/components/catalog/CategoryGrid";
import { ProductCard } from "@/components/catalog/ProductCard";
import { filterCatalog, searchCatalog, sortCatalog } from "@/lib/catalog/search";
import {
  getCurrencyLabel,
  supportedCurrencies,
  type SupportedCurrency,
} from "@/lib/commerce/currency";
import { useBuildStore } from "@/store/use-build-store";
import { useCatalogStore } from "@/store/use-catalog-store";
import { componentCategoryLabels } from "@/types/components";
import { getBuildReadiness } from "@/lib/compatibility/build-readiness";
import { useSceneStore } from "@/store/use-scene-store";

export function ComponentBrowser() {
  const [page, setPage] = useState({ key: "", count: 24 });
  const scrollRef = useRef<LenisRef>(null);
  const isOpen = useCatalogStore((state) => state.isOpen);
  const query = useCatalogStore((state) => state.query);
  const selectedCategory = useCatalogStore((state) => state.selectedCategory);
  const manufacturer = useCatalogStore((state) => state.manufacturer);
  const priceBand = useCatalogStore((state) => state.priceBand);
  const compatibility = useCatalogStore((state) => state.compatibility);
  const category = useCatalogStore((state) => state.categoryFilter);
  const caseType = useCatalogStore((state) => state.caseType);
  const panelType = useCatalogStore((state) => state.panelType);
  const currency = useCatalogStore((state) => state.currency);
  const closeCatalog = useCatalogStore((state) => state.closeCatalog);
  const showAll = useCatalogStore((state) => state.showCategories);
  const selectCategory = useCatalogStore((state) => state.selectCategory);
  const setQuery = useCatalogStore((state) => state.setQuery);
  const setCurrency = useCatalogStore((state) => state.setCurrency);
  const resetFilters = useCatalogStore((state) => state.resetFilters);
  const installed = useBuildStore((state) => state.components);
  const finishBuild = useSceneStore((state) => state.finishBuild);
  const readiness = useMemo(() => getBuildReadiness(installed), [installed]);
  const remaining = readiness.missing.length + readiness.conflicts.length;

  const results = useMemo(() => {
    const searched = searchCatalog(query);
    const filtered = filterCatalog(
      searched,
      { manufacturer, priceBand, compatibility, category, caseType, panelType },
      installed,
    );
    return query.trim() ? filtered : sortCatalog(filtered);
  }, [caseType, category, compatibility, installed, manufacturer, panelType, priceBand, query]);

  useEffect(() => {
    scrollRef.current?.lenis?.scrollTo(0, { duration: 0.55 });
  }, [caseType, category, manufacturer, panelType, priceBand, query]);

  const pageKey = `${caseType}|${panelType}|${category}|${compatibility}|${manufacturer}|${priceBand}|${query}`;
  const visibleCount = page.key === pageKey ? page.count : 24;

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
          initial={{ opacity: 0, x: 32, scale: 0.985 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 24, scale: 0.99 }}
          transition={{ type: "spring", stiffness: 390, damping: 35, mass: 0.82 }}
          className="component-browser"
        >
          <header className="catalog-header">
            <div className="flex min-w-0 items-center gap-3">
              <span className="catalog-icon-button pointer-events-none">
                <SlidersHorizontal aria-hidden="true" className="size-4" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-base font-semibold tracking-[-0.02em] text-white/90">
                  {productTitle}
                </p>
                <p className="mt-0.5 text-xs text-white/38">
                  {results.length} product{results.length === 1 ? "" : "s"} · sorted by type
                </p>
              </div>
            </div>

            <div className="catalog-header-actions">
              <label className="currency-control">
                <span className="sr-only">Display currency</span>
                <select
                  value={currency}
                  onChange={(event) => setCurrency(event.target.value as SupportedCurrency)}
                  aria-label="Display currency"
                >
                  {supportedCurrencies.map((item) => (
                    <option key={item} value={item}>
                      {getCurrencyLabel(item)}
                    </option>
                  ))}
                </select>
              </label>
              <button type="button" onClick={closeCatalog} className="catalog-icon-button" aria-label="Close component browser">
                <X aria-hidden="true" className="size-4" />
              </button>
            </div>
          </header>

          <div className="catalog-dev-note">
            Development estimates · Sourced specs, illustrative 3D models · Currency conversions are reference-only · Amazon links are searches.
          </div>

          <div className="catalog-sidebar-layout">
            <CategoryGrid selected={selectedCategory} onSelect={selectCategory} onShowAll={showAll} />

            <div className="catalog-product-pane">
              <label className="catalog-inline-search">
                <span className="sr-only">Search catalog</span>
                <Search aria-hidden="true" className="size-4 text-white/36" />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search maker, model, socket, specs…"
                />
              </label>
              <CatalogFilters />

              <ReactLenis
                ref={scrollRef}
                options={{
                  autoRaf: true,
                  lerp: 0.13,
                  smoothWheel: true,
                  wheelMultiplier: 0.82,
                  overscroll: false,
                  respectReducedMotion: true,
                }}
                className="catalog-scroll-region product-grid-wrap"
              >
                {results.length ? (
                  <div className="product-grid">
                    {results.slice(0, visibleCount).map((component) => (
                      <ProductCard
                        key={component.id}
                        component={component}
                        installed={installed}
                        currency={currency}
                      />
                    ))}
                    {visibleCount < results.length ? <button type="button" className="catalog-empty-action mx-auto my-4" onClick={() => setPage({ key: pageKey, count: visibleCount + 24 })}>
                      Show more · {results.length - visibleCount} remaining
                    </button> : null}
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
              </ReactLenis>
            </div>
          </div>
          <footer className="catalog-finish-bar">
            <div className="catalog-finish-copy" id="catalog-finish-hint" role="status">
              <strong>{readiness.ready ? "Ready to finish" : `${remaining} step${remaining === 1 ? "" : "s"} remaining`}</strong>
              <span>{readiness.ready ? "Open your live build showcase" : readiness.conflicts.length
                ? "Resolve incompatible parts to finish"
                : `Add ${readiness.missing.slice(0, 2).map(item => componentCategoryLabels[item]).join(" and ")}${readiness.missing.length > 2 ? " and more" : ""}`}</span>
            </div>
            <button type="button" className="catalog-finish-button" disabled={!readiness.ready}
              aria-describedby="catalog-finish-hint" onClick={() => {
                closeCatalog();
                finishBuild();
              }}><Sparkles aria-hidden="true" size={16} /> Finish build</button>
          </footer>
        </motion.section>
      ) : null}
    </AnimatePresence>
  );
}

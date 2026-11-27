"use client";

import { RotateCcw } from "lucide-react";

import { manufacturers, type PriceBand } from "@/lib/catalog/search";
import { formatUsdEstimate } from "@/lib/commerce/currency";
import { useCatalogStore } from "@/store/use-catalog-store";
import { monitorPanelTypes, pcCaseTypes, type MonitorPanelType, type PcCaseType } from "@/types/components";

export function CatalogFilters() {
  const manufacturer = useCatalogStore((state) => state.manufacturer);
  const priceBand = useCatalogStore((state) => state.priceBand);
  const compatibility = useCatalogStore((state) => state.compatibility);
  const selectedCategory = useCatalogStore((state) => state.selectedCategory);
  const caseType = useCatalogStore((state) => state.caseType);
  const panelType = useCatalogStore((state) => state.panelType);
  const currency = useCatalogStore((state) => state.currency);
  const setManufacturer = useCatalogStore((state) => state.setManufacturer);
  const setPriceBand = useCatalogStore((state) => state.setPriceBand);
  const setCompatibility = useCatalogStore((state) => state.setCompatibility);
  const setCaseType = useCatalogStore((state) => state.setCaseType);
  const setPanelType = useCatalogStore((state) => state.setPanelType);
  const resetFilters = useCatalogStore((state) => state.resetFilters);

  return (
    <div className="catalog-filter-row" aria-label="Catalog filters">
      <label className="catalog-filter">
        <span>Maker</span>
        <select
          aria-label="Filter by manufacturer"
          value={manufacturer}
          onChange={(event) => setManufacturer(event.target.value)}
        >
          <option value="all">All makers</option>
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
          <option value="under-100">Under {formatUsdEstimate(100, currency)}</option>
          <option value="100-250">
            {formatUsdEstimate(100, currency)}–{formatUsdEstimate(249, currency)}
          </option>
          <option value="250-500">
            {formatUsdEstimate(250, currency)}–{formatUsdEstimate(499, currency)}
          </option>
          <option value="500-plus">{formatUsdEstimate(500, currency)}+</option>
        </select>
      </label>

      {selectedCategory === "case" ? (
        <label className="catalog-filter">
          <span>Case type</span>
          <select
            aria-label="Filter by case type"
            value={caseType}
            onChange={(event) => setCaseType(event.target.value as "all" | PcCaseType)}
          >
            <option value="all">All case types</option>
            {pcCaseTypes.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      ) : null}

      {selectedCategory === "monitor" ? <label className="catalog-filter">
        <span>Panel</span>
        <select aria-label="Filter by monitor panel" value={panelType}
          onChange={(event) => setPanelType(event.target.value as "all" | MonitorPanelType)}>
          <option value="all">All panels</option>
          {monitorPanelTypes.map(item => <option key={item} value={item}>{item}</option>)}
        </select>
      </label> : null}

      <label className="catalog-filter">
        <span>Fit</span>
        <select
          aria-label="Filter by compatibility"
          value={compatibility}
          onChange={(event) =>
            setCompatibility(event.target.value as "all" | "compatible" | "incompatible")
          }
        >
          <option value="all">Any status</option>
          <option value="compatible">Compatible</option>
          <option value="incompatible">Conflicts</option>
        </select>
      </label>

      <button type="button" onClick={resetFilters} className="filter-reset" aria-label="Reset catalog filters">
        <RotateCcw aria-hidden="true" className="size-3.5" />
        Reset
      </button>
    </div>
  );
}

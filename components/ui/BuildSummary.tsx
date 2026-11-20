"use client";

import { memo, useMemo } from "react";

import { formatUsdEstimate } from "@/lib/commerce/currency";
import { useBuildStore } from "@/store/use-build-store";
import { useCatalogStore } from "@/store/use-catalog-store";

function BuildSummaryComponent() {
  const components = useBuildStore((state) => state.components);
  const currency = useCatalogStore((state) => state.currency);

  const summary = useMemo(
    () =>
      components.reduce(
        (total, component) => ({
          componentCount: total.componentCount + 1,
          estimatedPrice:
            total.estimatedPrice + component.commerce.offlineEstimatedPriceMin,
          estimatedWattage:
            total.estimatedWattage +
            (component.power.typicalWatts ?? component.power.tdpWatts ?? 0),
        }),
        { componentCount: 0, estimatedPrice: 0, estimatedWattage: 0 },
      ),
    [components],
  );

  return (
    <section aria-label="Build summary" className="summary-panel">
      <p className="summary-eyebrow">Build summary</p>
      <dl className="mt-3 grid grid-cols-3 divide-x divide-white/10">
        <div className="pr-4">
          <dt className="summary-label">Components</dt>
          <dd className="summary-value">{summary.componentCount}</dd>
        </div>
        <div className="px-4">
          <dt className="summary-label">Est. price</dt>
          <dd className="summary-value">{formatUsdEstimate(summary.estimatedPrice, currency)}</dd>
        </div>
        <div className="pl-4">
          <dt className="summary-label">Est. power</dt>
          <dd className="summary-value">{summary.estimatedWattage} W</dd>
        </div>
      </dl>
    </section>
  );
}

export const BuildSummary = memo(BuildSummaryComponent);

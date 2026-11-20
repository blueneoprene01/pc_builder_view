"use client";

import { Check, ExternalLink, TriangleAlert } from "lucide-react";
import { memo } from "react";

import { CategoryIcon } from "@/components/catalog/CategoryIcon";
import {
  formatUsdEstimate,
  getAmazonProductUrl,
  type SupportedCurrency,
} from "@/lib/commerce/currency";
import type { PcComponent } from "@/lib/compatibility/component-schema";
import { evaluateCompatibility } from "@/lib/compatibility/evaluate-compatibility";
import { useBuildStore } from "@/store/use-build-store";

interface ProductCardProps {
  component: PcComponent;
  installed: readonly PcComponent[];
  currency: SupportedCurrency;
}

function ProductCardComponent({ component, installed, currency }: ProductCardProps) {
  const status = evaluateCompatibility(component, installed);
  const price = component.commerce.offlineEstimatedPriceMin;
  const amazonUrl = getAmazonProductUrl(component, currency);
  const add = useBuildStore((state) => state.addComponent);
  const remove = useBuildStore((state) => state.removeComponent);
  const added = installed.some((item) => item.id === component.id);
  const replaces = installed.some((item) => item.category === component.category ||
    (["aio", "cpu-cooler"].includes(component.category) && ["aio", "cpu-cooler"].includes(item.category)));

  return (
    <article className="product-card">
      <div className="product-thumbnail" role="img" aria-label={component.thumbnail.alt}>
        <CategoryIcon category={component.category} className="size-8 text-white/48" />
        <span className="product-thumbnail-grid" aria-hidden="true" />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-xs font-medium uppercase tracking-[0.09em] text-white/36">
          {component.manufacturer}
        </p>
        <h3 className="mt-1 line-clamp-2 text-sm font-semibold leading-5 tracking-[-0.015em] text-white/88">
          {component.name}
        </h3>
        <p className="mt-2 line-clamp-1 text-xs text-white/44">
          {component.search.importantSpecifications[0]}
        </p>
        {component.sourceUrl ? <a href={component.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-[0.6875rem] text-cyan-200/55 hover:text-cyan-100" aria-label={`View source specifications for ${component.name}`}>
          Source specifications
        </a> : null}
        {component.dimensionsEstimated ? <span className="ml-2 text-[0.6875rem] text-white/30">Size indicative</span> : null}
        {component.compatibility.caseType ? (
          <p className="product-case-type">{component.compatibility.caseType}</p>
        ) : null}

        <div className="mt-3 flex items-end justify-between gap-3">
          <div>
            <a
              href={amazonUrl}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="product-price-link"
              aria-label={`Search Amazon for ${component.manufacturer} ${component.name}`}
            >
              From {formatUsdEstimate(price, currency)}
              <ExternalLink aria-hidden="true" className="size-3" />
            </a>
            <p className="mt-0.5 text-[0.6875rem] text-amber-200/52">Dev estimate · Amazon</p>
          </div>
          <span className={`compatibility-pill ${status}`}>
            {status === "compatible" ? (
              <Check aria-hidden="true" className="size-3" />
            ) : (
              <TriangleAlert aria-hidden="true" className="size-3" />
            )}
            {status === "compatible" ? "Compatible so far" : "Conflict"}
          </span>
        </div>
        <button type="button" className="part-add-button"
          aria-label={`${added ? "Remove" : "Add"} ${component.manufacturer} ${component.name}`}
          onClick={() => added ? remove(component.id) : add(component)}>
          {added ? "Added · Remove" : replaces ? "Replace in build" : "+ Add to build"}
        </button>
      </div>
    </article>
  );
}

export const ProductCard = memo(ProductCardComponent);

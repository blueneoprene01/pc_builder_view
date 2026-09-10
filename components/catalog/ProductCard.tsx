"use client";

import { Check, TriangleAlert } from "lucide-react";
import { memo } from "react";

import { CategoryIcon } from "@/components/catalog/CategoryIcon";
import type { PcComponent } from "@/lib/compatibility/component-schema";
import { evaluateCompatibility } from "@/lib/compatibility/evaluate-compatibility";

interface ProductCardProps {
  component: PcComponent;
  installed: readonly PcComponent[];
}

function ProductCardComponent({ component, installed }: ProductCardProps) {
  const status = evaluateCompatibility(component, installed);
  const price = component.commerce.offlineEstimatedPriceMin;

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

        <div className="mt-3 flex items-end justify-between gap-3">
          <div>
            <p className="text-sm font-semibold tabular-nums text-white/86">From ${price}</p>
            <p className="mt-0.5 text-[0.6875rem] text-amber-200/52">Dev estimate</p>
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
      </div>
    </article>
  );
}

export const ProductCard = memo(ProductCardComponent);

import { describe, expect, it } from "vitest";

import { componentCatalog } from "@/data/components";
import { filterCatalog, searchCatalog } from "@/lib/catalog/search";
import { pcComponentCatalogSchema, pcComponentSchema } from "@/lib/compatibility/component-schema";
import { evaluateCompatibility } from "@/lib/compatibility/evaluate-compatibility";

describe("component catalog", () => {
  it("validates every seeded component", () => {
    expect(pcComponentCatalogSchema.parse(componentCatalog)).toHaveLength(24);
  });

  it("contains the required sample depth", () => {
    const count = (category: string) =>
      componentCatalog.filter((component) => component.category === category).length;

    expect(count("cpu")).toBeGreaterThanOrEqual(3);
    expect(count("gpu")).toBeGreaterThanOrEqual(3);
    expect(count("motherboard")).toBeGreaterThanOrEqual(3);
    expect(count("memory")).toBeGreaterThanOrEqual(3);
    expect(count("case")).toBeGreaterThanOrEqual(3);
    expect(count("power-supply")).toBeGreaterThanOrEqual(3);
    expect(count("cpu-cooler")).toBeGreaterThanOrEqual(2);
    expect(count("storage")).toBeGreaterThanOrEqual(2);
    expect(count("case-fan")).toBeGreaterThanOrEqual(2);
  });

  it("keeps all seeded commerce information explicitly non-live", () => {
    for (const component of componentCatalog) {
      expect(component.commerce.isDevelopmentData).toBe(true);
      expect(component.commerce.amazonPrice).toBeNull();
      expect(component.commerce.amazonAsin).toBeNull();
      expect(component.commerce.amazonUrl).toBeNull();
    }
  });

  it("fuzzy-searches manufacturers, names, sockets, chipsets, and specifications", () => {
    expect(searchCatalog("7800 x3d")[0]?.slug).toBe("amd-ryzen-7-7800x3d");
    expect(searchCatalog("lga 1700").some((component) => component.slug.includes("14700k"))).toBe(true);
    expect(searchCatalog("b650e").some((component) => component.slug.includes("b650e-f"))).toBe(true);
    expect(searchCatalog("2tb nvme").every((component) => component.category === "storage")).toBe(true);
  });

  it("applies category, manufacturer, and price filters together", () => {
    const results = filterCatalog(
      componentCatalog,
      {
        category: "memory",
        manufacturer: "Corsair",
        priceBand: "under-100",
        compatibility: "all",
      },
      [],
    );

    expect(results.map((component) => component.slug)).toEqual([
      "corsair-vengeance-32gb-ddr5-6000-cl30",
    ]);
  });

  it("detects a CPU and motherboard socket conflict", () => {
    const intelCpu = componentCatalog.find((component) => component.slug === "intel-core-i7-14700k");
    const amdBoard = componentCatalog.find((component) => component.slug.includes("b650e-f"));

    expect(intelCpu).toBeDefined();
    expect(amdBoard).toBeDefined();
    expect(evaluateCompatibility(intelCpu!, [amdBoard!])).toBe("incompatible");
  });

  it("rejects malformed offline price ranges", () => {
    const component = componentCatalog[0];
    expect(() =>
      pcComponentSchema.parse({
        ...component,
        commerce: {
          ...component.commerce,
          offlineEstimatedPriceMin: 500,
          offlineEstimatedPriceMax: 100,
        },
      }),
    ).toThrow();
  });
});

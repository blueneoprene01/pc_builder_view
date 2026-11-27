import { describe, expect, it } from "vitest";

import { componentCatalog } from "@/data/components";
import { filterCatalog, searchCatalog } from "@/lib/catalog/search";
import { formatUsdEstimate, getAmazonProductUrl } from "@/lib/commerce/currency";
import { pcComponentCatalogSchema, pcComponentSchema } from "@/lib/compatibility/component-schema";
import { evaluateCompatibility } from "@/lib/compatibility/evaluate-compatibility";
import { componentCategories, pcCaseTypes } from "@/types/components";

describe("component catalog", () => {
  it("validates every seeded component", () => {
    expect(pcComponentCatalogSchema.parse(componentCatalog)).toHaveLength(613);
    expect(new Set(componentCatalog.map(component => component.id)).size).toBe(componentCatalog.length);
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
    expect(componentCategories.slice(0, 11).every((category) => count(category) === 55)).toBe(true);
    expect(count("monitor")).toBe(5);
    expect(count("rgb-lighting")).toBe(3);
    expect(componentCatalog.filter(item => item.category === "monitor").every(item => item.display && item.display.refreshRateHz <= 240)).toBe(true);
    expect(
      pcCaseTypes.every((caseType) =>
        componentCatalog.some((component) => component.compatibility.caseType === caseType),
      ),
    ).toBe(true);
  });

  it("keeps all seeded commerce information explicitly non-live", () => {
    for (const component of componentCatalog) {
      expect(component.commerce.isDevelopmentData).toBe(true);
      expect(component.commerce.amazonPrice).toBeNull();
      expect(component.commerce.amazonAsin).toBeNull();
      expect(component.commerce.amazonUrl).toMatch(/^https:\/\/www\.amazon\.com\//);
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
        caseType: "all",
      },
      [],
    );

    expect(results.map((component) => component.slug)).toEqual([
      "corsair-vengeance-32gb-ddr5-6000-cl30",
    ]);
  });

  it("filters monitors by panel technology", () => {
    const results = filterCatalog(componentCatalog, {
      category: "monitor", manufacturer: "all", priceBand: "all", compatibility: "all", caseType: "all", panelType: "OLED",
    }, []);
    expect(results.map(item => item.display?.panelType)).toEqual(["OLED"]);
    expect(searchCatalog("240Hz OLED").some(item => item.category === "monitor")).toBe(true);
  });

  it("formats supported currencies and routes Amazon links by storefront", () => {
    const component = componentCatalog[0];
    expect(formatUsdEstimate(100, "USD")).toBe("$100");
    expect(formatUsdEstimate(100, "INR")).toContain("8,300");
    expect(formatUsdEstimate(100, "CAD")).toContain("135");
    expect(getAmazonProductUrl(component, "INR")).toContain("amazon.in");
    expect(getAmazonProductUrl(component, "CAD")).toContain("amazon.ca");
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

import { z } from "zod";

import {
  amazonAvailabilityValues,
  componentCategories,
  memoryTypes,
  motherboardFormFactors,
  monitorPanelTypes,
  pcCaseTypes,
} from "@/types/components";

const nullablePath = z.string().min(1).nullable();

export const dimensionsMmSchema = z
  .object({
    width: z.number().positive(),
    height: z.number().positive(),
    depth: z.number().positive(),
  })
  .strict();

export const componentPowerSchema = z
  .object({
    tdpWatts: z.number().nonnegative().nullable(),
    typicalWatts: z.number().nonnegative().nullable(),
    maxWatts: z.number().nonnegative().nullable(),
  })
  .strict();

export const compatibilityMetadataSchema = z
  .object({
    socket: z.string().min(1).nullable(),
    supportedSockets: z.array(z.string().min(1)),
    chipsets: z.array(z.string().min(1)),
    memoryType: z.enum(memoryTypes).nullable(),
    supportedMemoryTypes: z.array(z.enum(memoryTypes)),
    motherboardFormFactor: z.enum(motherboardFormFactors).nullable(),
    supportedMotherboardFormFactors: z.array(z.enum(motherboardFormFactors)),
    caseType: z.enum(pcCaseTypes).nullable(),
    interfaces: z.array(z.string().min(1)),
    powerConnectors: z.array(z.string().min(1)),
    gpuLengthMm: z.number().positive().nullable(),
    maxGpuLengthMm: z.number().positive().nullable(),
    recommendedPsuWatts: z.number().nonnegative().nullable(),
    capacityWatts: z.number().nonnegative().nullable(),
  })
  .strict();

export const mountingMetadataSchema = z
  .object({
    standard: z.string().min(1).nullable(),
    slotWidth: z.number().positive().nullable(),
    radiatorSizeMm: z.number().positive().nullable(),
    fanSizeMm: z.number().positive().nullable(),
    driveFormFactor: z.string().min(1).nullable(),
    mountingPositions: z.array(z.string().min(1)),
  })
  .strict();

export const commerceMetadataSchema = z
  .object({
    isDevelopmentData: z.literal(true),
    currency: z.literal("USD"),
    amazonAsin: z.string().min(10).max(10).nullable(),
    amazonUrl: z.url().nullable(),
    amazonPrice: z.number().nonnegative().nullable(),
    amazonAvailability: z.enum(amazonAvailabilityValues),
    offlineEstimatedPriceMin: z.number().nonnegative(),
    offlineEstimatedPriceMax: z.number().nonnegative(),
    priceUpdatedAt: z.iso.datetime(),
  })
  .strict()
  .refine(
    (value) => value.offlineEstimatedPriceMax >= value.offlineEstimatedPriceMin,
    {
      message: "Maximum offline estimate must be greater than or equal to the minimum",
      path: ["offlineEstimatedPriceMax"],
    },
  );

export const searchMetadataSchema = z
  .object({
    aliases: z.array(z.string().min(1)),
    keywords: z.array(z.string().min(1)),
    importantSpecifications: z.array(z.string().min(1)).min(1),
  })
  .strict();

export const displayMetadataSchema = z.object({
  panelType: z.enum(monitorPanelTypes),
  refreshRateHz: z.number().positive().max(240),
  resolutionWidthPx: z.number().int().positive(),
  resolutionHeightPx: z.number().int().positive(),
  diagonalInches: z.number().positive(),
  curvatureMm: z.number().positive().nullable(),
}).strict();

export const pcComponentSchema = z
  .object({
    id: z.string().min(1),
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    manufacturer: z.string().min(1),
    name: z.string().min(1),
    category: z.enum(componentCategories),
    description: z.string().min(20),
    sourceUrl: z.url().nullable(),
    dimensionsEstimated: z.boolean(),
    thumbnail: z
      .object({
        src: nullablePath,
        alt: z.string().min(1),
        kind: z.enum(["product", "placeholder"]),
      })
      .strict(),
    modelUrls: z
      .object({
        glb: nullablePath,
        gltf: nullablePath,
        usdz: nullablePath,
      })
      .strict(),
    display: displayMetadataSchema.nullable(),
    dimensionsMm: dimensionsMmSchema,
    power: componentPowerSchema,
    compatibility: compatibilityMetadataSchema,
    mounting: mountingMetadataSchema,
    commerce: commerceMetadataSchema,
    search: searchMetadataSchema,
  })
  .strict()
  .superRefine((component, context) => {
    if (component.category === "monitor" && !component.display) {
      context.addIssue({ code: "custom", path: ["display"], message: "Monitors require panel specifications" });
    }
    if (component.category !== "monitor" && component.display) {
      context.addIssue({ code: "custom", path: ["display"], message: "Display metadata belongs to monitors" });
    }
  });

export const pcComponentCatalogSchema = z.array(pcComponentSchema);

export type PcComponent = z.infer<typeof pcComponentSchema>;
export type PcComponentInput = z.input<typeof pcComponentSchema>;

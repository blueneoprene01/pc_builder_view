export const componentCategories = [
  "case",
  "motherboard",
  "cpu",
  "gpu",
  "ram",
  "psu",
  "cpu-cooler",
  "aio",
  "storage",
  "fan",
  "cable",
] as const;

export type ComponentCategory = (typeof componentCategories)[number];

export interface BuildComponent {
  id: string;
  category: ComponentCategory;
  name: string;
  manufacturer: string;
  estimatedPrice: number;
  estimatedWattage: number;
}

export interface BuildSummary {
  componentCount: number;
  estimatedPrice: number;
  estimatedWattage: number;
}

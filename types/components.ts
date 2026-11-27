export const componentCategories = [
  "case",
  "motherboard",
  "cpu",
  "gpu",
  "memory",
  "storage",
  "power-supply",
  "cpu-cooler",
  "aio",
  "case-fan",
  "cable",
  "rgb-lighting",
  "monitor",
] as const;

export type ComponentCategory = (typeof componentCategories)[number];

export const componentCategoryLabels: Record<ComponentCategory, string> = {
  case: "Case",
  motherboard: "Motherboard",
  cpu: "CPU",
  gpu: "GPU",
  memory: "Memory",
  storage: "Storage",
  "power-supply": "Power Supply",
  "cpu-cooler": "CPU Cooler",
  aio: "AIO",
  "case-fan": "Case Fan",
  cable: "Cable",
  "rgb-lighting": "RGB Lighting",
  monitor: "Monitor",
};

export const monitorPanelTypes = ["IPS", "OLED", "Mini LED", "VA LCD"] as const;
export type MonitorPanelType = (typeof monitorPanelTypes)[number];

export const motherboardFormFactors = ["E-ATX", "ATX", "Micro-ATX", "Mini-ITX"] as const;
export type MotherboardFormFactor = (typeof motherboardFormFactors)[number];

export const pcCaseTypes = [
  "Full Tower",
  "Mid Tower",
  "Micro Tower",
  "Small Form Factor",
] as const;
export type PcCaseType = (typeof pcCaseTypes)[number];

export const memoryTypes = ["DDR4", "DDR5"] as const;
export type MemoryType = (typeof memoryTypes)[number];

export const amazonAvailabilityValues = [
  "in-stock",
  "out-of-stock",
  "preorder",
  "unknown",
] as const;

export type AmazonAvailability = (typeof amazonAvailabilityValues)[number];

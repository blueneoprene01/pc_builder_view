import {
  pcComponentCatalogSchema,
  type PcComponentInput,
} from "@/lib/compatibility/component-schema";
import sourcedProducts from "./sourced-products.json";

type SampleComponentInput = Pick<
  PcComponentInput,
  | "id"
  | "slug"
  | "manufacturer"
  | "name"
  | "category"
  | "description"
  | "dimensionsMm"
> & {
  power?: Partial<PcComponentInput["power"]>;
  compatibility?: Partial<PcComponentInput["compatibility"]>;
  mounting?: Partial<PcComponentInput["mounting"]>;
  price: readonly [number, number];
  aliases?: string[];
  keywords: string[];
  importantSpecifications: string[];
  sourceUrl?: string | null;
  dimensionsEstimated?: boolean;
  display?: PcComponentInput["display"];
};

const PRICE_SNAPSHOT = "2026-09-01T00:00:00.000Z";

function amazonSearchUrl(manufacturer: string, name: string) {
  const query = encodeURIComponent(`${manufacturer} ${name}`);
  return `https://www.amazon.com/s?k=${query}`;
}

function sampleComponent(input: SampleComponentInput): PcComponentInput {
  return {
    id: input.id,
    slug: input.slug,
    manufacturer: input.manufacturer,
    name: input.name,
    category: input.category,
    description: input.description,
    sourceUrl: input.sourceUrl ?? null,
    dimensionsEstimated: input.dimensionsEstimated ?? false,
    thumbnail: {
      src: null,
      alt: `${input.manufacturer} ${input.name} placeholder thumbnail`,
      kind: "placeholder",
    },
    modelUrls: { glb: null, gltf: null, usdz: null },
    display: input.display ?? null,
    dimensionsMm: input.dimensionsMm,
    power: {
      tdpWatts: input.power?.tdpWatts ?? null,
      typicalWatts: input.power?.typicalWatts ?? null,
      maxWatts: input.power?.maxWatts ?? null,
    },
    compatibility: {
      socket: input.compatibility?.socket ?? null,
      supportedSockets: input.compatibility?.supportedSockets ?? [],
      chipsets: input.compatibility?.chipsets ?? [],
      memoryType: input.compatibility?.memoryType ?? null,
      supportedMemoryTypes: input.compatibility?.supportedMemoryTypes ?? [],
      motherboardFormFactor: input.compatibility?.motherboardFormFactor ?? null,
      supportedMotherboardFormFactors:
        input.compatibility?.supportedMotherboardFormFactors ?? [],
      caseType: input.compatibility?.caseType ?? null,
      interfaces: input.compatibility?.interfaces ?? [],
      powerConnectors: input.compatibility?.powerConnectors ?? [],
      gpuLengthMm: input.compatibility?.gpuLengthMm ?? null,
      maxGpuLengthMm: input.compatibility?.maxGpuLengthMm ?? null,
      recommendedPsuWatts: input.compatibility?.recommendedPsuWatts ?? null,
      capacityWatts: input.compatibility?.capacityWatts ?? null,
    },
    mounting: {
      standard: input.mounting?.standard ?? null,
      slotWidth: input.mounting?.slotWidth ?? null,
      radiatorSizeMm: input.mounting?.radiatorSizeMm ?? null,
      fanSizeMm: input.mounting?.fanSizeMm ?? null,
      driveFormFactor: input.mounting?.driveFormFactor ?? null,
      mountingPositions: input.mounting?.mountingPositions ?? [],
    },
    commerce: {
      isDevelopmentData: true,
      currency: "USD",
      amazonAsin: null,
      amazonUrl: amazonSearchUrl(input.manufacturer, input.name),
      amazonPrice: null,
      amazonAvailability: "unknown",
      offlineEstimatedPriceMin: input.price[0],
      offlineEstimatedPriceMax: input.price[1],
      priceUpdatedAt: PRICE_SNAPSHOT,
    },
    search: {
      aliases: input.aliases ?? [],
      keywords: input.keywords,
      importantSpecifications: input.importantSpecifications,
    },
  };
}

const showcaseCases = [
  { manufacturer: "Corsair", name: "6500X", slug: "corsair-6500x", width: 328, height: 496, depth: 481, price: 199 },
  { manufacturer: "Fractal Design", name: "North XL Tempered Glass", slug: "fractal-north-xl-tg", width: 240, height: 509, depth: 503, price: 179 },
  { manufacturer: "Lian Li", name: "O11 Vision", slug: "lian-li-o11-vision", width: 304, height: 464.5, depth: 480, price: 139 },
  { manufacturer: "NZXT", name: "H9 Flow", slug: "nzxt-h9-flow", width: 290, height: 495, depth: 466, price: 159 },
  { manufacturer: "Cooler Master", name: "MasterBox TD500 Mesh V2", slug: "cooler-master-td500-v2", width: 210, height: 499, depth: 500, price: 99 },
  { manufacturer: "Phanteks", name: "NV5", slug: "phanteks-nv5", width: 239, height: 528, depth: 477, price: 99 },
  { manufacturer: "be quiet!", name: "Light Base 600 LX", slug: "be-quiet-light-base-600-lx", width: 305, height: 435, depth: 450, price: 179 },
  { manufacturer: "Thermaltake", name: "View 270 TG ARGB", slug: "thermaltake-view-270", width: 230, height: 456, depth: 454, price: 89 },
  { manufacturer: "HYTE", name: "Y60", slug: "hyte-y60", width: 285, height: 462, depth: 456, price: 179 },
  { manufacturer: "Montech", name: "KING 95", slug: "montech-king-95", width: 300, height: 442, depth: 475, price: 109 },
].map(item => sampleComponent({
  id: `case-${item.slug}`, slug: item.slug, manufacturer: item.manufacturer,
  name: item.name, category: "case",
  description: "Clear-sided showcase enclosure for a visible custom PC assembly. Illustrative preview with the side panel removed.",
  dimensionsMm: { width: item.width, height: item.height, depth: item.depth },
  compatibility: { caseType: "Mid Tower", supportedMotherboardFormFactors: ["ATX", "Micro-ATX", "Mini-ITX"] },
  mounting: { standard: "Showcase tower", mountingPositions: ["Motherboard tray", "PSU bay", "Fan mounts"] },
  price: [item.price, item.price + 30],
  keywords: ["clear", "tempered glass", "showcase", "open side"],
  importantSpecifications: ["Tempered-glass showcase", "Open-side assembly preview", "ATX tower"],
}));

const rawComponents: PcComponentInput[] = [
  ...showcaseCases,
  sampleComponent({
    id: "cpu-amd-7800x3d",
    slug: "amd-ryzen-7-7800x3d",
    manufacturer: "AMD",
    name: "Ryzen 7 7800X3D",
    category: "cpu",
    description: "Eight-core Zen 4 desktop processor with stacked 3D V-Cache for gaming-focused AM5 builds.",
    dimensionsMm: { width: 40, height: 6, depth: 40 },
    power: { tdpWatts: 120, maxWatts: 162 },
    compatibility: { socket: "AM5", chipsets: ["B650", "B650E", "X670", "X670E"], supportedMemoryTypes: ["DDR5"] },
    mounting: { standard: "AM5 socket" },
    price: [329, 369],
    aliases: ["7800X3D"],
    keywords: ["Zen 4", "3D V-Cache", "gaming", "AM5"],
    importantSpecifications: ["8 cores · 16 threads", "Up to 5.0 GHz", "96 MB L3 cache"],
  }),
  sampleComponent({
    id: "cpu-intel-14700k",
    slug: "intel-core-i7-14700k",
    manufacturer: "Intel",
    name: "Core i7-14700K",
    category: "cpu",
    description: "Unlocked 14th-generation desktop processor with eight performance and twelve efficiency cores.",
    dimensionsMm: { width: 37.5, height: 4.5, depth: 45 },
    power: { tdpWatts: 125, maxWatts: 253 },
    compatibility: { socket: "LGA1700", chipsets: ["Z690", "Z790", "B760"], supportedMemoryTypes: ["DDR4", "DDR5"] },
    mounting: { standard: "LGA1700 socket" },
    price: [379, 419],
    aliases: ["14700K", "i7 14th gen"],
    keywords: ["Raptor Lake Refresh", "unlocked", "LGA1700"],
    importantSpecifications: ["20 cores · 28 threads", "Up to 5.6 GHz", "125 W base power"],
  }),
  sampleComponent({
    id: "cpu-amd-7600",
    slug: "amd-ryzen-5-7600",
    manufacturer: "AMD",
    name: "Ryzen 5 7600",
    category: "cpu",
    description: "Efficient six-core Zen 4 processor for balanced AM5 gaming and productivity systems.",
    dimensionsMm: { width: 40, height: 6, depth: 40 },
    power: { tdpWatts: 65, maxWatts: 88 },
    compatibility: { socket: "AM5", chipsets: ["A620", "B650", "B650E", "X670", "X670E"], supportedMemoryTypes: ["DDR5"] },
    mounting: { standard: "AM5 socket" },
    price: [179, 219],
    aliases: ["7600 non-X"],
    keywords: ["Zen 4", "AM5", "65 watt"],
    importantSpecifications: ["6 cores · 12 threads", "Up to 5.1 GHz", "65 W TDP"],
  }),

  sampleComponent({
    id: "gpu-nvidia-4070-super",
    slug: "nvidia-geforce-rtx-4070-super",
    manufacturer: "NVIDIA",
    name: "GeForce RTX 4070 SUPER",
    category: "gpu",
    description: "Ada Lovelace graphics card aimed at high-refresh 1440p gaming and accelerated creative work.",
    dimensionsMm: { width: 112, height: 40, depth: 244 },
    power: { typicalWatts: 220, maxWatts: 220 },
    compatibility: { interfaces: ["PCIe 4.0 x16"], powerConnectors: ["16-pin 12VHPWR"], gpuLengthMm: 244, recommendedPsuWatts: 650 },
    mounting: { standard: "PCIe expansion slot", slotWidth: 2 },
    price: [579, 649],
    aliases: ["RTX 4070S", "4070 Super"],
    keywords: ["Ada Lovelace", "DLSS 3", "ray tracing", "1440p"],
    importantSpecifications: ["12 GB GDDR6X", "220 W graphics power", "PCIe 4.0"],
  }),
  sampleComponent({
    id: "gpu-amd-7800xt",
    slug: "amd-radeon-rx-7800-xt",
    manufacturer: "AMD",
    name: "Radeon RX 7800 XT",
    category: "gpu",
    description: "RDNA 3 graphics card with sixteen gigabytes of memory for high-quality 1440p gaming.",
    dimensionsMm: { width: 111, height: 50, depth: 267 },
    power: { typicalWatts: 263, maxWatts: 263 },
    compatibility: { interfaces: ["PCIe 4.0 x16"], powerConnectors: ["2 × 8-pin PCIe"], gpuLengthMm: 267, recommendedPsuWatts: 700 },
    mounting: { standard: "PCIe expansion slot", slotWidth: 2.5 },
    price: [479, 539],
    aliases: ["7800 XT"],
    keywords: ["RDNA 3", "FSR", "1440p", "16GB"],
    importantSpecifications: ["16 GB GDDR6", "263 W board power", "256-bit memory bus"],
  }),
  sampleComponent({
    id: "gpu-nvidia-4060ti-16gb",
    slug: "nvidia-geforce-rtx-4060-ti-16gb",
    manufacturer: "NVIDIA",
    name: "GeForce RTX 4060 Ti 16GB",
    category: "gpu",
    description: "Compact Ada Lovelace graphics option with sixteen gigabytes of VRAM and efficient power use.",
    dimensionsMm: { width: 111, height: 41, depth: 244 },
    power: { typicalWatts: 165, maxWatts: 165 },
    compatibility: { interfaces: ["PCIe 4.0 x8"], powerConnectors: ["8-pin PCIe"], gpuLengthMm: 244, recommendedPsuWatts: 550 },
    mounting: { standard: "PCIe expansion slot", slotWidth: 2 },
    price: [429, 489],
    aliases: ["4060 Ti 16GB"],
    keywords: ["Ada Lovelace", "DLSS 3", "16GB", "efficient"],
    importantSpecifications: ["16 GB GDDR6", "165 W graphics power", "PCIe 4.0 x8"],
  }),

  sampleComponent({
    id: "mb-asus-b650e-f",
    slug: "asus-rog-strix-b650e-f-gaming-wifi",
    manufacturer: "ASUS",
    name: "ROG Strix B650E-F Gaming WiFi",
    category: "motherboard",
    description: "ATX AM5 motherboard with DDR5, PCIe 5.0 expansion and integrated wireless networking.",
    dimensionsMm: { width: 244, height: 35, depth: 305 },
    power: { typicalWatts: 45 },
    compatibility: { socket: "AM5", chipsets: ["B650E"], memoryType: "DDR5", motherboardFormFactor: "ATX", interfaces: ["PCIe 5.0 x16", "M.2 PCIe 5.0", "Wi-Fi 6E"] },
    mounting: { standard: "ATX", mountingPositions: ["ATX case tray"] },
    price: [249, 289],
    aliases: ["B650E-F"],
    keywords: ["AM5", "B650E", "DDR5", "Wi-Fi 6E", "ATX"],
    importantSpecifications: ["AM5 · B650E", "4 × DDR5 DIMM", "ATX"],
  }),
  sampleComponent({
    id: "mb-msi-z790-tomahawk",
    slug: "msi-mag-z790-tomahawk-max-wifi",
    manufacturer: "MSI",
    name: "MAG Z790 Tomahawk MAX WiFi",
    category: "motherboard",
    description: "ATX LGA1700 motherboard with DDR5 support, robust power delivery and Wi-Fi 7 connectivity.",
    dimensionsMm: { width: 244, height: 35, depth: 305 },
    power: { typicalWatts: 48 },
    compatibility: { socket: "LGA1700", chipsets: ["Z790"], memoryType: "DDR5", motherboardFormFactor: "ATX", interfaces: ["PCIe 5.0 x16", "M.2 PCIe 4.0", "Wi-Fi 7"] },
    mounting: { standard: "ATX", mountingPositions: ["ATX case tray"] },
    price: [269, 309],
    aliases: ["Z790 Tomahawk"],
    keywords: ["LGA1700", "Z790", "DDR5", "Wi-Fi 7", "ATX"],
    importantSpecifications: ["LGA1700 · Z790", "4 × DDR5 DIMM", "ATX"],
  }),
  sampleComponent({
    id: "mb-gigabyte-b650-aorus-elite",
    slug: "gigabyte-b650-aorus-elite-ax",
    manufacturer: "Gigabyte",
    name: "B650 AORUS Elite AX",
    category: "motherboard",
    description: "Mainstream AM5 ATX board with DDR5 memory, multiple M.2 slots and integrated Wi-Fi.",
    dimensionsMm: { width: 244, height: 35, depth: 305 },
    power: { typicalWatts: 42 },
    compatibility: { socket: "AM5", chipsets: ["B650"], memoryType: "DDR5", motherboardFormFactor: "ATX", interfaces: ["PCIe 4.0 x16", "M.2 PCIe 5.0", "Wi-Fi 6E"] },
    mounting: { standard: "ATX", mountingPositions: ["ATX case tray"] },
    price: [199, 239],
    aliases: ["B650 AORUS Elite"],
    keywords: ["AM5", "B650", "DDR5", "ATX"],
    importantSpecifications: ["AM5 · B650", "4 × DDR5 DIMM", "ATX"],
  }),

  sampleComponent({
    id: "ram-corsair-vengeance-32-6000",
    slug: "corsair-vengeance-32gb-ddr5-6000-cl30",
    manufacturer: "Corsair",
    name: "Vengeance 32GB DDR5-6000 CL30",
    category: "memory",
    description: "Low-profile dual-channel DDR5 memory kit tuned for fast mainstream gaming systems.",
    dimensionsMm: { width: 7, height: 35, depth: 135 },
    power: { typicalWatts: 8 },
    compatibility: { memoryType: "DDR5", interfaces: ["288-pin DIMM"] },
    mounting: { standard: "DDR5 DIMM", mountingPositions: ["Motherboard DIMM slots"] },
    price: [99, 119],
    aliases: ["CMK32GX5M2B6000Z30"],
    keywords: ["DDR5", "6000 MT/s", "CL30", "32GB", "2x16GB"],
    importantSpecifications: ["32 GB · 2 × 16 GB", "DDR5-6000", "CL30"],
  }),
  sampleComponent({
    id: "ram-gskill-trident-32-6000",
    slug: "gskill-trident-z5-neo-rgb-32gb-6000-cl30",
    manufacturer: "G.Skill",
    name: "Trident Z5 Neo RGB 32GB DDR5-6000 CL30",
    category: "memory",
    description: "AMD EXPO-oriented DDR5 kit with low latency and an illuminated aluminum heat spreader.",
    dimensionsMm: { width: 8, height: 44, depth: 133 },
    power: { typicalWatts: 9 },
    compatibility: { memoryType: "DDR5", interfaces: ["288-pin DIMM"] },
    mounting: { standard: "DDR5 DIMM", mountingPositions: ["Motherboard DIMM slots"] },
    price: [109, 129],
    aliases: ["Trident Z5 Neo", "EXPO memory"],
    keywords: ["DDR5", "6000 MT/s", "CL30", "AMD EXPO", "RGB"],
    importantSpecifications: ["32 GB · 2 × 16 GB", "DDR5-6000", "CL30 · AMD EXPO"],
  }),
  sampleComponent({
    id: "ram-kingston-fury-64-6000",
    slug: "kingston-fury-beast-64gb-ddr5-6000-cl36",
    manufacturer: "Kingston",
    name: "FURY Beast 64GB DDR5-6000 CL36",
    category: "memory",
    description: "High-capacity dual-module DDR5 memory kit for content creation and demanding multitasking.",
    dimensionsMm: { width: 7, height: 35, depth: 133 },
    power: { typicalWatts: 10 },
    compatibility: { memoryType: "DDR5", interfaces: ["288-pin DIMM"] },
    mounting: { standard: "DDR5 DIMM", mountingPositions: ["Motherboard DIMM slots"] },
    price: [179, 209],
    aliases: ["FURY Beast 64GB"],
    keywords: ["DDR5", "6000 MT/s", "CL36", "64GB", "2x32GB"],
    importantSpecifications: ["64 GB · 2 × 32 GB", "DDR5-6000", "CL36"],
  }),

  sampleComponent({
    id: "case-fractal-north",
    slug: "fractal-design-north",
    manufacturer: "Fractal Design",
    name: "North",
    category: "case",
    description: "Airflow-focused mid-tower case with a wood-slat front and flexible internal layout.",
    dimensionsMm: { width: 215, height: 469, depth: 447 },
    compatibility: { caseType: "Mid Tower", supportedMotherboardFormFactors: ["ATX", "Micro-ATX", "Mini-ITX"], maxGpuLengthMm: 355 },
    mounting: { standard: "ATX mid-tower", mountingPositions: ["Front radiator", "Top radiator", "Rear fan"] },
    price: [139, 159],
    aliases: ["Fractal North"],
    keywords: ["ATX", "mid tower", "airflow", "wood front"],
    importantSpecifications: ["ATX mid-tower", "355 mm GPU clearance", "Front: up to 360 mm radiator"],
  }),
  sampleComponent({
    id: "case-nzxt-h7-flow",
    slug: "nzxt-h7-flow-2024",
    manufacturer: "NZXT",
    name: "H7 Flow",
    category: "case",
    description: "Spacious airflow-oriented mid-tower with simple cable routing and broad cooling support.",
    dimensionsMm: { width: 244, height: 468, depth: 544 },
    compatibility: { caseType: "Mid Tower", supportedMotherboardFormFactors: ["E-ATX", "ATX", "Micro-ATX", "Mini-ITX"], maxGpuLengthMm: 410 },
    mounting: { standard: "ATX mid-tower", mountingPositions: ["Front radiator", "Top radiator", "Rear fan"] },
    price: [129, 149],
    aliases: ["H7 Flow 2024"],
    keywords: ["ATX", "E-ATX", "mid tower", "airflow"],
    importantSpecifications: ["E-ATX / ATX support", "410 mm GPU clearance", "Dual 360 mm radiator support"],
  }),
  sampleComponent({
    id: "case-corsair-4000d",
    slug: "corsair-4000d-airflow",
    manufacturer: "Corsair",
    name: "4000D Airflow",
    category: "case",
    description: "Compact ATX mid-tower with a high-airflow front panel and dedicated cable channel.",
    dimensionsMm: { width: 230, height: 466, depth: 453 },
    compatibility: { caseType: "Mid Tower", supportedMotherboardFormFactors: ["ATX", "Micro-ATX", "Mini-ITX"], maxGpuLengthMm: 360 },
    mounting: { standard: "ATX mid-tower", mountingPositions: ["Front radiator", "Top radiator", "Rear fan"] },
    price: [94, 119],
    aliases: ["4000D"],
    keywords: ["ATX", "mid tower", "airflow", "cable management"],
    importantSpecifications: ["ATX mid-tower", "360 mm GPU clearance", "Front: up to 360 mm radiator"],
  }),
  sampleComponent({
    id: "case-corsair-7000d",
    slug: "corsair-7000d-airflow",
    manufacturer: "Corsair",
    name: "7000D Airflow",
    category: "case",
    description: "Full-tower airflow chassis with expansive radiator support and room for enthusiast hardware.",
    dimensionsMm: { width: 248, height: 600, depth: 550 },
    compatibility: { caseType: "Full Tower", supportedMotherboardFormFactors: ["E-ATX", "ATX", "Micro-ATX", "Mini-ITX"], maxGpuLengthMm: 330 },
    mounting: { standard: "ATX full-tower", mountingPositions: ["Front radiator", "Top radiator", "Side radiator", "Rear fan"] },
    price: [249, 289],
    aliases: ["7000D"],
    keywords: ["E-ATX", "full tower", "airflow", "480mm radiator"],
    importantSpecifications: ["E-ATX full-tower", "330 mm GPU clearance", "Up to 480 mm radiator"],
  }),
  sampleComponent({
    id: "case-asus-ap201",
    slug: "asus-prime-ap201",
    manufacturer: "ASUS",
    name: "Prime AP201",
    category: "case",
    description: "Compact mesh Micro-ATX case with unusually broad cooling and full-size component support.",
    dimensionsMm: { width: 205, height: 350, depth: 460 },
    compatibility: { caseType: "Micro Tower", supportedMotherboardFormFactors: ["Micro-ATX", "Mini-ITX"], maxGpuLengthMm: 338 },
    mounting: { standard: "Micro-ATX tower", mountingPositions: ["Top radiator", "Rear fan", "Bottom fans"] },
    price: [79, 99],
    aliases: ["AP201"],
    keywords: ["Micro-ATX", "micro tower", "mesh", "compact"],
    importantSpecifications: ["Micro-ATX tower", "338 mm GPU clearance", "Top: up to 360 mm radiator"],
  }),
  sampleComponent({
    id: "case-coolermaster-nr200p-v3",
    slug: "cooler-master-nr200p-v3",
    manufacturer: "Cooler Master",
    name: "NR200P V3",
    category: "case",
    description: "Small-form-factor Mini-ITX chassis designed for powerful vertical-GPU builds.",
    dimensionsMm: { width: 185, height: 292, depth: 378.2 },
    compatibility: { caseType: "Small Form Factor", supportedMotherboardFormFactors: ["Mini-ITX"], maxGpuLengthMm: 361.5 },
    mounting: { standard: "Mini-ITX SFF", mountingPositions: ["Top radiator", "Bottom fan", "Vertical GPU"] },
    price: [169, 199],
    aliases: ["NR200P"],
    keywords: ["Mini-ITX", "SFF", "small form factor", "vertical GPU"],
    importantSpecifications: ["18.6 L Mini-ITX", "361.5 mm GPU clearance", "Top: up to 280 mm radiator"],
  }),

  sampleComponent({
    id: "psu-corsair-rm850x-shift",
    slug: "corsair-rm850x-shift",
    manufacturer: "Corsair",
    name: "RM850x SHIFT",
    category: "power-supply",
    description: "Fully modular 850-watt ATX power supply with side-mounted connectors and high efficiency.",
    dimensionsMm: { width: 150, height: 86, depth: 160 },
    power: { maxWatts: 850 },
    compatibility: { capacityWatts: 850, powerConnectors: ["24-pin ATX", "2 × EPS", "12V-2x6", "PCIe"] },
    mounting: { standard: "ATX PSU" },
    price: [149, 179],
    aliases: ["RM850x Shift"],
    keywords: ["850W", "ATX 3.0", "fully modular", "80 Plus Gold"],
    importantSpecifications: ["850 W", "ATX 3.0 · fully modular", "80 Plus Gold"],
  }),
  sampleComponent({
    id: "psu-seasonic-focus-gx750",
    slug: "seasonic-focus-gx-750",
    manufacturer: "Seasonic",
    name: "FOCUS GX-750",
    category: "power-supply",
    description: "Compact fully modular 750-watt unit designed for quiet mainstream performance builds.",
    dimensionsMm: { width: 150, height: 86, depth: 140 },
    power: { maxWatts: 750 },
    compatibility: { capacityWatts: 750, powerConnectors: ["24-pin ATX", "2 × EPS", "PCIe"] },
    mounting: { standard: "ATX PSU" },
    price: [119, 149],
    aliases: ["Focus GX 750"],
    keywords: ["750W", "fully modular", "80 Plus Gold", "compact"],
    importantSpecifications: ["750 W", "Fully modular", "80 Plus Gold"],
  }),
  sampleComponent({
    id: "psu-bequiet-pure-power-1000",
    slug: "be-quiet-pure-power-12-m-1000w",
    manufacturer: "be quiet!",
    name: "Pure Power 12 M 1000W",
    category: "power-supply",
    description: "High-capacity modular ATX 3.0 power supply for enthusiast GPUs and quiet operation.",
    dimensionsMm: { width: 150, height: 86, depth: 160 },
    power: { maxWatts: 1000 },
    compatibility: { capacityWatts: 1000, powerConnectors: ["24-pin ATX", "2 × EPS", "12VHPWR", "PCIe"] },
    mounting: { standard: "ATX PSU" },
    price: [169, 199],
    aliases: ["Pure Power 12 M"],
    keywords: ["1000W", "ATX 3.0", "modular", "80 Plus Gold"],
    importantSpecifications: ["1000 W", "ATX 3.0 · modular", "80 Plus Gold"],
  }),

  sampleComponent({
    id: "cooler-noctua-nhd15-g2",
    slug: "noctua-nh-d15-g2",
    manufacturer: "Noctua",
    name: "NH-D15 G2",
    category: "cpu-cooler",
    description: "Dual-tower flagship air cooler with two 140 mm-class fans and broad socket support.",
    dimensionsMm: { width: 150, height: 168, depth: 152 },
    power: { typicalWatts: 4 },
    compatibility: { supportedSockets: ["AM5", "AM4", "LGA1700", "LGA1851"] },
    mounting: { standard: "Multi-socket CPU cooler", fanSizeMm: 140, mountingPositions: ["CPU socket"] },
    price: [139, 159],
    aliases: ["D15 G2"],
    keywords: ["air cooler", "dual tower", "140mm", "AM5", "LGA1700"],
    importantSpecifications: ["Dual-tower heatsink", "2 × 140 mm-class fans", "168 mm height"],
  }),
  sampleComponent({
    id: "cooler-thermalright-pa120se",
    slug: "thermalright-peerless-assassin-120-se",
    manufacturer: "Thermalright",
    name: "Peerless Assassin 120 SE",
    category: "cpu-cooler",
    description: "Value-oriented dual-tower air cooler with two 120 mm fans and six heat pipes.",
    dimensionsMm: { width: 125, height: 155, depth: 135 },
    power: { typicalWatts: 3.6 },
    compatibility: { supportedSockets: ["AM5", "AM4", "LGA1700", "LGA1200"] },
    mounting: { standard: "Multi-socket CPU cooler", fanSizeMm: 120, mountingPositions: ["CPU socket"] },
    price: [34, 49],
    aliases: ["PA120 SE"],
    keywords: ["air cooler", "dual tower", "120mm", "six heat pipes"],
    importantSpecifications: ["Dual-tower heatsink", "2 × 120 mm fans", "155 mm height"],
  }),

  sampleComponent({
    id: "aio-arctic-liquid-freezer-iii-360",
    slug: "arctic-liquid-freezer-iii-360",
    manufacturer: "ARCTIC",
    name: "Liquid Freezer III 360",
    category: "aio",
    description: "High-capacity 360 mm all-in-one liquid cooler with three PWM radiator fans.",
    dimensionsMm: { width: 120, height: 65.5, depth: 398 },
    power: { typicalWatts: 8.5 },
    compatibility: { supportedSockets: ["AM5", "AM4", "LGA1700", "LGA1851"] },
    mounting: { standard: "360 mm AIO", radiatorSizeMm: 360, fanSizeMm: 120, mountingPositions: ["Case 360 mm radiator mount"] },
    price: [129, 149],
    aliases: ["Liquid Freezer 3"],
    keywords: ["AIO", "liquid cooler", "360mm", "AM5", "LGA1700"],
    importantSpecifications: ["360 mm radiator", "3 × 120 mm PWM fans", "AM5 / LGA1700"],
  }),

  sampleComponent({
    id: "ssd-samsung-990pro-2tb",
    slug: "samsung-990-pro-2tb",
    manufacturer: "Samsung",
    name: "990 PRO 2TB",
    category: "storage",
    description: "High-performance PCIe 4.0 NVMe solid-state drive in the M.2 2280 form factor.",
    dimensionsMm: { width: 22, height: 2.3, depth: 80 },
    power: { typicalWatts: 5.5, maxWatts: 8.5 },
    compatibility: { interfaces: ["PCIe 4.0 x4", "NVMe 2.0"] },
    mounting: { standard: "M.2", driveFormFactor: "M.2 2280", mountingPositions: ["Motherboard M.2 slot"] },
    price: [149, 179],
    aliases: ["990 Pro"],
    keywords: ["NVMe", "PCIe 4.0", "M.2 2280", "2TB"],
    importantSpecifications: ["2 TB", "PCIe 4.0 ×4 NVMe", "Up to 7,450 MB/s read"],
  }),
  sampleComponent({
    id: "ssd-wd-sn850x-2tb",
    slug: "wd-black-sn850x-2tb",
    manufacturer: "Western Digital",
    name: "WD_BLACK SN850X 2TB",
    category: "storage",
    description: "Gaming-focused PCIe 4.0 NVMe drive with high sequential throughput and M.2 mounting.",
    dimensionsMm: { width: 22, height: 2.4, depth: 80 },
    power: { typicalWatts: 5, maxWatts: 7.5 },
    compatibility: { interfaces: ["PCIe 4.0 x4", "NVMe"] },
    mounting: { standard: "M.2", driveFormFactor: "M.2 2280", mountingPositions: ["Motherboard M.2 slot"] },
    price: [139, 169],
    aliases: ["SN850X"],
    keywords: ["NVMe", "PCIe 4.0", "M.2 2280", "2TB", "gaming"],
    importantSpecifications: ["2 TB", "PCIe 4.0 ×4 NVMe", "Up to 7,300 MB/s read"],
  }),

  sampleComponent({
    id: "fan-noctua-a12x25",
    slug: "noctua-nf-a12x25-pwm",
    manufacturer: "Noctua",
    name: "NF-A12x25 PWM",
    category: "case-fan",
    description: "Premium 120 mm PWM fan engineered for balanced airflow, pressure and low noise.",
    dimensionsMm: { width: 120, height: 25, depth: 120 },
    power: { typicalWatts: 1.68 },
    compatibility: { interfaces: ["4-pin PWM"] },
    mounting: { standard: "120 mm fan", fanSizeMm: 120, mountingPositions: ["Case fan mount", "Radiator"] },
    price: [29, 35],
    aliases: ["A12x25"],
    keywords: ["120mm", "PWM", "case fan", "radiator fan", "quiet"],
    importantSpecifications: ["120 × 25 mm", "450–2000 RPM", "4-pin PWM"],
  }),
  sampleComponent({
    id: "fan-arctic-p12-pst-5",
    slug: "arctic-p12-pwm-pst-five-pack",
    manufacturer: "ARCTIC",
    name: "P12 PWM PST 5-Pack",
    category: "case-fan",
    description: "Value five-pack of pressure-optimized 120 mm PWM fans with daisy-chain control.",
    dimensionsMm: { width: 120, height: 25, depth: 120 },
    power: { typicalWatts: 1.2 },
    compatibility: { interfaces: ["4-pin PWM", "PST daisy-chain"] },
    mounting: { standard: "120 mm fan", fanSizeMm: 120, mountingPositions: ["Case fan mount", "Radiator"] },
    price: [34, 44],
    aliases: ["P12 PST 5 pack"],
    keywords: ["120mm", "PWM", "case fan", "five pack", "daisy chain"],
    importantSpecifications: ["5 × 120 mm fans", "200–1800 RPM", "PWM Sharing Technology"],
  }),
  sampleComponent({
    id: "cable-cablemod-pro-modmesh-12vhpwr",
    slug: "cablemod-pro-modmesh-12vhpwr-extension-kit",
    manufacturer: "CableMod",
    name: "Pro ModMesh 12VHPWR Extension Kit",
    category: "cable",
    description: "Sleeved power-supply extension set for clean cable routing and modern GPU power delivery.",
    dimensionsMm: { width: 35, height: 18, depth: 450 },
    compatibility: { interfaces: ["24-pin ATX", "EPS", "12VHPWR"] },
    mounting: { standard: "PSU cable extension", mountingPositions: ["Motherboard power", "CPU power", "GPU power"] },
    price: [49, 69],
    aliases: ["ModMesh extension kit"],
    keywords: ["cable extensions", "12VHPWR", "sleeved", "ATX", "GPU cable"],
    importantSpecifications: ["12VHPWR GPU extension", "Sleeved ModMesh cable", "ATX / EPS extensions"],
  }),
];

type SourcedProduct = {
  id: string;
  manufacturer: string;
  name: string;
  specs: Record<string, unknown>;
  sourceUrl: string;
};

function numberOr(value: unknown, fallback: number): number {
  return typeof value === "number" && value > 0 ? value : fallback;
}

function stringOr(value: unknown, fallback: string): string {
  return typeof value === "string" && value.length > 0 ? value : fallback;
}

const makerNames: Record<string, string> = {
  asus: "ASUS", asrock: "ASRock", gigabyte: "Gigabyte", deepcool: "DeepCool",
  montech: "Montech", silverstone: "SilverStone", seasonic: "Seasonic",
  "g.skill": "G.Skill", corsair: "Corsair", "cooler master": "Cooler Master",
};

function sourcedComponent(category: PcComponentInput["category"], row: SourcedProduct): PcComponentInput {
  const s = row.specs;
  const manufacturer = makerNames[row.manufacturer.toLowerCase()] ?? row.manufacturer;
  const sourceDimensions = s.dimensionsMm as Record<string, unknown> | undefined;
  const dimensionsEstimated = !sourceDimensions || !["width", "height", "depth"].every(key => typeof sourceDimensions[key] === "number" && sourceDimensions[key] > 0);
  const defaults: Record<PcComponentInput["category"], [number, number, number]> = {
    case: [245, 480, 460], motherboard: [305, 305, 35], cpu: [40, 6, 40],
    gpu: [120, 55, 300], memory: [135, 40, 8], storage: [22, 2, 80],
    "power-supply": [150, 86, 160], "cpu-cooler": [125, 155, 110],
    aio: [120, 32, 360], "case-fan": [120, 25, 120], cable: [25, 16, 450],
    "rgb-lighting": [450, 10, 4], monitor: [610, 470, 250],
  };
  const [width, height, depth] = defaults[category];
  const formFactor = stringOr(s.formFactor, "ATX");
  const motherboardFormFactor = formFactor === "MATX" ? "Micro-ATX" : formFactor === "MINI_ITX" ? "Mini-ITX" : formFactor === "EATX" ? "E-ATX" : "ATX";
  const supportedForms = Array.isArray(s.supportedMotherboardFormFactors)
    ? s.supportedMotherboardFormFactors.map(value => value === "MATX" ? "Micro-ATX" : value === "MINI_ITX" ? "Mini-ITX" : value === "EATX" ? "E-ATX" : value)
      .filter((value): value is "E-ATX" | "ATX" | "Micro-ATX" | "Mini-ITX" => ["E-ATX", "ATX", "Micro-ATX", "Mini-ITX"].includes(String(value)))
    : [];
  const socket = stringOr(s.socket, "");
  const memoryType = s.type === "DDR4" || s.type === "DDR5" ? s.type : null;
  const gpuLength = numberOr(s.lengthMm, 300);
  const size = numberOr(s.sizeMm, 120);
  const radiator = numberOr(s.radiatorSizeMm, 240);
  const watts = numberOr(s.wattage, 750);
  const tdp = numberOr(s.tdpWatts, 0);
  const capacityGb = numberOr(s.capacityBytes, 0) / 1e9;
  const memoryGb = numberOr(s.moduleCapacityBytes, 0) * numberOr(s.modules, 1) / 2 ** 30;
  const spec = category === "cpu" ? [socket, s.cores ? `${s.cores} cores` : null, tdp ? `${tdp} W TDP` : null].filter(Boolean).join(" · ")
    : category === "gpu" ? [stringOr(s.chipset, "Graphics card"), s.vramBytes ? `${Math.round(numberOr(s.vramBytes, 0) / 2 ** 30)} GB VRAM` : null].filter(Boolean).join(" · ")
    : category === "motherboard" ? `${motherboardFormFactor} · ${socket} · ${stringOr(s.chipset, "chipset")}`
    : category === "memory" ? `${Math.round(memoryGb)} GB · ${memoryType} · ${numberOr(s.speedMt, 0)} MT/s`
    : category === "storage" ? `${capacityGb / 1000 >= 1 ? `${capacityGb / 1000} TB` : `${capacityGb} GB`} · PCIe ${numberOr(s.pcieGeneration, 4)} NVMe`
    : category === "power-supply" ? `${watts} W · ${stringOr(s.efficiencyRating, "efficiency unspecified")}`
    : category === "case" ? `${stringOr(s.sidePanel, "Clear side")} · ${supportedForms.join(" / ") || "Motherboard fit unverified"}`
    : category === "cpu-cooler" ? `${numberOr(s.heightMm, 155)} mm tall · air cooling`
    : category === "aio" ? `${radiator} mm radiator · liquid cooling`
    : `${size} mm · ${numberOr(s.quantity, 1)} fan${numberOr(s.quantity, 1) > 1 ? "s" : ""}`;
  // Development-only price bands; these are not scraped retail prices or live Amazon offers.
  const priceBase: Record<PcComponentInput["category"], number> = {
    case: 110, motherboard: 170, cpu: 220, gpu: 520, memory: 105,
    storage: 100, "power-supply": 115, "cpu-cooler": 55, aio: 135,
    "case-fan": 25, cable: 35, "rgb-lighting": 30, monitor: 500,
  };
  const price = category === "power-supply" ? Math.round(watts * 0.16)
    : category === "storage" ? Math.round(Math.max(50, capacityGb * 0.08))
    : category === "gpu" ? Math.round(350 + tdp * 0.55)
    : priceBase[category];
  const slug = `sourced-${row.id.replace(/^buildcores-/, "")}`;
  return sampleComponent({
    id: row.id, slug, manufacturer,
    name: row.name.replace(new RegExp(`^${row.manufacturer.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s+`, "i"), ""),
    category, sourceUrl: row.sourceUrl, dimensionsEstimated,
    description: `${row.name}. Specifications are attributed to BuildCores OpenDB; the 3D preview and any missing physical measurements are illustrative.`,
    dimensionsMm: {
      width: numberOr(sourceDimensions?.width, category === "case-fan" ? size : width),
      height: numberOr(sourceDimensions?.height, height),
      depth: numberOr(sourceDimensions?.depth, category === "gpu" ? gpuLength : category === "power-supply" ? numberOr(s.lengthMm, depth) : category === "aio" ? radiator : category === "case-fan" ? size : depth),
    },
    power: { tdpWatts: tdp || null, typicalWatts: category === "case-fan" ? 2 : null },
    compatibility: {
      socket: socket || null,
      supportedSockets: Array.isArray(s.supportedSockets) ? s.supportedSockets as string[] : [],
      memoryType,
      supportedMemoryTypes: category === "motherboard" && (s.memoryType === "DDR4" || s.memoryType === "DDR5") ? [s.memoryType] : [],
      motherboardFormFactor: category === "motherboard" ? motherboardFormFactor : null,
      supportedMotherboardFormFactors: supportedForms,
      caseType: category === "case" ? (/full[- ]tower/i.test(row.name) ? "Full Tower" : /mini[- ]itx|mini tower/i.test(row.name) ? "Small Form Factor" : "Mid Tower") : null,
      gpuLengthMm: category === "gpu" ? gpuLength : null,
      maxGpuLengthMm: category === "case" ? numberOr(s.maxGpuLengthMm, 0) || null : null,
      capacityWatts: category === "power-supply" ? watts : null,
      interfaces: category === "storage" ? [`PCIe ${numberOr(s.pcieGeneration, 4)} x4`, "NVMe"] : [],
    },
    mounting: {
      standard: category === "aio" ? `${radiator} mm AIO` : category === "case-fan" ? `${size} mm fan` : category === "storage" ? "M.2" : null,
      radiatorSizeMm: category === "aio" ? radiator : null,
      fanSizeMm: category === "case-fan" ? size : null,
      driveFormFactor: category === "storage" ? "M.2 2280" : null,
      slotWidth: category === "gpu" ? numberOr(s.slotWidth, 0) || null : null,
    },
    price: [price, Math.round(price * 1.24)],
    keywords: [category, spec, stringOr(s.chipset, ""), socket].filter(Boolean),
    importantSpecifications: [spec],
  });
}

const sourced = sourcedProducts as unknown as Record<Exclude<PcComponentInput["category"], "cable" | "rgb-lighting" | "monitor">, SourcedProduct[]>;
const sourcedComponents = Object.entries(sourced).flatMap(([category, rows]) =>
  rows.map(row => sourcedComponent(category as PcComponentInput["category"], row)));

const cableFamilies = [
  ["CableMod", "Pro ModMesh 24-pin ATX Extension"],
  ["CableMod", "Pro ModFlex 12VHPWR Extension"],
  ["CableMod", "Classic ModMesh 8-pin PCI-e Extension"],
  ["Corsair", "Premium Individually Sleeved Type 4 Cable Kit"],
  ["Lian Li", "Strimer Plus V2 24-pin ARGB"],
  ["AsiaHorse", "Sleeved Cable Extension Kit"],
] as const;
const cableFinishes = ["Black", "White", "Black / White", "Carbon", "Blue", "Red", "Purple", "Green", "Silver"];
const cableComponents = cableFamilies.flatMap(([manufacturer, family], familyIndex) =>
  cableFinishes.map((finish, finishIndex) => sampleComponent({
    id: `cable-preview-${familyIndex}-${finishIndex}`,
    slug: `cable-preview-${familyIndex}-${finishIndex}`,
    manufacturer, name: `${family} — ${finish} preview`, category: "cable",
    description: `Development color configuration for ${family}. Verify the exact retail SKU, connector, length, and finish before purchase.`,
    dimensionsMm: { width: 35, height: 18, depth: 450 }, dimensionsEstimated: true,
    compatibility: { interfaces: family.includes("12VHPWR") ? ["12VHPWR"] : family.includes("24-pin") ? ["24-pin ATX"] : ["PSU cable extension"] },
    mounting: { standard: "Cable configuration preview", mountingPositions: ["PSU cable route"] },
    price: [35 + familyIndex * 8, 55 + familyIndex * 9],
    keywords: ["cable", "extension", finish, family], importantSpecifications: [family, `${finish} finish preview`],
  })));

type MonitorSeed = {
  id: string; manufacturer: string; name: string;
  panelType: "IPS" | "OLED" | "Mini LED" | "VA LCD";
  refreshRateHz: number; resolution: [number, number]; diagonalInches: number;
  dimensions: [number, number, number]; power: number; price: [number, number];
  sourceUrl: string; curvatureMm?: number; estimated?: boolean;
};

const monitorComponents = ([
  { id: "monitor-lg-27gr83q-b", manufacturer: "LG", name: "UltraGear 27GR83Q-B", panelType: "IPS", refreshRateHz: 240, resolution: [2560, 1440], diagonalInches: 27, dimensions: [613.5, 467.7, 253.7], power: 50, price: [350, 450], sourceUrl: "https://www.lg.com/ca_en/monitors/gaming/27gr83q-b/" },
  { id: "monitor-asus-pg279qm", manufacturer: "ASUS", name: "ROG Swift PG279QM", panelType: "IPS", refreshRateHz: 240, resolution: [2560, 1440], diagonalInches: 27, dimensions: [614, 508, 255], power: 42, price: [600, 780], sourceUrl: "https://rog.asus.com/monitors/27-to-31-5-inches/rog-swift-pg279qm-model/spec/" },
  { id: "monitor-lg-27gs95qe-b", manufacturer: "LG", name: "UltraGear 27GS95QE-B", panelType: "OLED", refreshRateHz: 240, resolution: [2560, 1440], diagonalInches: 26.5, dimensions: [604.4, 464.4, 258], power: 45, price: [650, 850], sourceUrl: "https://www.lg.com/uk/monitors/gaming/27gs95qe-b/" },
  { id: "monitor-samsung-neo-g8", manufacturer: "Samsung", name: "Odyssey Neo G8 LS32BG852NNXGO", panelType: "Mini LED", refreshRateHz: 240, resolution: [3840, 2160], diagonalInches: 32, dimensions: [713, 606, 311], power: 85, price: [750, 1050], sourceUrl: "https://www.samsung.com/us/monitors/gaming/32-inch-odyssey-neo-g8-g85nb-240hz-1ms-curved-uhd-4k-sku-ls32bg852nnxgo/", curvatureMm: 1000, estimated: true },
  { id: "monitor-samsung-g7", manufacturer: "Samsung", name: "Odyssey G7 LC27G75TQSWXXL", panelType: "VA LCD", refreshRateHz: 240, resolution: [2560, 1440], diagonalInches: 26.9, dimensions: [614.6, 576, 305.9], power: 55, price: [420, 580], sourceUrl: "https://www.samsung.com/in/business/monitors/gaming/odyssey-g7-curved-lc27g75tqswxxl/", curvatureMm: 1000 },
] as MonitorSeed[]).map(item => sampleComponent({
  id: item.id, slug: item.id, manufacturer: item.manufacturer, name: item.name,
  category: "monitor", sourceUrl: item.sourceUrl, dimensionsEstimated: item.estimated ?? false,
  description: `${item.name} ${item.diagonalInches}-inch ${item.panelType} display. Exterior is an illustrative procedural preview; refresh rate and panel specifications are attributed to the manufacturer.`,
  dimensionsMm: { width: item.dimensions[0], height: item.dimensions[1], depth: item.dimensions[2] },
  power: { typicalWatts: item.power },
  display: { panelType: item.panelType, refreshRateHz: item.refreshRateHz, resolutionWidthPx: item.resolution[0], resolutionHeightPx: item.resolution[1], diagonalInches: item.diagonalInches, curvatureMm: item.curvatureMm ?? null },
  mounting: { standard: "Desktop stand / VESA", mountingPositions: ["Desk", "VESA mount"] },
  price: item.price, keywords: ["monitor", item.panelType, "display", `${item.refreshRateHz}Hz`, `${item.refreshRateHz}Hz ${item.panelType}`, `${item.diagonalInches} inch`],
  importantSpecifications: [`${item.diagonalInches}″ ${item.panelType} · ${item.resolution[0]}×${item.resolution[1]} · ${item.refreshRateHz} Hz`],
})) as PcComponentInput[];

const lightingComponents = [
  { id: "rgb-phanteks-neon-550", manufacturer: "Phanteks", name: "NEON Digital-RGB LED Strip 550mm", length: 550, price: 25, sourceUrl: "https://phanteks.com/product/neon-digital-rgb-led-strips/" },
  { id: "rgb-nzxt-hue2-300", manufacturer: "NZXT", name: "HUE 2 RGB LED Strip 300mm", length: 300, price: 22, sourceUrl: "https://support.nzxt.com/hc/en-us/articles/23374204635291-Is-my-NZXT-Device-Compatible-with-NZXT-CAM" },
  { id: "rgb-corsair-ls100-450", manufacturer: "Corsair", name: "iCUE LS100 450mm Expansion Strips", length: 450, price: 42, sourceUrl: "https://www.corsair.com/ww/en/p/ambient-lights/cd-9010001-ww-ll/icue-ls100-smart-lighting-strip-expansion-kit-450mm-cd-9010001-ww-ll" },
].map(item => sampleComponent({
  id: item.id, slug: item.id, manufacturer: item.manufacturer, name: item.name,
  category: "rgb-lighting", sourceUrl: item.sourceUrl, dimensionsEstimated: true,
  description: `${item.name} lighting accessory. Placement in the open case is illustrative; controller and connector requirements must be checked against the retail kit.`,
  dimensionsMm: { width: item.length, height: 10, depth: 4 }, power: { typicalWatts: 5 },
  mounting: { standard: "LED strip", mountingPositions: ["Case edge", "Monitor rear"] },
  price: [item.price, item.price + 15], keywords: ["RGB", "ARGB", "case lighting", "LED strip", "accessory"],
  importantSpecifications: [`${item.length} mm RGB light strip`],
}));

export const componentCatalog = pcComponentCatalogSchema.parse([...rawComponents, ...sourcedComponents, ...cableComponents, ...lightingComponents, ...monitorComponents]);

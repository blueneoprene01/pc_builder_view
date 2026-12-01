# Catalog data and visual fidelity

The 512 sourced catalog records in `data/sourced-products.json` are a selected and normalized subset of [BuildCores OpenDB](https://github.com/buildcores/buildcores-open-db) records distributed through [HowToPC](https://github.com/CodWasTaken/HowToPC) at commit `5734f1cbb767c1d267b7919eb87d7d6aaff70c0f`. The underlying hardware data remains under [ODC-By 1.0](https://opendatacommons.org/licenses/by/1-0/). Each record retains a link to its source record. `scripts/generate-sourced-catalog.mjs` documents the selection and normalization pass.

The 54 added cable entries are **development configuration previews** of named cable families and finishes. They are not confirmed individual retail SKUs. Verify connector, length, finish, and PSU pinout against the manufacturer before purchase.

All displayed prices are offline development estimates. Amazon links are product searches, not verified listings or live prices. Currency conversions are indicative. When a source lacks a dimension, the application uses an explicitly flagged illustrative measurement for the 3D preview. The 3D assembly is a brand-neutral procedural visualization and does not claim to reproduce the exact geometry, materials, or branding of every catalog product. Exact counterpart fidelity requires licensed product-specific CAD or photogrammetry assets, verified dimensions, and LODs.

## Product-specific 3D asset audit (2026-11-21)

The catalog currently has 613 entries and **zero verified, local 1:1 models**. Every `modelUrls` field remains null; `public/models` contains no product geometry. The current scene uses reusable procedural assemblies. The CPU package, socket, board, RAM slots, PCIe connector and storage mount now share explicit mounting coordinates; GPU length and fan count adapt to catalog specifications where present. These are visual previews, not digital twins.

Spot checks found model availability but no complete, reusable asset set for the roster:

- A [Sketchfab Ryzen 7 7800X3D download](https://sketchfab.com/3d-models/amd-ryzen-7-7800x3d-209c4aada00e4b1790d8d274bac98779) is CC BY, but its author notes that the height might be inaccurate. It fails the 1:1 dimensional requirement.
- A [CGTrader RTX 4070 Founders Edition model](https://www.cgtrader.com/3d-models/electronics/computer/nvidia-geforce-rtx-4070-founders-edition-gaming-video-card) is a paid model. Listing a model does not establish dimensional accuracy, a usable web license, or coverage of every GPU SKU.
- [3Dfindit manufacturer catalogs](https://www.3dfindit.com/en/cad-bim-library/manufacturer/cases/lian-li?path=lian_li) offer a possible route to case CAD, subject to per-model license and redistribution checks.
- [Sketchfab download guidance](https://sketchfab.com/developers/download-api/guidelines) requires respecting each model's license and attribution. Noncommercial or no-derivatives models are unsuitable for this product without separate permission.

Before setting a product's `modelUrls.glb`, verify the exact SKU and revision, creator and redistribution rights, dimensional scale in millimeters, axis orientation, pivot and mounting anchors, texture rights, and browser performance. Keep source attribution with the asset. Do not label a model 1:1 merely because its thumbnail resembles the product.

The five monitor entries use published panel and refresh specifications from [LG 27GR83Q-B](https://www.lg.com/ca_en/monitors/gaming/27gr83q-b/), [ASUS PG279QM](https://rog.asus.com/monitors/27-to-31-5-inches/rog-swift-pg279qm-model/spec/), [LG 27GS95QE-B](https://www.lg.com/uk/monitors/gaming/27gs95qe-b/), and [Samsung Odyssey G7](https://www.samsung.com/in/business/monitors/gaming/odyssey-g7-curved-lc27g75tqswxxl/) / [Neo G8](https://www.samsung.com/us/monitors/gaming/32-inch-odyssey-neo-g8-g85nb-240hz-1ms-curved-uhd-4k-sku-ls32bg852nnxgo/). The Neo G8 stand envelope is flagged indicative. The monitor 3D exterior and powered-on screen are procedural presentations, not manufacturer CAD or a literal operating system. The three RGB accessory entries are similarly visual previews; [Corsair's LS100 expansion](https://www.corsair.com/ww/en/p/ambient-lights/cd-9010001-ww-ll/icue-ls100-smart-lighting-strip-expansion-kit-450mm-cd-9010001-ww-ll) needs a separate starter kit/controller, so installation is not a compatibility guarantee.

## Finished-build visualization (2026-12-01)

The showcase adds live simulated fan and RGB effects, detailed generic chassis hardware, and a device-size-aware PNG export (3840 × 2160 when WebGL limits permit). It is a visual simulation of a powered rig, not an electrical or thermal simulation. RGB controllers, header pinouts, and physical cabling are not yet verified per selected SKU. The additional geometry and markings remain procedural and are not licensed 1:1 product replicas.


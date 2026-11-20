# Catalog data and visual fidelity

The 512 sourced catalog records in `data/sourced-products.json` are a selected and normalized subset of [BuildCores OpenDB](https://github.com/buildcores/buildcores-open-db) records distributed through [HowToPC](https://github.com/CodWasTaken/HowToPC) at commit `5734f1cbb767c1d267b7919eb87d7d6aaff70c0f`. The underlying hardware data remains under [ODC-By 1.0](https://opendatacommons.org/licenses/by/1-0/). Each record retains a link to its source record. `scripts/generate-sourced-catalog.mjs` documents the selection and normalization pass.

The 54 added cable entries are **development configuration previews** of named cable families and finishes. They are not confirmed individual retail SKUs. Verify connector, length, finish, and PSU pinout against the manufacturer before purchase.

All displayed prices are offline development estimates. Amazon links are product searches, not verified listings or live prices. Currency conversions are indicative. When a source lacks a dimension, the application uses an explicitly flagged illustrative measurement for the 3D preview. The 3D assembly is a brand-neutral procedural visualization and does not claim to reproduce the exact geometry, materials, or branding of every catalog product. Exact counterpart fidelity requires licensed product-specific CAD or photogrammetry assets, verified dimensions, and LODs.


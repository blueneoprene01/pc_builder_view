// One-time normalization of the attributed BuildCores OpenDB snapshot in HowToPC.
// Source: https://github.com/CodWasTaken/HowToPC (BuildCores records: ODC-By 1.0).
// Run with: node scripts/generate-sourced-catalog.mjs <path-to-HowToPC-checkout>
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.argv[2];
if (!root) throw new Error('Pass the HowToPC checkout path');
const sourceDir = join(root, 'packages/catalog/data/buildcores');
const existing = readFileSync('data/components.ts', 'utf8');
const targets = { case: 39, motherboard: 52, cpu: 52, gpu: 52, memory: 52, storage: 53, 'power-supply': 52, 'cpu-cooler': 53, aio: 54, 'case-fan': 53 };
const files = { case: 'case', motherboard: 'motherboard', cpu: 'cpu', gpu: 'gpu', memory: 'memory', storage: 'storage', 'power-supply': 'psu', 'cpu-cooler': 'cooler', aio: 'cooler', 'case-fan': 'fan' };
const preferred = /Corsair|Fractal|Lian Li|NZXT|Cooler Master|Phanteks|be quiet|Thermaltake|HYTE|Montech|ASUS|MSI|Gigabyte|ASRock|AMD|Intel|NVIDIA|Samsung|Western Digital|Seagate|Crucial|Kingston|G.Skill|Noctua|ARCTIC|DeepCool|Thermalright|Seasonic|SilverStone|ADATA|EVGA/i;
const caseBrands = /Corsair|Fractal|Lian Li|NZXT|Cooler Master|Phanteks|be quiet|Thermaltake|HYTE|Montech/i;
const isExisting = (row) => existing.toLowerCase().includes(row.displayName.toLowerCase().replace(`${row.manufacturer.toLowerCase()} `, '').slice(0, 16));
function quality(row, category) {
  const s = row.specs;
  const name = row.displayName;
  if (!preferred.test(row.manufacturer)) return -1;
  if (category === 'cpu' && !['AM5', 'LGA1700', 'LGA1851', 'AM4'].includes(s.socket)) return -1;
  if (category === 'motherboard' && (!['AM5', 'LGA1700', 'LGA1851', 'AM4'].includes(s.socket) || !s.formFactor)) return -1;
  if (category === 'memory' && (!['DDR4', 'DDR5'].includes(s.type) || s.formFactor !== 'DIMM' || !s.speedMt)) return -1;
  if (category === 'gpu' && (!s.lengthMm || !s.tdpWatts || !/RTX (40|50)|RX (7|9)\d{3}/i.test(name))) return -1;
  if (category === 'storage' && (s.interface !== 'NVME' || !s.capacityBytes || (s.pcieGeneration ?? 0) < 4)) return -1;
  if (category === 'power-supply' && (!s.wattage || s.wattage < 550 || s.wattage > 1600 || s.formFactor !== 'ATX')) return -1;
  if (category === 'case' && (!caseBrands.test(row.manufacturer) || !/glass|tempered|panorama|clear/i.test(`${name} ${s.sidePanel ?? ''}`))) return -1;
  if (category === 'cpu-cooler' && (s.type !== 'AIR' || !s.heightMm)) return -1;
  if (category === 'aio' && (s.type !== 'AIO' || !s.radiatorSizeMm)) return -1;
  if (category === 'case-fan' && (![120, 140].includes(s.sizeMm) || !preferred.test(row.manufacturer))) return -1;
  let score = preferred.test(row.manufacturer) ? 20 : 0;
  if (category === 'case') score += 30;
  if (/AM5|LGA1851/.test(s.socket ?? '')) score += 16;
  if (/DDR5|PCIe 5|RTX 50|RX 9\d{3}/i.test(name)) score += 10;
  if (/RGB|ARGB/i.test(name)) score += 2;
  if (/OEM|Tray|Used|Refurb/i.test(name)) score -= 15;
  if (isExisting(row)) score -= 30;
  return score;
}
const result = {};
for (const [category, target] of Object.entries(targets)) {
  const rows = JSON.parse(readFileSync(join(sourceDir, `${files[category]}.json`), 'utf8'));
  const selected = [];
  const seen = new Set();
  const candidates = rows.map(row => ({ row, score: quality(row, category) })).filter(item => item.score >= 0)
    .sort((a,b) => b.score - a.score || a.row.displayName.localeCompare(b.row.displayName));
  const byMaker = new Map();
  for (const { row } of candidates) {
    const maker = row.manufacturer.toLowerCase();
    if (!byMaker.has(maker)) byMaker.set(maker, []);
    byMaker.get(maker).push(row);
  }
  while (selected.length < target) {
    let added = false;
    for (const group of byMaker.values()) {
      while (group.length) {
        const row = group.shift();
        const key = row.displayName.toLowerCase().replace(/[^a-z0-9]/g, '');
        if (seen.has(key) || isExisting(row)) continue;
        seen.add(key);
        selected.push({ id: row.id, manufacturer: row.manufacturer, name: row.displayName, specs: row.specs, sourceUrl: row.source.url });
        added = true;
        break;
      }
      if (selected.length === target) break;
    }
    if (!added) break;
  }
  if (selected.length !== target) throw new Error(`${category}: only ${selected.length}/${target} records`);
  result[category] = selected;
}
writeFileSync('data/sourced-products.json', JSON.stringify(result));
console.log(Object.fromEntries(Object.entries(result).map(([category, rows]) => [category, rows.length])));

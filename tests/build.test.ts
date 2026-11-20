import { beforeEach, expect, it } from "vitest";
import { useBuildStore } from "@/store/use-build-store";
import { componentCatalog } from "@/data/components";

beforeEach(() => useBuildStore.setState({ components: [] }));
it("adds without duplicates, replaces the same slot, and removes", () => {
  const cpus = componentCatalog.filter(item => item.category === "cpu");
  const { addComponent, removeComponent } = useBuildStore.getState();
  addComponent(cpus[0]); addComponent(cpus[0]);
  expect(useBuildStore.getState().components).toEqual([cpus[0]]);
  addComponent(cpus[1]);
  expect(useBuildStore.getState().components).toEqual([cpus[1]]);
  removeComponent(cpus[1].id);
  expect(useBuildStore.getState().components).toEqual([]);
});
it("replaces air cooling with AIO and includes only selected prices", () => {
  const cooler = componentCatalog.find(item => item.category === "cpu-cooler")!;
  const aio = componentCatalog.find(item => item.category === "aio")!;
  const cpu = componentCatalog.find(item => item.category === "cpu")!;
  const { addComponent } = useBuildStore.getState();
  addComponent(cooler); addComponent(cpu); addComponent(aio);
  const parts = useBuildStore.getState().components;
  expect(parts).toEqual([cpu, aio]);
  expect(parts.reduce((sum, item) => sum + item.commerce.offlineEstimatedPriceMin, 0))
    .toBe(cpu.commerce.offlineEstimatedPriceMin + aio.commerce.offlineEstimatedPriceMin);
});
it("includes showcase cases from every requested manufacturer", () => {
  for (const name of ["Corsair", "Fractal Design", "Lian Li", "NZXT", "Cooler Master", "Phanteks", "be quiet!", "Thermaltake", "HYTE", "Montech"]) {
    expect(componentCatalog.some(item => item.category === "case" && item.manufacturer === name && item.search.keywords.includes("showcase"))).toBe(true);
  }
});

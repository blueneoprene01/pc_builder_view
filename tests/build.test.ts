import { beforeEach, expect, it } from "vitest";
import { useBuildStore } from "@/store/use-build-store";
import { componentCatalog } from "@/data/components";
import { getBuildReadiness } from "@/lib/compatibility/build-readiness";
import { evaluateCompatibility } from "@/lib/compatibility/evaluate-compatibility";
import { useSceneStore } from "@/store/use-scene-store";

beforeEach(() => {
  useBuildStore.setState({ components: [] });
  useSceneStore.setState({ finished: false, poweredOn: false, rgbMode: "spectrum" });
});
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

it("powers on only after the required compatible internal parts are installed", () => {
  const parts: typeof componentCatalog = [];
  for (const category of ["case", "motherboard", "cpu", "gpu", "memory", "storage", "power-supply", "cpu-cooler"]) {
    const item = componentCatalog.find(candidate => candidate.category === category && evaluateCompatibility(candidate, parts) === "compatible");
    expect(item).toBeDefined();
    parts.push(item!);
  }
  expect(getBuildReadiness(parts.slice(0, -1)).ready).toBe(false);
  expect(getBuildReadiness(parts).ready).toBe(true);
});

it("opens the finished showcase and returns to editing after a component change", () => {
  const parts: typeof componentCatalog = [];
  for (const category of ["case", "motherboard", "cpu", "gpu", "memory", "storage", "power-supply", "cpu-cooler"]) {
    parts.push(componentCatalog.find(item => item.category === category && evaluateCompatibility(item, parts) === "compatible")!);
  }
  useSceneStore.getState().finishBuild();
  expect(useSceneStore.getState().finished).toBe(false);
  useBuildStore.setState({ components: parts });
  useSceneStore.getState().finishBuild();
  expect(useSceneStore.getState()).toMatchObject({ finished: true, poweredOn: true, focusCategory: null });
  useSceneStore.getState().setRgbMode("pulse");
  expect(useSceneStore.getState().rgbMode).toBe("pulse");
  useBuildStore.getState().removeComponent(parts[2].id);
  expect(useSceneStore.getState()).toMatchObject({ finished: false, poweredOn: false });
});

"use client";

import { useEffect, useState } from "react";
import { useBuildStore } from "@/store/use-build-store";
import { useSceneStore } from "@/store/use-scene-store";
import { getBuildReadiness } from "@/lib/compatibility/build-readiness";
import { componentCategoryLabels } from "@/types/components";

export function AssemblyStatus() {
  const components = useBuildStore(state => state.components);
  const lastAction = useBuildStore(state => state.lastAction);
  const remove = useBuildStore(state => state.removeComponent);
  const focused = useSceneStore(state => state.focusCategory);
  const inspect = useSceneStore(state => state.inspect);
  const poweredOn = useSceneStore(state => state.poweredOn);
  const togglePower = useSceneStore(state => state.togglePower);
  const finishBuild = useSceneStore(state => state.finishBuild);
  const readiness = getBuildReadiness(components);
  const [captureStatus, setCaptureStatus] = useState("");
  useEffect(() => {
    const result = (event: Event) => setCaptureStatus((event as CustomEvent<string>).detail);
    window.addEventListener("capture-result", result);
    return () => window.removeEventListener("capture-result", result);
  }, []);
  return <section className="assembly-status" aria-label="Installed components">
    <p className="text-sm font-semibold">Open-side assembly</p>
    <p className="mt-1 text-xs text-white/50">Illustrative models · one selection per category</p>
    <p className="mt-2 text-xs text-white/70" role="status">{lastAction}</p>
    {components.length > 0 ? <details className="mt-3">
      <summary className="text-sm cursor-pointer">{components.length} installed components</summary>
      <ul className="installed-list">{components.map(item => <li key={item.id}>
        <span>{item.manufacturer} {item.name}</span>
        <button type="button" onClick={() => inspect(item.category)} aria-label={`Inspect ${item.name}`}>Inspect</button>
        <button type="button" onClick={() => remove(item.id)} aria-label={`Remove installed ${item.name}`}>Remove</button>
      </li>)}</ul>
    </details> : null}
    {focused ? <button type="button" className="part-add-button" onClick={() => inspect(null)}>Back to full build</button> : null}
    <button type="button" className="part-add-button" disabled={!readiness.ready} onClick={togglePower}
      aria-label={poweredOn && readiness.ready ? "Power off PC preview" : "Power on PC preview"}>
      {poweredOn && readiness.ready ? "● PC running · Power off" : "Power on PC preview"}
    </button>
    {!readiness.ready ? <p className="mt-1 text-[0.6875rem] text-white/45">Add {readiness.missing.slice(0, 3).map(item => componentCategoryLabels[item]).join(", ")}{readiness.missing.length > 3 ? "…" : ""}{readiness.conflicts.length ? " and resolve conflicts" : ""} to power on.</p> : null}
    <button type="button" className="part-add-button finish-build-button" disabled={!readiness.ready}
      onClick={() => {
        inspect(null);
        finishBuild();
      }}>Finish build · View live showcase</button>
    <button type="button" className="part-add-button" onClick={() => {
      setCaptureStatus("Preparing high-resolution image…");
      window.dispatchEvent(new Event("capture-build"));
    }}>Download high-res render</button>
    <span className="text-xs text-white/60" role="status">{captureStatus}</span>
  </section>;
}

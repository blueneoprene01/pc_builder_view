"use client";

import { useEffect, useState } from "react";
import { useBuildStore } from "@/store/use-build-store";

export function AssemblyStatus() {
  const components = useBuildStore(state => state.components);
  const lastAction = useBuildStore(state => state.lastAction);
  const remove = useBuildStore(state => state.removeComponent);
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
        <button type="button" onClick={() => remove(item.id)} aria-label={`Remove installed ${item.name}`}>Remove</button>
      </li>)}</ul>
    </details> : null}
    <button type="button" className="part-add-button" onClick={() => {
      setCaptureStatus("Preparing 3840 × 2160 image…");
      window.dispatchEvent(new Event("capture-build"));
    }}>Download 4K render</button>
    <span className="text-xs text-white/60" role="status">{captureStatus}</span>
  </section>;
}

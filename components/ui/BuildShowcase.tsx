"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, Download, Expand, Power, Shrink, Sparkles } from "lucide-react";
import { useBuildStore } from "@/store/use-build-store";
import { useSceneStore } from "@/store/use-scene-store";
import { useCatalogStore } from "@/store/use-catalog-store";

const modes = ["spectrum", "pulse", "static"] as const;

export function BuildShowcase() {
  const components = useBuildStore(state => state.components);
  const poweredOn = useSceneStore(state => state.poweredOn);
  const togglePower = useSceneStore(state => state.togglePower);
  const exitShowcase = useSceneStore(state => state.exitShowcase);
  const resetCamera = useSceneStore(state => state.resetCamera);
  const rgbMode = useSceneStore(state => state.rgbMode);
  const setRgbMode = useSceneStore(state => state.setRgbMode);
  const closeCatalog = useCatalogStore(state => state.closeCatalog);
  const [fullscreen, setFullscreen] = useState(false);
  const [captureStatus, setCaptureStatus] = useState("");
  const hasRgb = components.some(item => item.category === "rgb-lighting" || /\b(rgb|argb|drgb)\b/i.test(item.name));

  useEffect(() => {
    const onFullscreenChange = () => setFullscreen(Boolean(document.fullscreenElement));
    const onCapture = (event: Event) => setCaptureStatus((event as CustomEvent<string>).detail);
    document.addEventListener("fullscreenchange", onFullscreenChange);
    window.addEventListener("capture-result", onCapture);
    return () => {
      document.removeEventListener("fullscreenchange", onFullscreenChange);
      window.removeEventListener("capture-result", onCapture);
    };
  }, []);

  const editBuild = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    exitShowcase();
  };

  return <section className="showcase-ui" aria-label="Finished build live showcase">
    <div className="showcase-heading">
      <p className="showcase-kicker"><span className="showcase-live-dot" /> Completed build · Interactive preview</p>
      <h1>Your rig, brought to life.</h1>
      <p>Orbit and zoom to inspect the assembly. Lighting and fan motion run only while the PC is powered on.</p>
    </div>
    <div className="showcase-toolbar">
      <button type="button" className="showcase-control" onClick={editBuild}><ArrowLeft size={16} /> Edit build</button>
      <button type="button" className="showcase-control" onClick={() => { resetCamera(); closeCatalog(); }}>Reset view</button>
      <button type="button" className="showcase-control" onClick={togglePower}><Power size={16} /> {poweredOn ? "Power off" : "Power on"}</button>
      <button type="button" className="showcase-control" onClick={() => {
        if (document.fullscreenElement) void document.exitFullscreen();
        else void document.documentElement.requestFullscreen().catch(() => setCaptureStatus("Fullscreen is unavailable on this device."));
      }}>{fullscreen ? <Shrink size={16} /> : <Expand size={16} />} {fullscreen ? "Exit full screen" : "Full screen"}</button>
      <button type="button" className="showcase-control showcase-download" onClick={() => {
        setCaptureStatus("Preparing high-resolution image…");
        window.dispatchEvent(new Event("capture-build"));
      }}><Download size={16} /> Download render</button>
    </div>
    <div className="showcase-lighting" aria-label="RGB lighting controls">
      <div className="showcase-lighting-title"><Sparkles size={15} /> Live RGB simulation</div>
      {hasRgb ? <div className="showcase-modes" role="group" aria-label="RGB effect">
        {modes.map(mode => <button key={mode} type="button" className={rgbMode === mode ? "active" : ""}
          aria-pressed={rgbMode === mode} onClick={() => setRgbMode(mode)}>{mode}</button>)}
      </div> : <p>Add an RGB strip, fan, or other RGB part to activate lighting effects.</p>}
    </div>
    {captureStatus ? <p className="showcase-capture-status" role="status">{captureStatus}</p> : null}
    <p className="showcase-disclaimer">Dimension-informed illustrative 3D preview · Retail appearance may differ</p>
  </section>;
}

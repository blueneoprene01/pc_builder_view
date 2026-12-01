"use client";

import dynamic from "next/dynamic";
import { Box, RotateCcw } from "lucide-react";
import { motion } from "motion/react";
import { useSyncExternalStore } from "react";

import { SceneErrorBoundary } from "@/components/three/SceneErrorBoundary";
import { BuildSummary } from "@/components/ui/BuildSummary";
import { PerformanceHud } from "@/components/ui/PerformanceHud";
import { SearchBar } from "@/components/ui/SearchBar";
import { AssemblyStatus } from "@/components/ui/AssemblyStatus";
import { BuildShowcase } from "@/components/ui/BuildShowcase";
import { WebMcpBridge } from "@/components/WebMcpBridge";
import { useSceneStore } from "@/store/use-scene-store";
import { useCatalogStore } from "@/store/use-catalog-store";

const SceneCanvas = dynamic(() => import("@/components/three/SceneCanvas"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 grid place-items-center" role="status" aria-label="Loading 3D workspace">
      <div className="size-6 animate-spin rounded-full border-2 border-white/15 border-t-white/70" />
    </div>
  ),
});

const ComponentBrowser = dynamic(
  () => import("@/components/catalog/ComponentBrowser").then((module) => module.ComponentBrowser),
  { ssr: false },
);

export function BuildWorkspace() {
  const debug = useSyncExternalStore(
    (onStoreChange) => {
      window.addEventListener("popstate", onStoreChange);
      return () => window.removeEventListener("popstate", onStoreChange);
    },
    () => new URLSearchParams(window.location.search).get("debug") === "1",
    () => false,
  );
  const resetCamera = useSceneStore((state) => state.resetCamera);
  const isCatalogOpen = useCatalogStore((state) => state.isOpen);
  const hasCatalogOpened = useCatalogStore((state) => state.hasOpened);
  const toggleCatalog = useCatalogStore((state) => state.toggleCatalog);
  const finished = useSceneStore((state) => state.finished);

  return (
    <main className={`relative h-dvh min-h-[36rem] w-full overflow-hidden bg-[#07080a] text-white ${isCatalogOpen && !finished ? "catalog-is-open" : ""} ${finished ? "showcase-active" : ""}`}>
      <WebMcpBridge />
      <div className="workspace-glow" aria-hidden="true" />

      <SceneErrorBoundary>
        <div className="absolute inset-0" aria-label="Interactive 3D PC case workspace">
          <SceneCanvas debug={debug} />
        </div>
      </SceneErrorBoundary>

      {!finished ? <header className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-4 px-5 pt-5 sm:px-8 sm:pt-7">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="pointer-events-auto flex items-center gap-2.5"
        >
          <span className="grid size-9 place-items-center rounded-xl border border-white/10 bg-white/[0.055] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl">
            <Box aria-hidden="true" className="size-[1.125rem] text-white/80" strokeWidth={1.7} />
          </span>
          <div className="hidden sm:block">
            <p className="text-sm font-semibold tracking-[-0.01em] text-white/88">Formfactor</p>
            <p className="text-xs text-white/36">New build</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.06, ease: "easeOut" }}
          className="pointer-events-auto absolute left-1/2 top-5 w-[min(38rem,calc(100%-8.5rem))] -translate-x-1/2 sm:top-7 sm:w-[min(38rem,calc(100%-20rem))]"
        >
          <SearchBar />
        </motion.div>

        <motion.button
          type="button"
          onClick={resetCamera}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.12, ease: "easeOut" }}
          whileTap={{ scale: 0.96 }}
          className="icon-button pointer-events-auto"
          aria-label="Reset camera"
          title="Reset camera"
        >
          <RotateCcw aria-hidden="true" className="size-[1.125rem]" strokeWidth={1.8} />
        </motion.button>
      </header> : null}

      <div className="workspace-summary pointer-events-auto absolute right-4 top-[6.25rem] z-50 sm:right-8">
        <BuildSummary />
      </div>

      {!finished ? <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.28 }}
        className="pointer-events-none absolute inset-x-0 bottom-[7.4rem] z-10 flex justify-center sm:bottom-8"
      >
        <p className="rounded-full border border-white/[0.07] bg-black/20 px-3 py-1.5 text-xs tracking-wide text-white/34 backdrop-blur-md">
          Drag to orbit&nbsp;&nbsp;·&nbsp;&nbsp;Scroll to zoom
        </p>
      </motion.div> : null}

      {hasCatalogOpened && !finished ? <ComponentBrowser /> : null}
      {!finished ? <AssemblyStatus /> : <BuildShowcase />}

      {!finished ? <footer className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-col items-stretch gap-3 p-4 sm:flex-row sm:items-end sm:justify-between sm:p-8">
        <motion.button
          type="button"
          onClick={toggleCatalog}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12, ease: "easeOut" }}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          className={`primary-pill pointer-events-auto order-2 sm:order-1 ${isCatalogOpen ? "catalog-open" : ""}`}
          aria-expanded={isCatalogOpen}
          aria-controls="component-browser"
        >
          <span className="grid size-7 place-items-center rounded-full bg-black/12">
            <Box aria-hidden="true" className="size-3.5" strokeWidth={1.8} />
          </span>
          {isCatalogOpen ? "Components" : "View Components"}
        </motion.button>

      </footer> : null}

      {debug ? <PerformanceHud /> : null}
    </main>
  );
}

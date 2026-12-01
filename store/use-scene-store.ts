import { create } from "zustand";
import { getBuildReadiness } from "@/lib/compatibility/build-readiness";
import { useBuildStore } from "@/store/use-build-store";

interface SceneState {
  cameraResetVersion: number;
  focusCategory: string | null;
  poweredOn: boolean;
  finished: boolean;
  rgbMode: "spectrum" | "pulse" | "static";
  resetCamera: () => void;
  inspect: (category: string | null) => void;
  togglePower: () => void;
  finishBuild: () => void;
  exitShowcase: () => void;
  setRgbMode: (mode: SceneState["rgbMode"]) => void;
}

export const useSceneStore = create<SceneState>((set) => ({
  cameraResetVersion: 0,
  focusCategory: null,
  poweredOn: false,
  finished: false,
  rgbMode: "spectrum",
  resetCamera: () =>
    set((state) => ({ cameraResetVersion: state.cameraResetVersion + 1, focusCategory: null })),
  inspect: (focusCategory) => set({ focusCategory }),
  togglePower: () => set(state => ({ poweredOn: !state.poweredOn })),
  finishBuild: () => {
    if (!getBuildReadiness(useBuildStore.getState().components).ready) return;
    set(state => ({
      finished: true,
      poweredOn: true,
      focusCategory: null,
      cameraResetVersion: state.cameraResetVersion + 1,
    }));
  },
  exitShowcase: () => set({ finished: false }),
  setRgbMode: (rgbMode) => set({ rgbMode }),
}));

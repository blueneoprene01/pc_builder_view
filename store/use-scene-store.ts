import { create } from "zustand";

interface SceneState {
  cameraResetVersion: number;
  focusCategory: string | null;
  poweredOn: boolean;
  resetCamera: () => void;
  inspect: (category: string | null) => void;
  togglePower: () => void;
}

export const useSceneStore = create<SceneState>((set) => ({
  cameraResetVersion: 0,
  focusCategory: null,
  poweredOn: false,
  resetCamera: () =>
    set((state) => ({ cameraResetVersion: state.cameraResetVersion + 1, focusCategory: null })),
  inspect: (focusCategory) => set({ focusCategory }),
  togglePower: () => set(state => ({ poweredOn: !state.poweredOn })),
}));

import { create } from "zustand";

interface SceneState {
  cameraResetVersion: number;
  resetCamera: () => void;
}

export const useSceneStore = create<SceneState>((set) => ({
  cameraResetVersion: 0,
  resetCamera: () =>
    set((state) => ({ cameraResetVersion: state.cameraResetVersion + 1 })),
}));

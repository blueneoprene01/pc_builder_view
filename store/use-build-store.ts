import { create } from "zustand";

import type { BuildComponent } from "@/types/components";

interface BuildState {
  components: BuildComponent[];
  addComponent: (component: BuildComponent) => void;
  removeComponent: (id: string) => void;
}

export const useBuildStore = create<BuildState>((set) => ({
  components: [],
  addComponent: (component) =>
    set((state) => ({ components: [...state.components, component] })),
  removeComponent: (id) =>
    set((state) => ({
      components: state.components.filter((component) => component.id !== id),
    })),
}));

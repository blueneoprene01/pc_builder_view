import { create } from "zustand";

import type { PcComponent } from "@/lib/compatibility/component-schema";

interface BuildState {
  components: PcComponent[];
  addComponent: (component: PcComponent) => void;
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

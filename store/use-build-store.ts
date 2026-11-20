import { create } from "zustand";

import type { PcComponent } from "@/lib/compatibility/component-schema";

interface BuildState {
  components: PcComponent[];
  lastAction: string;
  addComponent: (component: PcComponent) => void;
  removeComponent: (id: string) => void;
}

export const useBuildStore = create<BuildState>((set) => ({
  components: [],
  lastAction: "Choose a component to start your build.",
  addComponent: (component) =>
    set((state) => {
      if (state.components.some((item) => item.id === component.id)) return state;
      const cooling = ["cpu-cooler", "aio"];
      const retained = state.components.filter((item) =>
        cooling.includes(component.category)
          ? !cooling.includes(item.category)
          : item.category !== component.category,
      );
      return {
        components: [...retained, component],
        lastAction: `${component.manufacturer} ${component.name} added to the build.`,
      };
    }),
  removeComponent: (id) =>
    set((state) => ({
      components: state.components.filter((component) => component.id !== id),
      lastAction: "Component removed from the build.",
    })),
}));

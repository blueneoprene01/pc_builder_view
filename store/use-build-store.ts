import { create } from "zustand";

import type { PcComponent } from "@/lib/compatibility/component-schema";
import { useSceneStore } from "@/store/use-scene-store";

interface BuildState {
  components: PcComponent[];
  lastAction: string;
  addComponent: (component: PcComponent) => void;
  removeComponent: (id: string) => void;
}

export const useBuildStore = create<BuildState>((set, get) => ({
  components: [],
  lastAction: "Choose a component to start your build.",
  addComponent: (component) => {
    if (get().components.some((item) => item.id === component.id)) return;
    set((state) => {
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
    });
    useSceneStore.setState({ poweredOn: false, finished: false });
  },
  removeComponent: (id) => {
    const removed = get().components.find(component => component.id === id);
    if (!removed) return;
    set((state) => ({
      components: state.components.filter((component) => component.id !== id),
      lastAction: "Component removed from the build.",
    }));
    useSceneStore.setState(state => ({
      poweredOn: false,
      finished: false,
      focusCategory: state.focusCategory === removed.category ? null : state.focusCategory,
    }));
  },
}));

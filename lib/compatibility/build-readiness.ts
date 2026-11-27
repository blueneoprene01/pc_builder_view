import type { PcComponent } from "@/lib/compatibility/component-schema";
import { evaluateCompatibility } from "@/lib/compatibility/evaluate-compatibility";
import type { ComponentCategory } from "@/types/components";

const required: ComponentCategory[] = ["case", "motherboard", "cpu", "gpu", "memory", "storage", "power-supply"];

export function getBuildReadiness(components: readonly PcComponent[]) {
  const missing = required.filter(category => !components.some(item => item.category === category));
  if (!components.some(item => item.category === "cpu-cooler" || item.category === "aio")) missing.push("cpu-cooler");
  const conflicts = components.filter(item => evaluateCompatibility(item, components.filter(other => other.id !== item.id)) === "incompatible");
  return { ready: missing.length === 0 && conflicts.length === 0, missing, conflicts };
}

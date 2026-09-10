import type { PcComponent } from "@/lib/compatibility/component-schema";

export type CompatibilityStatus = "compatible" | "incompatible";

function overlaps(left: readonly string[], right: readonly string[]) {
  return left.length === 0 || right.length === 0 || left.some((value) => right.includes(value));
}

export function evaluateCompatibility(
  candidate: PcComponent,
  installed: readonly PcComponent[],
): CompatibilityStatus {
  const cpu = candidate.category === "cpu" ? candidate : installed.find((item) => item.category === "cpu");
  const motherboard =
    candidate.category === "motherboard"
      ? candidate
      : installed.find((item) => item.category === "motherboard");
  const memory =
    candidate.category === "memory" ? candidate : installed.find((item) => item.category === "memory");
  const pcCase = candidate.category === "case" ? candidate : installed.find((item) => item.category === "case");
  const gpu = candidate.category === "gpu" ? candidate : installed.find((item) => item.category === "gpu");

  if (cpu?.compatibility.socket && motherboard?.compatibility.socket) {
    if (cpu.compatibility.socket !== motherboard.compatibility.socket) return "incompatible";
  }

  if (memory?.compatibility.memoryType && motherboard?.compatibility.memoryType) {
    if (memory.compatibility.memoryType !== motherboard.compatibility.memoryType) return "incompatible";
  }

  if (motherboard?.compatibility.motherboardFormFactor && pcCase) {
    if (
      !overlaps(
        [motherboard.compatibility.motherboardFormFactor],
        pcCase.compatibility.supportedMotherboardFormFactors,
      )
    ) {
      return "incompatible";
    }
  }

  if (gpu?.compatibility.gpuLengthMm && pcCase?.compatibility.maxGpuLengthMm) {
    if (gpu.compatibility.gpuLengthMm > pcCase.compatibility.maxGpuLengthMm) return "incompatible";
  }

  if (candidate.category === "cpu-cooler" && cpu?.compatibility.socket) {
    if (!candidate.compatibility.supportedSockets.includes(cpu.compatibility.socket)) {
      return "incompatible";
    }
  }

  return "compatible";
}

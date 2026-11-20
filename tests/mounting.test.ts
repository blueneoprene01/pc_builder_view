import { describe, expect, it } from "vitest";
import { BOARD_BASE, resolveAssemblyMounts } from "@/lib/three/mounting";

describe("assembly mounting", () => {
  it.each(["ATX", "Micro-ATX", "Mini-ITX", "E-ATX"] as const)(
    "seats CPU, RAM, and GPU connector on a %s board",
    (formFactor) => {
      const mounts = resolveAssemblyMounts(formFactor, [1, 1, 1]);
      expect(mounts.cpu[0]).toBeCloseTo(mounts.socketCenter[0]);
      expect(mounts.cpu[1]).toBeCloseTo(mounts.socketCenter[1]);
      expect(mounts.cpu[2] - 0.0275).toBeCloseTo(mounts.socketFaceZ);
      for (const [index, ram] of mounts.ram.entries()) {
        expect(ram[0]).toBeCloseTo(mounts.boardPosition[0] + BOARD_BASE.dimmX[index] * mounts.boardScale[0]);
        expect(ram[1]).toBeCloseTo(mounts.boardPosition[1] + BOARD_BASE.dimmY * mounts.boardScale[1]);
      }
      expect(mounts.gpu[0] + mounts.gpuConnectorLocalX).toBeCloseTo(mounts.pcieCenter[0]);
      expect(mounts.gpu[1] + 0.365).toBeCloseTo(mounts.pcieCenter[1]);
    },
  );

  it("moves mounts with the case without resizing the installed board", () => {
    const standard = resolveAssemblyMounts("ATX", [1, 1, 1]);
    const larger = resolveAssemblyMounts("ATX", [1.2, 1.15, 1.25]);
    expect(larger.boardScale).toEqual(standard.boardScale);
    expect(larger.cpu[0]).not.toBe(standard.cpu[0]);
    expect(larger.cpu[1]).not.toBe(standard.cpu[1]);
    expect(larger.cpu[2]).not.toBe(standard.cpu[2]);
  });
});

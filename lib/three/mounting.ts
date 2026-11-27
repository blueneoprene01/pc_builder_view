import type { Vector3Tuple } from "three";
import type { MotherboardFormFactor } from "@/types/components";

export const BOARD_BASE = {
  width: 2.15,
  height: 2.65,
  socket: [-0.27, 0.36] as const,
  dimmX: [0.44, 0.74] as const,
  dimmY: 0.44,
  pcie: [-0.26, -0.52] as const,
  m2: [0.45, -1.05] as const,
  socketFaceZ: 0.163,
} as const;

const FORM_FACTOR_SCALE: Record<MotherboardFormFactor, readonly [number, number]> = {
  "E-ATX": [1.15, 1],
  ATX: [1, 1],
  "Micro-ATX": [1, 0.82],
  "Mini-ITX": [0.67, 0.67],
};

export interface AssemblyMounts {
  caseScale: Vector3Tuple;
  boardPosition: Vector3Tuple;
  boardScale: Vector3Tuple;
  socketCenter: Vector3Tuple;
  socketFaceZ: number;
  cpu: Vector3Tuple;
  cooler: Vector3Tuple;
  aioPump: Vector3Tuple;
  ram: readonly [Vector3Tuple, Vector3Tuple];
  pcieCenter: Vector3Tuple;
  gpu: Vector3Tuple;
  gpuConnectorLocalX: number;
  storage: Vector3Tuple;
  psu: Vector3Tuple;
}

/** Coordinates are in case-local scene units. The enclosure scales; real hardware does not. */
export function resolveAssemblyMounts(
  formFactor: MotherboardFormFactor | null,
  caseScale: readonly [number, number, number],
): AssemblyMounts {
  const [caseX, caseY, caseZ] = caseScale;
  const [boardX, boardY] = FORM_FACTOR_SCALE[formFactor ?? "ATX"];
  const boardLeft = -1.5 * caseX + 0.075;
  const boardTop = 2.18 * caseY - 0.605;
  const boardBack = -0.85 * caseZ + 0.23;
  const boardPosition: Vector3Tuple = [
    boardLeft + (BOARD_BASE.width * boardX) / 2,
    boardTop - (BOARD_BASE.height * boardY) / 2,
    boardBack,
  ];
  const boardScale: Vector3Tuple = [boardX, boardY, 1];
  const onBoard = (x: number, y: number, z: number): Vector3Tuple => [
    boardPosition[0] + x * boardX,
    boardPosition[1] + y * boardY,
    boardPosition[2] + z,
  ];
  const socketFaceZ = boardBack + BOARD_BASE.socketFaceZ;
  const socketCenter = onBoard(...BOARD_BASE.socket, socketFaceZ - boardBack);
  // CPU substrate back rests on the socket face; the cooler cold plate touches the IHS.
  const cpu: Vector3Tuple = [socketCenter[0], socketCenter[1], socketFaceZ + 0.0275];
  const cooler: Vector3Tuple = [socketCenter[0], socketCenter[1], cpu[2] + 0.045 + 0.34];
  const aioPump: Vector3Tuple = [socketCenter[0], socketCenter[1], cpu[2] + 0.045 + 0.175];
  const ram = BOARD_BASE.dimmX.map(x => onBoard(x, BOARD_BASE.dimmY, 0.26)) as [Vector3Tuple, Vector3Tuple];
  const pcieCenter = onBoard(...BOARD_BASE.pcie, 0.1);
  const gpu: Vector3Tuple = [-0.2 * caseX, pcieCenter[1] - 0.365, pcieCenter[2] + 0.45];
  const storage = onBoard(...BOARD_BASE.m2, 0.19);
  return {
    caseScale: [caseX, caseY, caseZ],
    boardPosition, boardScale, socketCenter, socketFaceZ, cpu, cooler, aioPump,
    ram, pcieCenter, gpu, gpuConnectorLocalX: pcieCenter[0] - gpu[0],
    storage, psu: [-1.5 * caseX + 0.8, -2.18 * caseY + 0.46, 0],
  };
}

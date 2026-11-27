"use client";

import {
  BatteryCharging,
  Box,
  Cable,
  CircuitBoard,
  Cpu,
  Droplets,
  Fan,
  HardDrive,
  MemoryStick,
  MonitorUp,
  Monitor,
  Sparkles,
  Snowflake,
  type LucideIcon,
} from "lucide-react";

import type { ComponentCategory } from "@/types/components";

const icons: Record<ComponentCategory, LucideIcon> = {
  case: Box,
  motherboard: CircuitBoard,
  cpu: Cpu,
  gpu: MonitorUp,
  memory: MemoryStick,
  storage: HardDrive,
  "power-supply": BatteryCharging,
  "cpu-cooler": Snowflake,
  aio: Droplets,
  "case-fan": Fan,
  cable: Cable,
  "rgb-lighting": Sparkles,
  monitor: Monitor,
};

interface CategoryIconProps {
  category: ComponentCategory;
  className?: string;
}

export function CategoryIcon({ category, className }: CategoryIconProps) {
  const Icon = icons[category];
  return <Icon aria-hidden="true" className={className} strokeWidth={1.55} />;
}

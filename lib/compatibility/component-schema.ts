import { z } from "zod";

import { componentCategories } from "@/types/components";

export const buildComponentSchema = z.object({
  id: z.string().min(1),
  category: z.enum(componentCategories),
  name: z.string().min(1),
  manufacturer: z.string().min(1),
  estimatedPrice: z.number().nonnegative(),
  estimatedWattage: z.number().nonnegative(),
});

export const buildComponentsSchema = z.array(buildComponentSchema);

"use client";

import { useEffect } from "react";
import { z } from "zod";

import { useSceneStore } from "@/store/use-scene-store";

const resetCameraInputSchema = z
  .object({ view: z.literal("default") })
  .strict();

export function WebMcpBridge() {
  useEffect(() => {
    const context = document.modelContext;
    if (!context?.registerTool) return;

    const lifecycle = new AbortController();

    void Promise.resolve(
      context.registerTool(
        {
          name: "reset_build_camera",
          title: "Reset build camera",
          description: "Return the 3D workspace camera to its default view of the PC case.",
          inputSchema: {
            type: "object",
            properties: {
              view: {
                type: "string",
                enum: ["default"],
                description: "The camera view to restore.",
              },
            },
            required: ["view"],
            additionalProperties: false,
          },
          annotations: {
            readOnlyHint: false,
            untrustedContentHint: false,
          },
          execute(input) {
            resetCameraInputSchema.parse(input);
            useSceneStore.getState().resetCamera();
            return { status: "camera_reset" };
          },
        },
        { signal: lifecycle.signal },
      ),
    ).catch((error: unknown) => {
      if (error instanceof Error && error.name === "AbortError") return;
      console.warn("WebMCP tool registration failed", error);
    });

    return () => lifecycle.abort();
  }, []);

  return null;
}

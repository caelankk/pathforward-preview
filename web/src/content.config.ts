import { defineCollection, z } from "astro:content";
import { docsLoader } from "@astrojs/starlight/loaders";
import { docsSchema } from "@astrojs/starlight/schema";

// Guide pages carry a little more than Starlight's defaults: which roadmap stage they belong to,
// who they're for, when they were last checked, their key points and their sources.
export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      extend: z.object({
        stage: z.number().optional(),
        grades: z.string().optional(),
        checked: z.string().optional(),
        keyPoints: z.array(z.string()).optional(),
        sources: z.array(z.object({ name: z.string(), url: z.string() })).optional(),
        outline: z.boolean().optional()
      })
    })
  })
};

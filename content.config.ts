import { defineCollection, defineContentConfig, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    projects: defineCollection({
      type: 'data',
      source: 'projects/*.json',
      schema: z.object({
        name: z.string(),
        website: z.object({
          link: z.string(),
          text: z.string(),
        }),
        screenshot: z.string(),
        personal: z.boolean(),
      }),
    }),
    experiences: defineCollection({
      type: 'data',
      source: 'experiences/**/*.json',
      schema: z.object({
        name: z.string(),
        period: z.string(),
        role: z.string(),
        link: z.string(),
        description: z.string(),
        links: z.record(z.string(), z.string()).optional(),
      }),
    }),
  },
})

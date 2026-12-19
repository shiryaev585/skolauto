import { defineCollection, defineContentConfig, z } from '@nuxt/content';

export default defineContentConfig({
    collections: {
        knowledge: defineCollection({
            type: 'page',
            source: 'knowledge/*.md',
            schema: z.object({
                featured: z.boolean().default(false),
                order: z.number().default(1000),
                topics: z.array(z.string()).optional(),
                wordCount: z.number().default(0),
                image: z.string().optional(),
                imageAlt: z.string().optional(),
            }),
        }),
    },
});

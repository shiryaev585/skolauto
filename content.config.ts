import { defineCollection, defineContentConfig, z } from '@nuxt/content';

export default defineContentConfig({
    collections: {
        knowledge: defineCollection({
            type: 'page',
            source: 'knowledge/*.md',
            schema: z.object({
                image: z.string().optional(),
                imageAlt: z.string().optional(),
            }),
        }),
    },
});

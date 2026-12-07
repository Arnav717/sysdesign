import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

export const collections = {
	docs: defineCollection({
		loader: docsLoader(),
		schema: docsSchema({
			extend: z.object({
				/** Estimated reading + playing time in minutes. */
				minutes: z.number().optional(),
				difficulty: z.enum(['beginner', 'intermediate', 'advanced']).optional(),
				/** How much this matters in interviews: drives the fast path on the roadmap. */
				priority: z.enum(['must-know', 'good-to-know', 'deep-dive']).optional(),
				/** Companies known (from public interview reports) to ask this topic. */
				companies: z.array(z.string()).optional(),
			}),
		}),
	}),
};

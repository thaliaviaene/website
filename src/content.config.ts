import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One folder per project: src/content/projects/<slug>/index.md plus its photos.
// The folder name becomes the URL: /projects/<slug>/
const projects = defineCollection({
	loader: glob({
		pattern: '*/index.md',
		base: './src/content/projects',
		generateId: ({ entry }) => entry.split('/')[0],
	}),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			year: z.union([z.number().int(), z.string()]),
			// Kind of work, e.g. "Scenography", "Scenography & costumes"
			role: z.string().optional(),
			// Where it was shown, e.g. "Theater Voorbeeld, Gent"
			venue: z.string().optional(),
			// One or two sentences under the hero image on the home page
			summary: z.string().optional(),
			// "Key: value" lines on the project page, e.g. { Direction: "Name Surname" }
			credits: z.record(z.string(), z.string()).default({}),
			// The one image shown on the home page. Defaults to the first photo in the folder.
			hero: image().optional(),
			// Optional captions, keyed by photo file name: { "01.jpg": "Act II" }
			captions: z.record(z.string(), z.string()).default({}),
			// Position on the home page: lower comes first. Without it: newest year first.
			order: z.number().optional(),
			// Keep a project out of Google and other search engines (e.g. a series not yet released).
			// It still shows on the site; its page is marked "don't index" and links to it are not followed.
			hideFromSearch: z.boolean().default(false),
			// Hide a project without deleting it
			draft: z.boolean().default(false),
		}),
});

// Her business card: the first tile on the home page.
const card = defineCollection({
	loader: glob({ pattern: 'card.md', base: './src/content' }),
	schema: z.object({
		name: z.string(),
		// Line under the name, e.g. "Scenographer, Ghent"
		tagline: z.string().optional(),
		// Lines on the card: email, phone, Instagram... `href` makes a line a link.
		lines: z.array(z.object({ label: z.string(), href: z.string().optional() })).default([]),
	}),
});

export const collections = { projects, card };

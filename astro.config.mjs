// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// The live address. Served from the custom domain, so no `base` is needed.
	site: 'https://thaliaviaene.be',
	// Hide Astro's dev toolbar in the local preview (it never appears on the live site).
	devToolbar: { enabled: false },
});

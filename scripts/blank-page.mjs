// While the site is being made, the live address shows only the blank page in `blank-page/`.
// Set this to false (and push) to put the real site online.
const BLANK_PAGE = true;

// Runs after `astro build`. Only acts on GitHub (the publish step), so local builds stay complete.
import { cpSync, rmSync } from 'node:fs';

if (BLANK_PAGE && process.env.GITHUB_ACTIONS) {
	rmSync('dist', { recursive: true, force: true });
	cpSync('blank-page', 'dist', { recursive: true });
	rmSync('dist/README.md', { force: true });
	console.log('BLANK_PAGE is on: publishing the blank page instead of the site.');
}

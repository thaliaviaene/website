import type { ImageMetadata } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

export interface Photo {
	file: string;
	src: ImageMetadata;
	caption?: string;
}

// Every photo inside src/content/projects/<slug>/ is picked up automatically.
const allPhotos = import.meta.glob<{ default: ImageMetadata }>(
	'/src/content/projects/*/*.{jpg,jpeg,JPG,JPEG,png,PNG,webp,WEBP,avif,AVIF}',
	{ eager: true },
);

/** Photos of one project, sorted by file name (name them 01.jpg, 02.jpg, ... to set the order). */
export function photosFor(project: Project): Photo[] {
	const prefix = `/src/content/projects/${project.id}/`;
	return Object.entries(allPhotos)
		.filter(([path]) => path.startsWith(prefix))
		.map(([path, mod]) => {
			const file = path.slice(prefix.length);
			return { file, src: mod.default, caption: project.data.captions[file] };
		})
		.sort((a, b) => a.file.localeCompare(b.file, undefined, { numeric: true }));
}

export function heroFor(project: Project): ImageMetadata | undefined {
	return project.data.hero ?? photosFor(project)[0]?.src;
}

export const projectUrl = (project: Project) => `/projects/${project.id}/`;

/** Published projects in home-page order: `order` first, then newest year first. */
export async function getProjects(): Promise<Project[]> {
	const projects = await getCollection('projects', ({ data }) => !data.draft);
	const year = (p: Project) => Number.parseInt(String(p.data.year), 10) || 0;
	const order = (p: Project) => p.data.order ?? Number.POSITIVE_INFINITY;
	return projects.sort((a, b) => order(a) - order(b) || year(b) - year(a) || a.id.localeCompare(b.id));
}

import { error } from '@sveltejs/kit';
import { projects } from '$lib/data';

export function load({ params }) {
	const currentIndex = projects.findIndex((p) => p.slug === params.slug);

	if (currentIndex === -1) {
		throw error(404, 'Project not found');
	}

	const project = projects[currentIndex];
	const prevProject = projects[(currentIndex - 1 + projects.length) % projects.length];
	const nextProject = projects[(currentIndex + 1) % projects.length];

	return {
		project,
		prevProject: { slug: prevProject.slug, title: prevProject.title, index: prevProject.index },
		nextProject: { slug: nextProject.slug, title: nextProject.title, index: nextProject.index }
	};
}

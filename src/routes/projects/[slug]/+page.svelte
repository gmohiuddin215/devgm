<script lang="ts">
	import { SITE_URL } from '$lib/constants';
	import type { Project } from '$lib/data';
	import { resolveAssetUrl } from '$lib/utils/assets';

	interface AdjacentProject {
		slug: string;
		title: string;
		index: string;
	}

	let {
		data
	}: {
		data: {
			project: Project;
			prevProject: AdjacentProject;
			nextProject: AdjacentProject;
		};
	} = $props();

	let project = $derived(data.project);
	let prevProject = $derived(data.prevProject);
	let nextProject = $derived(data.nextProject);

	let projectUrl = $derived(`${SITE_URL}/projects/${project.slug}`);
	const ogImage = `${SITE_URL}/og-image.png`;

	let projectKeywords = $derived(
		[
			project.title,
			...project.technologies,
			'iOS app case study',
			'SwiftUI architect',
			'AI engineer',
			'Ghulam Mohiuddin'
		].join(', ')
	);

	let lightboxOpen = $state(false);
	let lightboxIndex = $state(0);

	function openLightbox(index: number) {
		lightboxIndex = index;
		lightboxOpen = true;
		if (typeof document !== 'undefined') {
			document.body.style.overflow = 'hidden';
		}
	}

	function closeLightbox() {
		lightboxOpen = false;
		if (typeof document !== 'undefined') {
			document.body.style.overflow = '';
		}
	}

	function nextImage() {
		if (lightboxIndex < project.screenshots.length - 1) {
			lightboxIndex++;
		}
	}

	function prevImage() {
		if (lightboxIndex > 0) {
			lightboxIndex--;
		}
	}

	function handleKeydown(event: KeyboardEvent) {
		if (!lightboxOpen) return;
		if (event.key === 'Escape') closeLightbox();
		else if (event.key === 'ArrowRight') nextImage();
		else if (event.key === 'ArrowLeft') prevImage();
	}

	let softwareSchema = $derived({
		'@context': 'https://schema.org',
		'@type': 'SoftwareApplication',
		name: project.title,
		description: project.description,
		url: projectUrl,
		image: ogImage,
		applicationCategory: 'MobileApplication',
		operatingSystem: 'iOS',
		programmingLanguage: project.technologies,
		keywords: projectKeywords,
		author: {
			'@type': 'Person',
			name: 'Ghulam Mohiuddin',
			url: SITE_URL,
			jobTitle: 'AI Engineer & Senior iOS Architect'
		},
		offers: {
			'@type': 'Offer',
			price: '0',
			priceCurrency: 'USD'
		},
		...(project.appStoreUrl ? { downloadUrl: project.appStoreUrl } : {})
	});

	let breadcrumbSchema = $derived({
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: [
			{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
			{ '@type': 'ListItem', position: 2, name: 'Archive', item: `${SITE_URL}/projects` },
			{ '@type': 'ListItem', position: 3, name: project.title, item: projectUrl }
		]
	});
</script>

<svelte:window onkeydown={handleKeydown} />

<svelte:head>
	<title>{project.title} — iOS & AI Case Study | Ghulam Mohiuddin</title>
	<meta name="title" content="{project.title} — iOS & AI Case Study | Ghulam Mohiuddin" />
	<meta
		name="description"
		content="{project.title}: {project.description} Engineered with {project.technologies.join(', ')} by Ghulam Mohiuddin."
	/>
	<meta name="keywords" content={projectKeywords} />
	<meta name="author" content="Ghulam Mohiuddin" />
	<meta name="robots" content="index, follow" />
	<link rel="canonical" href={projectUrl} />
	<link rel="alternate" type="text/plain" href="/llms.txt" title="LLMs summary for Ghulam Mohiuddin" />

	<meta property="og:type" content="article" />
	<meta property="og:url" content={projectUrl} />
	<meta property="og:title" content="{project.title} — Case Study by Ghulam Mohiuddin" />
	<meta property="og:description" content={project.description} />
	<meta property="og:image" content={ogImage} />
	<meta property="og:site_name" content="Ghulam Mohiuddin" />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="{project.title} — Case Study by Ghulam Mohiuddin" />
	<meta name="twitter:description" content={project.description} />
	<meta name="twitter:image" content={ogImage} />

	{@html `<script type="application/ld+json">${JSON.stringify(softwareSchema)}</script>`}
	{@html `<script type="application/ld+json">${JSON.stringify(breadcrumbSchema)}</script>`}
</svelte:head>

<article class="bg-carbon">
	<!-- Editorial Case Study Header -->
	<header class="hairline-b py-14 md:py-22">
		<div class="mx-auto max-w-[1360px] px-6 md:px-12">
			<nav
				aria-label="Breadcrumb"
				class="mb-8 flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] uppercase text-stone"
			>
				<a href="/projects" class="transition-colors hover:text-bone">Archive</a>
				<span class="text-muted-stone">/</span>
				<span class="text-bronze">{project.index} — {project.title}</span>
			</nav>

			<div class="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
				<div class="lg:col-span-8">
					<h1
						class="font-display font-normal leading-[0.98] tracking-[-0.04em] text-bone"
						style="font-size: clamp(44px, 6.2vw, 84px);"
					>
						{project.title}
					</h1>
					<p class="mt-3 font-serif text-2xl italic text-bronze sm:text-3xl">
						{project.tagline}
					</p>
					<p class="mt-6 max-w-2xl font-body text-[15px] leading-[1.82] text-stone">
						{project.description}
					</p>
				</div>

				<div class="flex flex-wrap items-center gap-5 lg:col-span-4 lg:justify-end">
					{#if project.appStoreUrl}
						<a
							href={project.appStoreUrl}
							target="_blank"
							rel="noopener noreferrer"
							class="inline-flex items-center gap-3 bg-bone px-6 py-3.5 font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-carbon transition-colors hover:bg-bronze"
						>
							<svg class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
								<path
									d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"
								/>
							</svg>
							<span>Download on App Store ↗</span>
						</a>
					{/if}
					<a href="/#atelier-ai" class="editorial-link text-sm text-bone">
						<span>Scope a similar build</span>
						<span class="text-bronze">→</span>
					</a>
				</div>
			</div>

			<!-- 4-Column Hairline Specification Bar -->
			<div
				class="hairline-t hairline-b mt-12 grid grid-cols-2 gap-6 py-6 font-mono text-xs md:grid-cols-4"
			>
				<div>
					<span class="mb-1.5 block text-[10px] tracking-[0.16em] uppercase text-muted-stone">
						Role
					</span>
					<span class="text-bone">{project.role}</span>
				</div>
				<div>
					<span class="mb-1.5 block text-[10px] tracking-[0.16em] uppercase text-muted-stone">
						Discipline
					</span>
					<span class="text-bone">{project.categoryLabel}</span>
				</div>
				<div>
					<span class="mb-1.5 block text-[10px] tracking-[0.16em] uppercase text-muted-stone">
						Year
					</span>
					<span class="text-bone">{project.year}</span>
				</div>
				<div>
					<span class="mb-1.5 block text-[10px] tracking-[0.16em] uppercase text-muted-stone">
						Distribution
					</span>
					<span class="text-bronze">{project.status}</span>
				</div>
			</div>
		</div>
	</header>

	<!-- Editorial Architectural Breakdown -->
	<section class="hairline-b py-16 md:py-24">
		<div class="mx-auto grid max-w-[1360px] grid-cols-1 gap-12 px-6 md:px-12 lg:grid-cols-12">
			<div class="space-y-12 lg:col-span-7 lg:pr-10 lg:hairline-r">
				<div>
					<span class="mb-3 block font-mono text-[11px] tracking-[0.18em] uppercase text-bronze">
						01 / Overview
					</span>
					<p class="font-body text-[15px] leading-[1.85] text-bone/90">
						{project.detailedDescription}
					</p>
				</div>

				<div class="hairline-t pt-10">
					<span class="mb-3 block font-mono text-[11px] tracking-[0.18em] uppercase text-bronze">
						02 / The Challenge
					</span>
					<p class="font-body text-[15px] leading-[1.85] text-stone">
						{project.challenge}
					</p>
				</div>

				<div class="hairline-t pt-10">
					<span class="mb-3 block font-mono text-[11px] tracking-[0.18em] uppercase text-bronze">
						03 / System Architecture
					</span>
					<p class="font-body text-[15px] leading-[1.85] text-stone">
						{project.architecture}
					</p>
				</div>
			</div>

			<div class="space-y-10 lg:col-span-5 lg:pl-4">
				<div class="hairline-all bg-folio p-7 sm:p-9">
					<span class="mb-5 block font-mono text-[11px] tracking-[0.18em] uppercase text-bronze">
						04 / Key Shipped Highlights
					</span>
					<ul class="space-y-4 font-body text-sm leading-relaxed text-bone">
						{#each project.highlights as point}
							<li class="flex gap-3">
								<span class="text-bronze">—</span>
								<span>{point}</span>
							</li>
						{/each}
					</ul>
				</div>

				<div class="hairline-all bg-folio p-7 sm:p-9">
					<span class="mb-5 block font-mono text-[11px] tracking-[0.18em] uppercase text-stone">
						05 / Technology Stack
					</span>
					<div class="flex flex-wrap gap-x-4 gap-y-2.5 font-mono text-xs text-bone">
						{#each project.technologies as tech, i}
							<span>{tech}</span>
							{#if i < project.technologies.length - 1}
								<span class="text-muted-stone">·</span>
							{/if}
						{/each}
					</div>
				</div>
			</div>
		</div>
	</section>

	<!-- Hardware Exhibition Screenshot Gallery -->
	{#if project.screenshots.length > 0}
		<section class="hairline-b py-16 md:py-24">
			<div class="mx-auto max-w-[1360px] px-6 md:px-12">
				<div class="mb-10 flex items-baseline justify-between gap-4">
					<div>
						<span class="mb-3 block font-mono text-[11px] tracking-[0.2em] uppercase text-stone">
							Interface Exhibition
						</span>
						<h2 class="font-display text-3xl font-normal tracking-[-0.025em] text-bone">
							Shipped <span class="font-serif italic text-bronze">iOS screens</span>.
						</h2>
					</div>
					<span class="font-mono text-[11px] tracking-[0.14em] uppercase text-stone">
						{String(project.screenshots.length).padStart(2, '0')} Plates · Click to Inspect
					</span>
				</div>

				<div class="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
					{#each project.screenshots as screenshot, i}
						<button
							type="button"
							onclick={() => openLightbox(i)}
							class="noir-plinth hairline-all group flex cursor-pointer flex-col items-center p-4 transition-colors hover:border-bronze/50"
							aria-label={`Inspect ${project.title} screen ${i + 1}`}
						>
							<div
								class="hardware-frame w-full max-w-[200px] transition-transform duration-500 group-hover:-translate-y-1"
							>
								<div class="hardware-screen aspect-[9/19.4] bg-carbon">
									<img
										src={resolveAssetUrl(screenshot)}
										alt={`${project.title} screenshot ${i + 1}`}
										class="h-full w-full object-cover object-top"
										loading="lazy"
									/>
								</div>
							</div>
							<span class="mt-4 font-mono text-[10px] tracking-[0.16em] uppercase text-stone group-hover:text-bronze">
								FIG. {String(i + 1).padStart(2, '0')} ↗
							</span>
						</button>
					{/each}
				</div>
			</div>
		</section>
	{/if}

	<!-- Next / Previous Archive Navigation -->
	<nav aria-label="Adjacent case studies" class="hairline-b">
		<div class="mx-auto grid max-w-[1360px] grid-cols-1 sm:grid-cols-2">
			<a
				href={`/projects/${prevProject.slug}`}
				class="group flex flex-col gap-2 px-6 py-10 transition-colors hover:bg-folio sm:hairline-r md:px-12"
			>
				<span class="font-mono text-[11px] tracking-[0.16em] uppercase text-stone">
					← Previous Case Study
				</span>
				<span class="font-serif text-3xl text-bone transition-colors group-hover:text-bronze">
					{prevProject.index} · {prevProject.title}
				</span>
			</a>

			<a
				href={`/projects/${nextProject.slug}`}
				class="hairline-t group flex flex-col gap-2 px-6 py-10 text-left transition-colors hover:bg-folio sm:border-t-0 sm:text-right md:px-12"
			>
				<span class="font-mono text-[11px] tracking-[0.16em] uppercase text-stone">
					Next Case Study →
				</span>
				<span class="font-serif text-3xl text-bone transition-colors group-hover:text-bronze">
					{nextProject.index} · {nextProject.title}
				</span>
			</a>
		</div>
	</nav>
</article>

<!-- Noir Keyboard-Accessible Lightbox -->
{#if lightboxOpen}
	<div
		class="fixed inset-0 z-50 flex items-center justify-center bg-carbon/92 p-4 backdrop-blur-xl"
		role="dialog"
		aria-modal="true"
		aria-label={`${project.title} screenshot inspector`}
		tabindex="-1"
		onkeydown={(e) => e.key === 'Escape' && closeLightbox()}
		onclick={(e) => {
			if (e.target === e.currentTarget) closeLightbox();
		}}
	>
		<div
			class="fixed top-6 left-6 font-mono text-xs tracking-[0.16em] uppercase text-stone"
			style="font-variant-numeric: tabular-nums;"
		>
			{project.title} · {String(lightboxIndex + 1).padStart(2, '0')} / {String(
				project.screenshots.length
			).padStart(2, '0')}
		</div>

		<button
			type="button"
			onclick={closeLightbox}
			class="hairline-all fixed top-5 right-6 cursor-pointer bg-folio px-4 py-2 font-mono text-[11px] tracking-[0.14em] uppercase text-bone transition-colors hover:border-bronze hover:text-bronze"
		>
			Close [ESC]
		</button>

		{#if lightboxIndex > 0}
			<button
				type="button"
				onclick={prevImage}
				class="hairline-all fixed left-4 z-10 flex h-11 w-11 cursor-pointer items-center justify-center bg-folio text-bone transition-colors hover:border-bronze hover:text-bronze md:left-8"
				aria-label="Previous screenshot"
			>
				←
			</button>
		{/if}

		{#if lightboxIndex < project.screenshots.length - 1}
			<button
				type="button"
				onclick={nextImage}
				class="hairline-all fixed right-4 z-10 flex h-11 w-11 cursor-pointer items-center justify-center bg-folio text-bone transition-colors hover:border-bronze hover:text-bronze md:right-8"
				aria-label="Next screenshot"
			>
				→
			</button>
		{/if}

		<div class="relative flex max-h-[86vh] max-w-[88vw] items-center justify-center">
			<img
				src={resolveAssetUrl(project.screenshots[lightboxIndex])}
				alt={`${project.title} full screen preview ${lightboxIndex + 1}`}
				class="max-h-[84vh] w-auto rounded-[28px] border border-bone/12 object-contain shadow-2xl"
			/>
		</div>
	</div>
{/if}

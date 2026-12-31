<script lang="ts">
	import { SITE_URL } from '$lib/constants';
	import { projects, type ProjectCategory } from '$lib/data';
	import { resolveAssetUrl } from '$lib/utils/assets';

	type FilterOption = 'all' | ProjectCategory;

	const filters: { id: FilterOption; label: string }[] = [
		{ id: 'all', label: `All (${String(projects.length).padStart(2, '0')})` },
		{ id: 'ai', label: 'AI & LLMs' },
		{ id: 'ios', label: 'Native iOS' },
		{ id: 'spatial', label: 'Spatial 3D' }
	];

	let activeFilter = $state<FilterOption>('all');
	let filteredProjects = $derived(
		activeFilter === 'all' ? projects : projects.filter((p) => p.category === activeFilter)
	);

	const pageTitle = 'Archive & Case Studies | Ghulam Mohiuddin';
	const pageDescription =
		'Production case studies by Ghulam Mohiuddin covering App Store SwiftUI products, LLM fine-tuning, OpenAI/Gemini integrations, RAG pipelines, FastAPI backends, and Apple RoomPlan 3D apps.';
	const pageUrl = `${SITE_URL}/projects`;
	const ogImage = `${SITE_URL}/og-image.png`;

	const projectsSchema = {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'CollectionPage',
				'@id': `${pageUrl}#collection`,
				url: pageUrl,
				name: pageTitle,
				description: pageDescription,
				isPartOf: {
					'@type': 'WebSite',
					'@id': `${SITE_URL}/#website`,
					name: 'Ghulam Mohiuddin — AI & iOS Architecture',
					url: SITE_URL
				}
			},
			{
				'@type': 'ItemList',
				'@id': `${pageUrl}#projects`,
				name: 'AI and iOS Portfolio Case Studies',
				itemListElement: projects.map((project, index) => ({
					'@type': 'ListItem',
					position: index + 1,
					url: `${SITE_URL}/projects/${project.slug}`,
					name: project.title,
					description: project.description
				}))
			},
			{
				'@type': 'BreadcrumbList',
				itemListElement: [
					{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
					{ '@type': 'ListItem', position: 2, name: 'Archive', item: pageUrl }
				]
			}
		]
	};
</script>

<svelte:head>
	<title>{pageTitle}</title>
	<meta name="title" content={pageTitle} />
	<meta name="description" content={pageDescription} />
	<meta
		name="keywords"
		content="Ghulam Mohiuddin projects, AI app portfolio, LLM fine-tuning, iOS case studies, SwiftUI developer, FastAPI RAG projects, RoomPlan RealityKit"
	/>
	<meta name="robots" content="index, follow" />
	<link rel="canonical" href={pageUrl} />
	<link rel="alternate" type="text/plain" href="/llms.txt" title="LLMs summary for Ghulam Mohiuddin" />

	<meta property="og:type" content="website" />
	<meta property="og:url" content={pageUrl} />
	<meta property="og:title" content={pageTitle} />
	<meta property="og:description" content={pageDescription} />
	<meta property="og:image" content={ogImage} />
	<meta property="og:site_name" content="Ghulam Mohiuddin" />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={pageTitle} />
	<meta name="twitter:description" content={pageDescription} />
	<meta name="twitter:image" content={ogImage} />

	{@html `<script type="application/ld+json">${JSON.stringify(projectsSchema)}</script>`}
</svelte:head>

<div class="bg-carbon">
	<!-- Editorial Archive Header -->
	<section class="hairline-b py-16 md:py-24">
		<div class="mx-auto max-w-[1360px] px-6 md:px-12">
			<span class="mb-5 block font-mono text-[11px] tracking-[0.2em] uppercase text-stone">
				Archive · 2021 — 2026
			</span>
			<div class="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
				<div>
					<h1
						class="font-display font-normal leading-[0.98] tracking-[-0.04em] text-bone"
						style="font-size: clamp(48px, 6.5vw, 88px);"
					>
						Selected <span class="font-serif italic text-bronze">works</span><span
							class="text-bronze">.</span
						>
					</h1>
					<p class="mt-6 max-w-xl font-body text-[15px] leading-[1.8] text-stone">
						Production mobile systems, generative AI applications, and spatial computing tools
						architected and shipped across Apple platforms and Python cloud backends.
					</p>
				</div>

				<div
					class="flex flex-wrap items-center gap-6 font-mono text-[11px] tracking-[0.14em] uppercase"
					role="tablist"
					aria-label="Filter archive by category"
				>
					{#each filters as f}
						<button
							type="button"
							role="tab"
							aria-selected={activeFilter === f.id}
							onclick={() => (activeFilter = f.id)}
							class="cursor-pointer pb-1 transition-colors {activeFilter === f.id
								? 'border-b border-bronze text-bone'
								: 'text-stone hover:text-bone'}"
						>
							{f.label}
						</button>
					{/each}
				</div>
			</div>
		</div>
	</section>

	<!-- Architectural Two-Column Exhibition Grid -->
	<section class="py-12 md:py-20">
		<div class="mx-auto max-w-[1360px] px-6 md:px-12">
			<div class="hairline-t hairline-l grid grid-cols-1 md:grid-cols-2">
				{#each filteredProjects as project}
					{@const previewUrl = project.screenshots[0] ? resolveAssetUrl(project.screenshots[0]) : ''}
					<article class="hairline-r hairline-b group flex flex-col justify-between bg-carbon p-8 transition-colors duration-300 hover:bg-folio sm:p-10">
						<div>
							<div class="mb-6 flex items-center justify-between font-mono text-[11px] tracking-[0.14em] uppercase">
								<span class="text-stone">{project.index} / {project.categoryLabel}</span>
								<span class="text-bronze">{project.status}</span>
							</div>

							<!-- Compact Museum Hardware Preview -->
							{#if previewUrl}
								<a
									href={`/projects/${project.slug}`}
									class="noir-plinth hairline-all mb-8 flex items-center justify-center overflow-hidden px-6 pt-8 pb-6"
								>
									<div
										class="hardware-frame w-[176px] transition-transform duration-500 group-hover:-translate-y-1.5"
									>
										<div class="hardware-screen aspect-[9/19.4] bg-carbon">
											<img
												src={previewUrl}
												alt={`${project.title} iOS interface preview`}
												class="h-full w-full object-cover object-top"
												loading="lazy"
											/>
										</div>
									</div>
								</a>
							{/if}

							<a href={`/projects/${project.slug}`} class="block">
								<h2 class="font-serif text-4xl font-normal tracking-[-0.015em] text-bone transition-colors group-hover:text-bronze">
									{project.title}
								</h2>
							</a>
							<p class="mt-2 font-mono text-[11px] tracking-[0.1em] uppercase text-stone">
								{project.tagline}
							</p>
							<p class="mt-4 font-body text-sm leading-[1.78] text-stone">
								{project.description}
							</p>
						</div>

						<div class="hairline-t mt-8 flex flex-wrap items-center justify-between gap-4 pt-5">
							<span class="font-mono text-[11px] text-muted-stone">
								{project.technologies.slice(0, 4).join(' · ')}
							</span>

							<div class="flex items-center gap-5 font-mono text-[11px] tracking-[0.12em] uppercase">
								{#if project.appStoreUrl}
									<a
										href={project.appStoreUrl}
										target="_blank"
										rel="noopener noreferrer"
										class="text-stone transition-colors hover:text-bone"
									>
										App Store ↗
									</a>
								{/if}
								<a
									href={`/projects/${project.slug}`}
									class="text-bronze transition-colors hover:text-bone"
								>
									Case Study ↗
								</a>
							</div>
						</div>
					</article>
				{/each}
			</div>
		</div>
	</section>
</div>

<script lang="ts">
	import { projects, type Project, type ProjectCategory } from '$lib/data';
	import { resolveAssetUrl } from '$lib/utils/assets';

	type FilterOption = 'all' | ProjectCategory;

	const filters: { id: FilterOption; label: string }[] = [
		{ id: 'all', label: `All (${String(projects.length).padStart(2, '0')})` },
		{ id: 'ai', label: 'AI & LLMs' },
		{ id: 'ios', label: 'Native iOS' },
		{ id: 'spatial', label: 'Spatial 3D' }
	];

	let activeFilter = $state<FilterOption>('all');
	let activeSlug = $state<string>(projects[0].slug);

	let filteredProjects = $derived(
		activeFilter === 'all' ? projects : projects.filter((p) => p.category === activeFilter)
	);

	let activeProject = $derived<Project>(
		filteredProjects.find((p) => p.slug === activeSlug) ?? filteredProjects[0] ?? projects[0]
	);

	function setFilter(filter: FilterOption) {
		activeFilter = filter;
		const nextList = filter === 'all' ? projects : projects.filter((p) => p.category === filter);
		if (nextList.length > 0 && !nextList.some((p) => p.slug === activeSlug)) {
			activeSlug = nextList[0].slug;
		}
	}

	let primaryScreenshot = $derived(
		activeProject.screenshots[0] ? resolveAssetUrl(activeProject.screenshots[0]) : ''
	);
	let secondaryScreenshot = $derived(
		activeProject.screenshots[1] ? resolveAssetUrl(activeProject.screenshots[1]) : ''
	);
</script>

<section id="work" class="hairline-b py-20 md:py-28">
	<div class="mx-auto max-w-[1360px] px-6 md:px-12">
		<!-- Section Header -->
		<div class="hairline-b flex flex-wrap items-baseline justify-between gap-5 pb-6">
			<span class="font-mono text-[11px] tracking-[0.2em] uppercase text-stone">
				01 / Selected Works
			</span>

			<div
				class="flex flex-wrap items-center gap-6 font-mono text-[11px] tracking-[0.14em] uppercase"
				role="tablist"
				aria-label="Filter projects by discipline"
			>
				{#each filters as f}
					<button
						type="button"
						role="tab"
						aria-selected={activeFilter === f.id}
						onclick={() => setFilter(f.id)}
						class="cursor-pointer pb-1 transition-colors {activeFilter === f.id
							? 'border-b border-bronze text-bone'
							: 'text-stone hover:text-bone'}"
					>
						{f.label}
					</button>
				{/each}
			</div>

			<span class="hidden font-serif text-lg italic text-stone sm:inline">(2021 — 2026)</span>
		</div>

		<!-- Exhibition Split -->
		<div class="grid grid-cols-1 items-start gap-12 pt-10 lg:grid-cols-12 lg:gap-16">
			<!-- Left: Sculptural Typographic Index -->
			<div class="lg:col-span-6">
				{#each filteredProjects as project}
					{@const isActive = project.slug === activeProject.slug}
					<div
						class="hairline-b group flex flex-col py-6 transition-all duration-300 {isActive
							? 'pl-2.5'
							: 'hover:pl-2.5'}"
					>
						<div class="flex items-baseline justify-between gap-4">
							<button
								type="button"
								onmouseenter={() => (activeSlug = project.slug)}
								onclick={() => (activeSlug = project.slug)}
								class="flex flex-1 cursor-pointer items-baseline gap-5 text-left"
							>
								<span
									class="font-serif text-2xl transition-colors sm:text-3xl {isActive
										? 'text-bone'
										: 'text-muted-stone group-hover:text-stone'}"
								>
									{project.index}
								</span>

								<div class="min-w-0">
									<div class="flex items-center gap-3">
										<span
											class="font-serif text-3xl tracking-[-0.015em] transition-colors sm:text-[38px] {isActive
												? 'text-bone'
												: 'text-stone group-hover:text-bone'}"
										>
											{project.title}
										</span>
										{#if isActive}
											<span class="inline-block h-1.5 w-1.5 rounded-full bg-bronze"></span>
										{/if}
									</div>

									{#if isActive}
										<p class="mt-2 font-mono text-[11px] leading-relaxed text-stone">
											{project.technologies.slice(0, 5).join(' · ')}
										</p>
									{/if}
								</div>
							</button>

							<a
								href={`/projects/${project.slug}`}
								class="shrink-0 font-mono text-[11px] tracking-[0.12em] uppercase transition-colors {isActive
									? 'text-bronze hover:text-bone'
									: 'text-muted-stone group-hover:text-stone'}"
								aria-label={`Read ${project.title} case study`}
							>
								{project.categoryLabel.split('·')[0].trim()}
								{#if isActive}
									<span class="ml-1">↗</span>
								{/if}
							</a>
						</div>
					</div>
				{/each}

				<div class="mt-8 flex items-center justify-between">
					<a href="/projects" class="editorial-link text-sm text-bone">
						<span>View Full Archive ({String(projects.length).padStart(2, '0')} Case Studies)</span>
						<span class="text-bronze">→</span>
					</a>
				</div>
			</div>

			<!-- Right: Matte Obsidian Museum Hardware Plinth -->
			<div class="lg:sticky lg:top-24 lg:col-span-6">
				{#key activeProject.slug}
					<div class="noir-plinth hairline-all animate-editorial p-7 sm:p-10">
						<div
							class="mb-8 flex items-center justify-between font-mono text-[11px] tracking-[0.14em] uppercase text-stone"
						>
							<span>FIG. {activeProject.index} — {activeProject.title}</span>
							<span class="text-bronze">{activeProject.status}</span>
						</div>

						<!-- Hardware Device Showcase -->
						<div class="flex items-end justify-center gap-5 py-2">
							{#if primaryScreenshot}
								<div class="hardware-frame w-[200px] sm:w-[228px]">
									<div class="hardware-screen aspect-[9/19.4] bg-carbon">
										<img
											src={primaryScreenshot}
											alt={`${activeProject.title} primary iOS screen`}
											class="h-full w-full object-cover object-top"
											loading="eager"
										/>
									</div>
								</div>
							{/if}

							{#if secondaryScreenshot}
								<div class="hardware-frame hidden w-[184px] opacity-85 sm:block">
									<div class="hardware-screen aspect-[9/19.4] bg-carbon">
										<img
											src={secondaryScreenshot}
											alt={`${activeProject.title} secondary iOS screen`}
											class="h-full w-full object-cover object-top"
											loading="lazy"
										/>
									</div>
								</div>
							{/if}
						</div>

						<!-- Architectural Pedestal Shadow -->
						<div
							class="mx-auto mt-1 h-3 w-4/5 bg-gradient-to-b from-[#1c1b19] to-transparent opacity-80"
						></div>

						<!-- Caption & Actions -->
						<div
							class="hairline-t mt-8 flex flex-col justify-between gap-5 pt-6 sm:flex-row sm:items-end"
						>
							<div class="max-w-md">
								<p class="font-body text-sm leading-relaxed text-bone">
									{activeProject.description}
								</p>
								<p class="mt-2 font-mono text-[11px] text-stone">
									{activeProject.role} · {activeProject.year}
								</p>
							</div>

							<div class="flex shrink-0 items-center gap-4">
								{#if activeProject.appStoreUrl}
									<a
										href={activeProject.appStoreUrl}
										target="_blank"
										rel="noopener noreferrer"
										class="font-mono text-[11px] tracking-[0.12em] uppercase text-stone transition-colors hover:text-bone"
									>
										App Store ↗
									</a>
								{/if}
								<a
									href={`/projects/${activeProject.slug}`}
									class="hairline-all px-4 py-2.5 font-mono text-[11px] tracking-[0.12em] uppercase text-bone transition-colors hover:border-bronze hover:text-bronze"
								>
									Case Study ↗
								</a>
							</div>
						</div>
					</div>
				{/key}
			</div>
		</div>
	</div>
</section>

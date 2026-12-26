<script lang="ts">
	import profilePortrait from '$lib/assets/profile.webp';
	import WorkExhibition from '$lib/components/WorkExhibition.svelte';
	import AtelierAI from '$lib/components/AtelierAI.svelte';
	import { commandPalette } from '$lib/stores/commandPalette.svelte';
	import { CONTACT_EMAIL, SITE_URL } from '$lib/constants';
	import {
		experience,
		faqItems,
		practicePillars,
		projects,
		reviews,
		skillCategories,
		socialLinks
	} from '$lib/data';

	let reviewIdx = $state(0);
	let openFaqIdx = $state<number | null>(0);

	const appStoreCount = projects.filter((p) => Boolean(p.appStoreUrl)).length;

	function nextReview() {
		reviewIdx = (reviewIdx + 1) % reviews.length;
	}

	function prevReview() {
		reviewIdx = (reviewIdx - 1 + reviews.length) % reviews.length;
	}

	let currentReview = $derived(reviews[reviewIdx]);

	const siteTitle = 'Ghulam Mohiuddin | AI Engineer, LLM Developer & Senior iOS Architect';
	const siteDescription =
		'Ghulam Mohiuddin is an AI Engineer, LLM developer, and Senior iOS Architect building production RAG pipelines, FastAPI backends, and App Store-shipped SwiftUI & RealityKit apps.';
	const ogImage = `${SITE_URL}/og-image.png`;

	const sameAs = [
		socialLinks.github,
		socialLinks.linkedin,
		socialLinks.fiverr,
		socialLinks.upwork,
		socialLinks.contra
	];

	const knowsAbout = [
		...skillCategories.flatMap((category) => category.skills),
		'AI Engineering',
		'iOS Architecture',
		'SwiftUI Apps',
		'LLM Applications',
		'Retrieval Augmented Generation',
		'RoomPlan & RealityKit'
	];

	const homeSchema = {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'Person',
				'@id': `${SITE_URL}/#person`,
				name: 'Ghulam Mohiuddin',
				url: SITE_URL,
				image: ogImage,
				jobTitle: ['AI Engineer', 'LLM Developer', 'Senior iOS Architect'],
				description: siteDescription,
				email: CONTACT_EMAIL,
				address: {
					'@type': 'PostalAddress',
					addressLocality: 'Lahore',
					addressCountry: 'PK'
				},
				worksFor: {
					'@type': 'Organization',
					name: 'iParagons Tech'
				},
				knowsAbout,
				sameAs
			},
			{
				'@type': 'WebSite',
				'@id': `${SITE_URL}/#website`,
				url: SITE_URL,
				name: 'Ghulam Mohiuddin — AI & iOS Architecture',
				description: siteDescription,
				inLanguage: 'en',
				publisher: { '@id': `${SITE_URL}/#person` }
			},
			{
				'@type': 'ProfessionalService',
				'@id': `${SITE_URL}/#services`,
				name: 'AI Engineering & Senior iOS Architecture by Ghulam Mohiuddin',
				url: SITE_URL,
				image: ogImage,
				areaServed: 'Worldwide',
				serviceType: [
					'AI engineering',
					'LLM application development',
					'RAG pipeline development',
					'iOS app architecture',
					'SwiftUI development',
					'UIKit to SwiftUI modernization',
					'FastAPI backend development'
				],
				aggregateRating: {
					'@type': 'AggregateRating',
					ratingValue: '5.0',
					bestRating: '5',
					ratingCount: String(reviews.length)
				},
				review: reviews.map((r) => ({
					'@type': 'Review',
					author: { '@type': 'Person', name: r.name },
					reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
					reviewBody: r.text
				})),
				provider: { '@id': `${SITE_URL}/#person` }
			},
			{
				'@type': 'ItemList',
				'@id': `${SITE_URL}/#featured-projects`,
				name: 'Selected AI and iOS Products by Ghulam Mohiuddin',
				itemListElement: projects.map((project, index) => ({
					'@type': 'ListItem',
					position: index + 1,
					url: `${SITE_URL}/projects/${project.slug}`,
					name: project.title,
					description: project.description
				}))
			},
			{
				'@type': 'FAQPage',
				'@id': `${SITE_URL}/#faq`,
				mainEntity: faqItems.map((item) => ({
					'@type': 'Question',
					name: item.question,
					acceptedAnswer: {
						'@type': 'Answer',
						text: item.answer
					}
				}))
			}
		]
	};
</script>

<svelte:head>
	<title>{siteTitle}</title>
	<meta name="title" content={siteTitle} />
	<meta name="description" content={siteDescription} />
	<meta
		name="keywords"
		content="Ghulam Mohiuddin, AI Engineer, Senior iOS Architect, LLM Developer, RAG Developer, SwiftUI Developer, Python FastAPI Developer, RoomPlan ARKit Developer, Mobile AI Engineer"
	/>
	<meta name="author" content="Ghulam Mohiuddin" />
	<meta name="robots" content="index, follow" />
	<meta
		name="googlebot"
		content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
	/>
	<link rel="canonical" href="{SITE_URL}/" />
	<link rel="alternate" type="text/plain" href="/llms.txt" title="LLMs summary for Ghulam Mohiuddin" />
	<link
		rel="alternate"
		type="text/plain"
		href="/llms-full.txt"
		title="Full LLM architectural dossier for Ghulam Mohiuddin"
	/>
	<link rel="alternate" type="text/plain" href="/ai.txt" title="AI-readable profile for Ghulam Mohiuddin" />

	<meta property="og:type" content="website" />
	<meta property="og:url" content="{SITE_URL}/" />
	<meta property="og:title" content={siteTitle} />
	<meta property="og:description" content={siteDescription} />
	<meta property="og:image" content={ogImage} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:site_name" content="Ghulam Mohiuddin" />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:url" content="{SITE_URL}/" />
	<meta name="twitter:title" content={siteTitle} />
	<meta name="twitter:description" content={siteDescription} />
	<meta name="twitter:image" content={ogImage} />

	{@html `<script type="application/ld+json">${JSON.stringify(homeSchema)}</script>`}
</svelte:head>

<!-- HERO — NOIR MONOGRAPH -->
<section class="hairline-b relative overflow-hidden bg-carbon">
	<div class="mx-auto max-w-[1360px] px-6 pt-12 pb-14 md:px-12 md:pt-20 md:pb-20">
		<div class="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-6">
			<!-- Left: Monumental Mixed Editorial Typography -->
			<div class="animate-editorial relative z-20 lg:col-span-7">
				<p class="mb-7 font-mono text-[11px] tracking-[0.22em] uppercase text-stone">
					Principal AI Engineer &amp; Senior iOS Architect
				</p>

				<h1
					class="font-display font-normal leading-[0.94] tracking-[-0.04em] text-bone"
					style="font-size: clamp(54px, 7.2vw, 108px);"
				>
					Architecting<br />
					<span class="font-serif italic font-normal tracking-[-0.015em] text-bronze">
						intelligent
					</span><br />
					iOS systems<span class="text-bronze">.</span>
				</h1>

				<p class="mt-9 max-w-[490px] font-body text-[15px] leading-[1.82] text-stone">
					Designing production LLM &amp; RAG backends in Python and shipping App Store native
					software in SwiftUI, SwiftData, and RealityKit — crafted with architectural restraint for
					founders who demand enduring quality.
				</p>

				<div class="mt-10 flex flex-wrap items-center gap-8 text-sm">
					<a href="#atelier-ai" class="editorial-link text-bone">
						<span>Draft an AI Architecture Brief</span>
						<span class="text-bronze">→</span>
					</a>
					<a
						href="#work"
						class="font-mono text-[11px] tracking-[0.14em] uppercase text-stone transition-colors hover:text-bone"
					>
						Explore Selected Works ↓
					</a>
				</div>
			</div>

			<!-- Right: Frameless Chiaroscuro Studio Portrait -->
			<div class="relative z-10 lg:col-span-5">
				<div class="relative mx-auto aspect-[4/4.6] max-w-[460px] overflow-hidden lg:ml-auto">
					<!-- Subtle warm bronze studio rim glow behind subject -->
					<div
						class="pointer-events-none absolute inset-0"
						style="background: radial-gradient(circle at 52% 35%, rgba(196, 164, 124, 0.14) 0%, transparent 65%);"
					></div>

					<img
						src={profilePortrait}
						alt="Ghulam Mohiuddin — AI Engineer and Senior iOS Architect"
						width="960"
						height="960"
						fetchpriority="high"
						class="h-full w-full object-cover object-top"
						style="filter: contrast(1.07) brightness(0.86) saturate(0.76);"
					/>

					<!-- Seamless multi-edge chiaroscuro fade into #0B0B0A carbon -->
					<div
						class="pointer-events-none absolute inset-0"
						style="background:
							linear-gradient(to right, #0B0B0A 0%, rgba(11,11,10,0.45) 18%, transparent 45%),
							linear-gradient(to left, #0B0B0A 0%, rgba(11,11,10,0.35) 14%, transparent 38%),
							linear-gradient(to bottom, #0B0B0A 0%, rgba(11,11,10,0.28) 12%, transparent 32%),
							linear-gradient(to top, #0B0B0A 0%, rgba(11,11,10,0.68) 18%, transparent 44%);"
					></div>
				</div>
			</div>
		</div>
	</div>

	<!-- Bottom Architectural Strip & Live ⌘K Concierge Launcher -->
	<div class="hairline-t">
		<div
			class="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-4 px-6 py-5 md:grid-cols-3 md:px-12"
		>
			<p class="font-body text-xs leading-relaxed text-stone">
				Production LLMs, RAG pipelines &amp; App Store native software.
			</p>

			<button
				type="button"
				id="hero-ask-ai-bar"
				onclick={() => commandPalette.show()}
				class="hairline-all group flex cursor-pointer items-center justify-between gap-3 bg-folio/80 px-4 py-2.5 text-left transition-colors hover:border-bronze/60"
			>
				<span class="flex min-w-0 items-center gap-3">
					<span class="shrink-0 font-mono text-[11px] text-bronze">⌘K</span>
					<span class="truncate text-xs text-stone transition-colors group-hover:text-bone">
						Ask AI about my architecture or scope a project...
					</span>
				</span>
				<span class="font-mono text-xs text-muted-stone transition-colors group-hover:text-bronze">
					↵
				</span>
			</button>

			<div
				class="font-mono text-[11px] tracking-[0.14em] uppercase text-stone md:text-right"
				style="font-variant-numeric: tabular-nums;"
			>
				<span class="text-bone">0{appStoreCount}</span> App Store Apps &nbsp;·&nbsp;
				<span class="text-bronze">5.0</span> Rated
			</div>
		</div>
	</div>
</section>

<!-- 01 / SELECTED WORKS — NOIR HARDWARE EXHIBITION -->
<WorkExhibition />

<!-- 02 / ATELIER AI — PRIVATE TECHNICAL MEMORANDUM -->
<AtelierAI />

<!-- 03 / THE PRACTICE — SWISS 3-COLUMN HAIRLINE GRID -->
<section id="practice" class="hairline-b py-20 md:py-28">
	<div class="mx-auto max-w-[1360px] px-6 md:px-12">
		<div class="hairline-b flex flex-wrap items-end justify-between gap-6 pb-10">
			<div>
				<span class="mb-4 block font-mono text-[11px] tracking-[0.2em] uppercase text-stone">
					03 / The Practice
				</span>
				<h2
					class="font-display font-normal leading-[1.06] tracking-[-0.03em] text-bone"
					style="font-size: clamp(32px, 4.4vw, 54px);"
				>
					Core capabilities &amp; <span class="font-serif italic text-bronze">engagement</span> discipline.
				</h2>
			</div>
			<span class="font-mono text-[11px] tracking-[0.14em] uppercase text-stone">
				{experience[0].company} ({experience[0].duration}) · Independent Advisory
			</span>
		</div>

		<div class="hairline-b grid grid-cols-1 lg:grid-cols-3">
			{#each practicePillars as pillar, i}
				<div
					class="py-10 {i === 0
						? 'lg:pr-10 lg:hairline-r'
						: i === 1
							? 'hairline-t lg:border-t-0 lg:px-10 lg:hairline-r'
							: 'hairline-t lg:border-t-0 lg:pl-10'}"
				>
					<p class="mb-4 font-mono text-[11px] tracking-[0.16em] uppercase text-bronze">
						{pillar.index} / {pillar.label}
					</p>
					<h3 class="mb-3 font-display text-2xl font-normal tracking-[-0.02em] text-bone">
						{pillar.title}
					</h3>
					<p class="mb-6 font-mono text-[11px] leading-relaxed text-stone">
						{pillar.stackSummary}
					</p>
					<ul class="space-y-3 font-body text-sm leading-relaxed text-stone">
						{#each pillar.disciplines as line}
							<li class="flex gap-2.5">
								<span class="text-bronze">—</span>
								<span>{line}</span>
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>

		<!-- Tenure & Leadership Line -->
		{#each experience as exp}
			<div class="grid grid-cols-1 gap-6 pt-10 md:grid-cols-12 md:items-baseline">
				<span class="font-mono text-[11px] tracking-[0.16em] uppercase text-muted-stone md:col-span-3">
					{exp.duration}
				</span>
				<div class="md:col-span-6">
					<h3 class="font-display text-xl font-normal text-bone">
						{exp.role} <span class="text-stone">at</span>
						<span class="font-serif italic text-bronze">{exp.company}</span>
					</h3>
					<p class="mt-2 font-body text-sm leading-relaxed text-stone">{exp.description}</p>
				</div>
				<p class="font-mono text-[11px] tracking-[0.12em] uppercase text-stone md:col-span-3 md:text-right">
					{exp.location}
				</p>
			</div>
		{/each}
	</div>
</section>

<!-- 04 / CLIENT ENDORSEMENTS — EDITORIAL PULL-QUOTE -->
<section id="endorsements" class="hairline-b py-20 md:py-28">
	<div class="mx-auto max-w-[1360px] px-6 md:px-12">
		<div class="mb-12 flex items-center justify-between gap-4">
			<span class="font-mono text-[11px] tracking-[0.2em] uppercase text-stone">
				04 / Client Endorsements
			</span>

			<div class="flex items-center gap-5 font-mono text-xs text-stone">
				<span class="text-bone" style="font-variant-numeric: tabular-nums;">
					{String(reviewIdx + 1).padStart(2, '0')} / {String(reviews.length).padStart(2, '0')}
				</span>
				<div class="flex items-center gap-2">
					<button
						type="button"
						onclick={prevReview}
						class="hairline-all flex h-9 w-9 cursor-pointer items-center justify-center transition-colors hover:border-bronze hover:text-bone"
						aria-label="Previous client endorsement"
					>
						←
					</button>
					<button
						type="button"
						onclick={nextReview}
						class="hairline-all flex h-9 w-9 cursor-pointer items-center justify-center transition-colors hover:border-bronze hover:text-bone"
						aria-label="Next client endorsement"
					>
						→
					</button>
				</div>
			</div>
		</div>

		{#key reviewIdx}
			<div class="animate-editorial max-w-[1040px]">
				<div class="mb-2 select-none font-serif text-7xl leading-none text-bronze">“</div>
				<blockquote
					class="font-serif italic font-normal leading-[1.3] text-bone"
					style="font-size: clamp(26px, 3.6vw, 44px);"
				>
					{currentReview.text}
				</blockquote>

				<div class="hairline-t mt-10 flex flex-wrap items-center justify-between gap-4 pt-6">
					<div>
						<p class="font-mono text-xs tracking-[0.18em] uppercase text-bone">
							{currentReview.name}
						</p>
						<p class="mt-1 font-mono text-[11px] tracking-[0.12em] uppercase text-stone">
							{currentReview.role} — {currentReview.company}
						</p>
					</div>

					{#if currentReview.projectSlug}
						<a
							href={`/projects/${currentReview.projectSlug}`}
							class="editorial-link font-mono text-[11px] tracking-[0.14em] uppercase text-bronze"
						>
							<span>Inspect {currentReview.company} Case Study</span>
							<span>↗</span>
						</a>
					{:else}
						<span class="font-mono text-[11px] tracking-[0.14em] uppercase text-bronze">
							Verified Client Engagement · 5.0
						</span>
					{/if}
				</div>
			</div>
		{/key}
	</div>
</section>

<!-- 04B / EXECUTIVE FAQ (Answer-First SEO & GEO Block) -->
<section class="py-16 md:py-24">
	<div class="mx-auto max-w-[1360px] px-6 md:px-12">
		<div class="grid grid-cols-1 gap-10 lg:grid-cols-12">
			<div class="lg:col-span-4">
				<span class="mb-3 block font-mono text-[11px] tracking-[0.2em] uppercase text-stone">
					Briefing Notes
				</span>
				<h2 class="font-display text-3xl font-normal tracking-[-0.025em] text-bone">
					Frequently asked by <span class="font-serif italic text-bronze">founders</span>.
				</h2>
			</div>

			<div class="divide-y divide-bone/10 hairline-t hairline-b lg:col-span-8">
				{#each faqItems as item, idx}
					{@const isOpen = openFaqIdx === idx}
					<div class="py-5">
						<button
							type="button"
							onclick={() => (openFaqIdx = isOpen ? null : idx)}
							class="flex w-full cursor-pointer items-center justify-between gap-6 text-left"
							aria-expanded={isOpen}
						>
							<span class="font-display text-lg font-normal text-bone">{item.question}</span>
							<span class="shrink-0 font-mono text-xs text-bronze">{isOpen ? '−' : '+'}</span>
						</button>
						{#if isOpen}
							<p class="mt-3 max-w-2xl font-body text-sm leading-[1.8] text-stone">
								{item.answer}
							</p>
						{/if}
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>

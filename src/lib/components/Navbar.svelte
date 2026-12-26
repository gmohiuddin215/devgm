<script lang="ts">
	import { page } from '$app/stores';
	import { commandPalette } from '$lib/stores/commandPalette.svelte';

	const navLinks = [
		{ href: '/projects', label: 'Work (08)' },
		{ href: '/#atelier-ai', label: 'Atelier AI' },
		{ href: '/#practice', label: 'Practice' },
		{ href: '/#endorsements', label: 'Endorsements' },
		{ href: '/#inquire', label: 'Inquire' }
	];

	let pathname = $derived($page.url.pathname);
	let mobileOpen = $state(false);

	function isActive(href: string) {
		if (href === '/projects') return pathname.startsWith('/projects');
		return false;
	}

	function closeMobile() {
		mobileOpen = false;
	}
</script>

<header class="sticky top-0 z-40 hairline-b bg-carbon/90 backdrop-blur-md">
	<div class="mx-auto flex h-16 max-w-[1360px] items-center justify-between px-6 md:px-12">
		<a
			href="/"
			class="font-mono text-[11px] tracking-[0.22em] uppercase text-bone transition-colors hover:text-bronze"
		>
			Ghulam Mohiuddin<span class="text-bronze">.</span>
		</a>

		<nav aria-label="Primary navigation" class="hidden items-center gap-9 md:flex">
			{#each navLinks as link}
				<a
					href={link.href}
					class="font-mono text-[11px] tracking-[0.16em] uppercase transition-colors duration-200 {isActive(
						link.href
					)
						? 'text-bone border-b border-bronze pb-0.5'
						: 'text-stone hover:text-bone'}"
				>
					{link.label}
				</a>
			{/each}
		</nav>

		<div class="flex items-center gap-3">
			<button
				type="button"
				id="nav-ask-ai-btn"
				onclick={() => commandPalette.show()}
				class="hairline-all flex cursor-pointer items-center gap-2 px-3 py-1.5 font-mono text-[11px] tracking-[0.12em] text-stone transition-colors hover:border-bronze/60 hover:text-bone"
				aria-label="Open Atelier AI Concierge"
			>
				<span class="text-bronze">⌘K</span>
				<span class="hidden sm:inline">Ask AI</span>
			</button>

			<button
				type="button"
				id="nav-mobile-toggle"
				onclick={() => (mobileOpen = !mobileOpen)}
				class="hairline-all flex h-8 w-8 cursor-pointer items-center justify-center text-stone transition-colors hover:text-bone md:hidden"
				aria-label="Toggle navigation menu"
				aria-expanded={mobileOpen}
			>
				{#if mobileOpen}
					<span class="font-mono text-xs">✕</span>
				{:else}
					<span class="font-mono text-xs">≡</span>
				{/if}
			</button>
		</div>
	</div>
</header>

{#if mobileOpen}
	<div
		class="fixed inset-0 top-16 z-30 flex flex-col justify-between bg-carbon/98 px-6 py-10 backdrop-blur-xl md:hidden"
	>
		<div class="flex flex-col divide-y divide-bone/10">
			{#each navLinks as link, i}
				<a
					href={link.href}
					onclick={closeMobile}
					class="flex items-baseline justify-between py-5 font-serif text-3xl text-bone transition-colors hover:text-bronze"
				>
					<span>{link.label}</span>
					<span class="font-mono text-[11px] text-stone">0{i + 1}</span>
				</a>
			{/each}
		</div>

		<button
			type="button"
			onclick={() => {
				closeMobile();
				commandPalette.show();
			}}
			class="hairline-all flex w-full cursor-pointer items-center justify-between bg-folio px-4 py-3.5 font-mono text-xs text-stone"
		>
			<span><span class="text-bronze">⌘K</span> &nbsp;Ask Atelier AI anything...</span>
			<span>↵</span>
		</button>
	</div>
{/if}

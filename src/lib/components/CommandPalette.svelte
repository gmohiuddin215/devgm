<script lang="ts">
	import { commandPalette } from '$lib/stores/commandPalette.svelte';
	import { deterministicConcierge, type ConciergeResponse } from '$lib/utils/atelierEngine';

	const suggestedQueries = [
		'Has he shipped SwiftUI apps with OpenAI and subscriptions?',
		'Show me his ARKit & 3D scanning work',
		'What is his Python, FastAPI & RAG stack?',
		'Can he modernize a legacy UIKit app?'
	];

	let query = $state('');
	let loading = $state(false);
	let result = $state<ConciergeResponse | null>(null);
	let inputEl = $state<HTMLInputElement | undefined>(undefined);

	$effect(() => {
		if (commandPalette.open) {
			if (commandPalette.initialQuery) {
				query = commandPalette.initialQuery;
				commandPalette.initialQuery = '';
				askConcierge(query);
			}
			setTimeout(() => inputEl?.focus(), 30);
		}
	});

	async function askConcierge(q: string) {
		const cleaned = q.trim();
		if (!cleaned) {
			result = null;
			return;
		}
		loading = true;
		try {
			const res = await fetch('/api/architect', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ mode: 'concierge', prompt: cleaned })
			});
			if (res.ok) {
				result = await res.json();
			} else {
				result = deterministicConcierge(cleaned);
			}
		} catch {
			result = deterministicConcierge(cleaned);
		} finally {
			loading = false;
		}
	}

	function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		askConcierge(query);
	}

	function handleKeydown(e: KeyboardEvent) {
		if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
			e.preventDefault();
			commandPalette.toggle();
		} else if (e.key === 'Escape' && commandPalette.open) {
			commandPalette.close();
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} />

{#if commandPalette.open}
	<div
		class="fixed inset-0 z-50 flex items-start justify-center bg-carbon/82 px-4 pt-[11vh] backdrop-blur-md"
		role="dialog"
		aria-modal="true"
		aria-label="Atelier AI Concierge"
		tabindex="-1"
		onkeydown={(e) => e.key === 'Escape' && commandPalette.close()}
		onclick={(e) => {
			if (e.target === e.currentTarget) commandPalette.close();
		}}
	>
		<div class="animate-editorial hairline-all w-full max-w-xl bg-folio shadow-2xl">
			<form onsubmit={handleSubmit} class="hairline-b flex items-center gap-3 px-5 py-4">
				<span class="shrink-0 font-mono text-xs text-bronze">⌘K</span>
				<input
					bind:this={inputEl}
					bind:value={query}
					type="text"
					placeholder="Ask about Ghulam's stack, App Store apps, or availability..."
					class="w-full min-w-0 bg-transparent text-sm text-bone placeholder:text-muted-stone focus:outline-none"
				/>
				{#if query.trim()}
					<button
						type="submit"
						class="shrink-0 cursor-pointer whitespace-nowrap font-mono text-[11px] tracking-[0.12em] uppercase text-bronze hover:text-bone"
					>
						{loading ? '...' : 'Ask ↵'}
					</button>
				{/if}
				<button
					type="button"
					onclick={() => commandPalette.close()}
					class="shrink-0 cursor-pointer whitespace-nowrap font-mono text-[11px] text-stone hover:text-bone"
				>
					ESC
				</button>
			</form>

			<div class="space-y-5 p-5">
				<div>
					<p class="mb-2.5 font-mono text-[10px] tracking-[0.16em] uppercase text-muted-stone">
						Suggested Queries
					</p>
					<div class="flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs">
						{#each suggestedQueries as suggestion}
							<button
								type="button"
								onclick={() => {
									query = suggestion;
									askConcierge(suggestion);
								}}
								class="cursor-pointer text-left text-stone transition-colors hover:text-bronze"
							>
								{suggestion}
							</button>
						{/each}
					</div>
				</div>

				<div class="hairline-t pt-4">
					{#if loading}
						<p class="font-mono text-xs text-stone">Consulting grounded portfolio index...</p>
					{:else if result}
						<p class="mb-2 font-mono text-[10px] tracking-[0.16em] uppercase text-bronze">
							Atelier AI · {result.headline}
						</p>
						<p class="font-body text-sm leading-relaxed text-bone">{result.answer}</p>

						{#if result.citations.length > 0}
							<div class="mt-4 space-y-2">
								{#each result.citations as item}
									<a
										href={`/projects/${item.slug}`}
										onclick={() => commandPalette.close()}
										class="hairline-all flex items-center justify-between px-3.5 py-2.5 text-xs transition-colors hover:border-bronze/50 hover:bg-obsidian"
									>
										<span class="font-medium text-bone">{item.title}</span>
										<span class="font-mono text-[11px] text-stone">{item.detail} ↗</span>
									</a>
								{/each}
							</div>
						{/if}
					{:else}
						<p class="mb-1.5 font-mono text-[10px] tracking-[0.16em] uppercase text-bronze">
							Atelier AI · Grounded Index
						</p>
						<p class="font-body text-sm leading-relaxed text-stone">
							Ask any technical or hiring question — answers are grounded strictly in Ghulam
							Mohiuddin's 8 shipped projects, App Store links, and production AI/iOS architecture.
						</p>
					{/if}
				</div>

				<div
					class="hairline-t flex flex-wrap items-center justify-between gap-4 pt-4 font-mono text-[11px] text-stone"
				>
					<div class="flex flex-wrap gap-5">
						<a href="/projects" onclick={() => commandPalette.close()} class="hover:text-bone">
							→ Archive (08)
						</a>
						<a
							href="/#atelier-ai"
							onclick={() => commandPalette.close()}
							class="hover:text-bone"
						>
							→ Draft Brief
						</a>
						<a href="/#inquire" onclick={() => commandPalette.close()} class="hover:text-bronze">
							→ Direct Email
						</a>
					</div>
					<span class="text-muted-stone">NOIR INDEX</span>
				</div>
			</div>
		</div>
	</div>
{/if}

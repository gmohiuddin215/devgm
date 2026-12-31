<script lang="ts">
	import { CONTACT_EMAIL } from '$lib/constants';
	import { deterministicBrief, type BriefResponse } from '$lib/utils/atelierEngine';

	type MemoSpec = Omit<BriefResponse, 'source'> & { source?: 'live-ai' | 'atelier-engine' };

	const presets = [
		{
			id: 'health',
			label: 'AI + SwiftUI MVP',
			prompt:
				'We are building a native iOS health coach with voice capture, RAG over clinical PDFs, and Apple subscriptions.',
			memo: {
				memoNumber: 'NO. 042',
				iosClient: 'SwiftUI, SwiftData, SiriKit, Adapty Subscriptions',
				intelligence: 'Python, FastAPI, LangChain, pgvector, OpenAI',
				horizon: '6–8 Weeks · Three Milestone Releases',
				precedent: [
					{ title: 'PureMetric', slug: 'puremetric', status: 'Live on App Store' },
					{ title: 'AI Smart Reminder', slug: 'ai-smart-reminder', status: 'Live on App Store' }
				],
				architectureNote:
					'OFFLINE-FIRST SWIFTDATA CACHE · STREAMING RAG RETRIEVAL · APP STORE REVIEW COMPLIANCE BUILT IN.'
			}
		},
		{
			id: 'uikit',
			label: 'UIKit Modernization',
			prompt:
				'We need to migrate our legacy UIKit iOS app to clean SwiftUI, eliminate memory leaks, and add AI-assisted search.',
			memo: {
				memoNumber: 'NO. 043',
				iosClient: 'SwiftUI Interop, UIKit Bridge, MVVM, Instruments Profiling',
				intelligence: 'OpenAI Embeddings, FastAPI Search Endpoint, Firebase',
				horizon: '4–6 Weeks · Zero-Regression Phased Migration',
				precedent: [{ title: 'Leaf Calendar', slug: 'leaf', status: 'Live on App Store' }],
				architectureNote:
					'INCREMENTAL UIKIT-TO-SWIFTUI BRIDGE · MEMORY-LEAK ELIMINATION · ZERO DISRUPTION TO LIVE USERS.'
			}
		},
		{
			id: 'rag',
			label: 'Custom RAG Engine',
			prompt:
				'We want a private enterprise RAG knowledge assistant backed by FastAPI, vector search, and a native iOS companion.',
			memo: {
				memoNumber: 'NO. 044',
				iosClient: 'SwiftUI, Streaming SSE Client, Keychain Auth, WidgetKit',
				intelligence: 'Python, FastAPI, LangChain, PostgreSQL + pgvector, Docker',
				horizon: '5–7 Weeks · Backend + Native iOS Release',
				precedent: [
					{ title: 'Sly AI', slug: 'slyai', status: 'Live on App Store' },
					{ title: 'Dark Finder', slug: 'darkfinder', status: 'Production Private' }
				],
				architectureNote:
					'HYBRID SEMANTIC + KEYWORD CHUNKING · CITATION-GROUNDED RESPONSES · LOW-LATENCY TOKEN STREAMING.'
			}
		},
		{
			id: 'finetune',
			label: 'LLM Fine-Tuning',
			prompt:
				'We want to fine-tune an open-weights LLM with LoRA/QLoRA on our domain dataset and serve it over a low-latency FastAPI backend for iOS.',
			memo: {
				memoNumber: 'NO. 046',
				iosClient: 'SwiftUI, Streaming SSE Client, Keychain Auth, Offline Cache',
				intelligence: 'Python, PyTorch, LoRA / QLoRA, Hugging Face, RunPod GPU, FastAPI',
				horizon: '4–6 Weeks · Dataset Prep, Fine-Tuning & Production Inference',
				precedent: [
					{ title: 'Mimic.me', slug: 'mimic-me', status: 'Live on App Store' },
					{ title: 'Sly AI', slug: 'slyai', status: 'Live on App Store' }
				],
				architectureNote:
					'CURATED DOMAIN DATASET · QUANTIZED LORA/QLORA ADAPTERS · BENCHMARKED EVAL HARNESS & DEDICATED GPU SERVING.'
			}
		},
		{
			id: 'spatial',
			label: 'RoomPlan 3D Spatial',
			prompt:
				'We need a LiDAR iOS app using Apple RoomPlan to scan interiors into 3D models and annotate structural findings.',
			memo: {
				memoNumber: 'NO. 045',
				iosClient: 'SwiftUI, RoomPlan, RealityKit, SceneKit, ARKit',
				intelligence: 'On-Device CoreML / Optional Gemini Vision Classification',
				horizon: '6–9 Weeks · Spatial Prototype to Field Release',
				precedent: [{ title: 'Multiroom 3D', slug: 'multiroom', status: 'Production Enterprise' }],
				architectureNote:
					'REAL-TIME LIDAR MESH CAPTURE · SYNCHRONIZED 2D FLOORPLAN & 3D DAMAGE MARKER COORDINATES.'
			}
		}
	];

	let activePresetId = $state('health');
	let promptText = $state(presets[0].prompt);
	let memo = $state<MemoSpec>(presets[0].memo);
	let loading = $state(false);
	let statusText = $state('');
	let copied = $state(false);
	let renderKey = $state(0);

	function selectPreset(preset: (typeof presets)[number]) {
		activePresetId = preset.id;
		promptText = preset.prompt;
		memo = preset.memo;
		statusText = '';
		copied = false;
		renderKey++;
	}

	async function draftMemorandum() {
		const cleaned = promptText.trim();
		if (!cleaned || loading) return;

		loading = true;
		statusText = 'Synthesizing specification...';
		copied = false;

		try {
			const res = await fetch('/api/architect', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ mode: 'brief', prompt: cleaned })
			});

			if (res.ok) {
				const data: MemoSpec = await res.json();
				memo = data;
				activePresetId = '';
				renderKey++;
				statusText =
					data.source === 'live-ai' ? 'Synthesized via Live Atelier AI.' : 'Specification drafted.';
			} else {
				memo = deterministicBrief(cleaned);
				activePresetId = '';
				renderKey++;
				statusText = 'Specification drafted.';
			}
		} catch {
			memo = deterministicBrief(cleaned);
			activePresetId = '';
			renderKey++;
			statusText = 'Specification drafted.';
		} finally {
			loading = false;
		}
	}

	let mailtoHref = $derived.by(() => {
		const subject = `Architecture Inquiry — ${memo.memoNumber}`;
		const body = [
			'Hi Ghulam,',
			'',
			'I drafted the following technical brief on ghulammohiuddin.com:',
			'',
			`Product Brief:\n${promptText}`,
			'',
			`Technical Memorandum (${memo.memoNumber}):`,
			`- iOS Client: ${memo.iosClient}`,
			`- Intelligence: ${memo.intelligence}`,
			`- Horizon: ${memo.horizon}`,
			`- Precedent: ${memo.precedent.map((p) => p.title).join(', ')}`,
			'',
			'Let us schedule a brief call to discuss next steps.'
		].join('\n');

		return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
	});

	async function copyBrief() {
		const text = `Brief (${memo.memoNumber})\nIdea: ${promptText}\niOS Client: ${memo.iosClient}\nIntelligence: ${memo.intelligence}\nHorizon: ${memo.horizon}`;
		try {
			await navigator.clipboard.writeText(text);
			copied = true;
			setTimeout(() => (copied = false), 2500);
		} catch {
			copied = false;
		}
	}
</script>

<section id="atelier-ai" class="hairline-b py-20 md:py-28">
	<div class="mx-auto max-w-[1360px] px-6 md:px-12">
		<div class="hairline-b pb-12">
			<span class="mb-5 block font-mono text-[11px] tracking-[0.2em] uppercase text-stone">
				02 / Atelier AI · Private Scoping
			</span>
			<h2
				class="font-display font-normal leading-[1.02] tracking-[-0.035em] text-bone"
				style="font-size: clamp(38px, 5.2vw, 68px);"
			>
				Scope an <span class="font-serif italic text-bronze">architecture</span>, privately.
			</h2>
		</div>

		<div class="grid grid-cols-1 lg:grid-cols-12">
			<!-- Left column: Open-obsidian editorial brief input -->
			<div class="flex flex-col justify-between gap-8 py-10 lg:col-span-6 lg:pr-12 lg:hairline-r">
				<div>
					<label
						for="atelier-brief-input"
						class="mb-6 block font-mono text-[11px] tracking-[0.16em] uppercase text-stone"
					>
						01 / Product Brief — Describe your system objectives
					</label>

					<textarea
						id="atelier-brief-input"
						bind:value={promptText}
						rows="4"
						maxlength="550"
						placeholder="Describe the native iOS app or AI system you want to build..."
						class="hairline-b w-full resize-none bg-transparent pb-4 font-serif text-2xl leading-[1.42] text-bone placeholder:text-muted-stone focus:border-bronze focus:outline-none sm:text-[28px]"
					></textarea>

					<div class="mt-6">
						<p class="mb-3 font-mono text-[11px] tracking-[0.12em] uppercase text-muted-stone">
							Or select a precedent scenario:
						</p>
						<div class="flex flex-wrap gap-x-6 gap-y-2.5 font-mono text-xs">
							{#each presets as preset}
								<button
									type="button"
									onclick={() => selectPreset(preset)}
									class="cursor-pointer border-b pb-0.5 transition-colors {activePresetId ===
									preset.id
										? 'border-bronze text-bone'
										: 'border-transparent text-stone hover:border-bronze/50 hover:text-bone'}"
								>
									{preset.label}
								</button>
							{/each}
						</div>
					</div>
				</div>

				<div class="flex flex-wrap items-center gap-5 pt-4">
					<button
						type="button"
						id="atelier-draft-btn"
						onclick={draftMemorandum}
						disabled={loading}
						class="cursor-pointer bg-bone px-7 py-3.5 font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-carbon transition-colors hover:bg-bronze disabled:cursor-wait disabled:opacity-60"
					>
						{loading ? 'Drafting Memorandum...' : 'Draft Architecture Memo →'}
					</button>
					{#if statusText}
						<span class="font-mono text-[11px] text-stone">{statusText}</span>
					{/if}
				</div>
			</div>

			<!-- Right column: Obsidian Architectural Specification Folio -->
			<div class="py-10 lg:col-span-6 lg:pl-12">
				{#key renderKey}
					<div class="animate-editorial hairline-all bg-folio p-7 sm:p-10">
						<div class="hairline-b flex items-center justify-between pb-5">
							<span class="font-mono text-[11px] tracking-[0.16em] uppercase text-bone">
								02 / Technical Memorandum · {memo.memoNumber}
							</span>
							<span class="font-mono text-[11px] tracking-[0.14em] uppercase text-bronze">
								{memo.source === 'live-ai' ? 'LIVE AI · v2' : 'SPEC · v1.2'}
							</span>
						</div>

						<div class="divide-y divide-bone/10 text-sm">
							<div class="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12">
								<span
									class="font-mono text-[11px] tracking-[0.12em] uppercase text-stone sm:col-span-4"
								>
									I. iOS Client
								</span>
								<span class="font-body text-bone sm:col-span-8">{memo.iosClient}</span>
							</div>

							<div class="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12">
								<span
									class="font-mono text-[11px] tracking-[0.12em] uppercase text-stone sm:col-span-4"
								>
									II. Intelligence
								</span>
								<span class="font-body text-bone sm:col-span-8">{memo.intelligence}</span>
							</div>

							<div class="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12">
								<span
									class="font-mono text-[11px] tracking-[0.12em] uppercase text-stone sm:col-span-4"
								>
									III. Horizon
								</span>
								<span class="font-body text-bone sm:col-span-8">{memo.horizon}</span>
							</div>

							<div class="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12">
								<span
									class="font-mono text-[11px] tracking-[0.12em] uppercase text-stone sm:col-span-4"
								>
									IV. Precedent
								</span>
								<div class="flex flex-wrap items-center gap-x-3 gap-y-1 sm:col-span-8">
									{#each memo.precedent as item, idx}
										{#if idx > 0}
											<span class="text-muted-stone">·</span>
										{/if}
										<a
											href={`/projects/${item.slug}`}
											class="text-bronze underline decoration-bronze/35 underline-offset-4 transition-colors hover:text-bone hover:decoration-bone"
										>
											{item.title}
										</a>
									{/each}
								</div>
							</div>
						</div>

						<p class="hairline-t mt-6 pt-5 font-mono text-[11px] leading-relaxed text-stone">
							ARCHITECTURE NOTE: {memo.architectureNote}
						</p>

						<div class="mt-7 flex flex-wrap items-center justify-between gap-4">
							<a href={mailtoHref} class="editorial-link text-sm text-bone">
								<span>Transmit Brief to Ghulam Mohiuddin</span>
								<span class="text-bronze">↗</span>
							</a>

							<button
								type="button"
								onclick={copyBrief}
								class="cursor-pointer font-mono text-[11px] tracking-[0.12em] uppercase text-stone transition-colors hover:text-bronze"
							>
								{copied ? '✓ Copied Brief' : 'Copy Spec'}
							</button>
						</div>
					</div>
				{/key}
			</div>
		</div>
	</div>
</section>

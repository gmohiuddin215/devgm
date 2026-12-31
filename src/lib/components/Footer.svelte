<script lang="ts">
	import { CONTACT_EMAIL, DISPLAY_EMAIL } from '$lib/constants';
	import { socialLinks } from '$lib/data';

	const socials = [
		{ label: 'GitHub', href: socialLinks.github },
		{ label: 'LinkedIn', href: socialLinks.linkedin },
		{ label: 'Upwork', href: socialLinks.upwork },
		{ label: 'Contra', href: socialLinks.contra },
		{ label: 'Fiverr', href: socialLinks.fiverr }
	];
</script>

<footer id="inquire" class="hairline-t bg-carbon">
	<div class="mx-auto max-w-[1360px] px-6 py-20 md:px-12 md:py-24">
		<p class="mb-6 font-mono text-[11px] tracking-[0.2em] uppercase text-stone">
			05 / Private Inquiry
		</p>

		<div class="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
			<div class="lg:col-span-8">
				<h2
					class="font-display font-normal leading-[1.08] tracking-[-0.03em] text-bone"
					style="font-size: clamp(32px, 4.4vw, 56px);"
				>
					Inquire for collaborations —<br />
					<a
						href={`mailto:${CONTACT_EMAIL}`}
						class="mt-2 inline-block border-b border-bronze/40 pb-1 font-serif italic text-bronze transition-colors duration-300 hover:border-bronze hover:text-bone"
					>
						{DISPLAY_EMAIL} ↗
					</a>
				</h2>
			</div>

			<div class="lg:col-span-4 lg:text-right">
				<p class="font-body text-sm leading-relaxed text-stone">
					Available for flagship iOS + AI product builds, LLM fine-tuning &amp; RAG architecture, and senior mobile advisory worldwide.
				</p>
				<p class="mt-3 font-mono text-[11px] tracking-[0.14em] uppercase text-muted-stone">
					Direct response within 24 hours
				</p>
			</div>
		</div>

		<div
			class="hairline-t mt-16 flex flex-col justify-between gap-6 pt-8 font-mono text-[11px] tracking-[0.12em] uppercase text-stone sm:flex-row sm:items-center"
		>
			<div class="flex flex-wrap items-center gap-x-6 gap-y-2">
				{#each socials as item}
					<a
						href={item.href}
						target="_blank"
						rel="noopener noreferrer"
						class="transition-colors hover:text-bone"
					>
						{item.label}
					</a>
				{/each}
			</div>

			<div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-muted-stone">
				<span>Lahore, Pakistan — Serving Global Clients</span>
				<span>·</span>
				<span>© {new Date().getFullYear()} Ghulam Mohiuddin</span>
			</div>
		</div>
	</div>
</footer>

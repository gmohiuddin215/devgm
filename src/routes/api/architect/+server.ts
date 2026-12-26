import { json } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';
import type { RequestHandler } from './$types';
import { experience, projects, reviews, skillCategories } from '$lib/data';
import {
	deterministicBrief,
	deterministicConcierge,
	hashMemoNumber,
	type BriefResponse,
	type ConciergeResponse
} from '$lib/utils/atelierEngine';

const PORTFOLIO_CONTEXT = JSON.stringify({
	engineer: 'Ghulam Mohiuddin',
	title: 'AI Engineer & Senior iOS Architect',
	location: 'Lahore, Pakistan (Serving Global Clients)',
	experience: experience[0],
	skills: skillCategories,
	appStoreCount: projects.filter((p) => p.appStoreUrl).length,
	reviewCount: reviews.length,
	projects: projects.map((p) => ({
		title: p.title,
		slug: p.slug,
		category: p.categoryLabel,
		status: p.status,
		technologies: p.technologies,
		description: p.description
	}))
});

async function callLiveLLM(systemInstruction: string, userPrompt: string): Promise<string | null> {
	const geminiKey = env.GEMINI_API_KEY;
	const openaiKey = env.OPENAI_API_KEY;

	try {
		if (geminiKey) {
			const res = await fetch(
				`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(geminiKey)}`,
				{
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify({
						systemInstruction: { parts: [{ text: systemInstruction }] },
						contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
						generationConfig: {
							responseMimeType: 'application/json',
							temperature: 0.3,
							maxOutputTokens: 500
						}
					})
				}
			);
			if (res.ok) {
				const data = await res.json();
				const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
				if (typeof text === 'string' && text.trim()) return text;
			}
		}

		if (openaiKey) {
			const res = await fetch('https://api.openai.com/v1/chat/completions', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					Authorization: `Bearer ${openaiKey}`
				},
				body: JSON.stringify({
					model: 'gpt-4o-mini',
					response_format: { type: 'json_object' },
					temperature: 0.3,
					max_tokens: 500,
					messages: [
						{ role: 'system', content: systemInstruction },
						{ role: 'user', content: userPrompt }
					]
				})
			});
			if (res.ok) {
				const data = await res.json();
				const text = data?.choices?.[0]?.message?.content;
				if (typeof text === 'string' && text.trim()) return text;
			}
		}
	} catch {
		// Graceful fallback to deterministic Atelier Engine
	}

	return null;
}

export const POST: RequestHandler = async ({ request }) => {
	let body: { mode?: string; prompt?: string };
	try {
		body = await request.json();
	} catch {
		return json({ error: 'Invalid JSON payload' }, { status: 400 });
	}

	const mode = body.mode === 'concierge' ? 'concierge' : 'brief';
	const prompt = (body.prompt || '').trim().slice(0, 600);

	if (!prompt) {
		return json({ error: 'Prompt is required' }, { status: 400 });
	}

	if (mode === 'brief') {
		const sys = `You are Atelier AI, the technical scoping assistant for Ghulam Mohiuddin (AI Engineer & Senior iOS Architect).
Ground every response strictly in this verified portfolio JSON: ${PORTFOLIO_CONTEXT}.
Return ONLY valid JSON with keys:
- "iosClient": concise comma-separated iOS stack string (max 70 chars)
- "intelligence": concise comma-separated AI/backend stack string (max 70 chars)
- "horizon": realistic delivery range string like "6–8 Weeks · Three Milestone Releases"
- "precedentSlugs": array of 1-2 matching slugs strictly from the portfolio JSON
- "architectureNote": concise single uppercase technical note (max 125 chars).`;

		const raw = await callLiveLLM(sys, prompt);
		if (raw) {
			try {
				const parsed = JSON.parse(raw);
				const slugs: string[] = Array.isArray(parsed.precedentSlugs) ? parsed.precedentSlugs : [];
				const precedent = slugs
					.map((slug) => projects.find((p) => p.slug === slug))
					.filter((p): p is (typeof projects)[number] => Boolean(p))
					.slice(0, 2)
					.map((p) => ({ title: p.title, slug: p.slug, status: p.status }));

				if (parsed.iosClient && parsed.intelligence && parsed.horizon) {
					return json({
						memoNumber: hashMemoNumber(prompt),
						iosClient: String(parsed.iosClient),
						intelligence: String(parsed.intelligence),
						horizon: String(parsed.horizon),
						precedent:
							precedent.length > 0
								? precedent
								: [{ title: 'Invoza', slug: 'invoza', status: 'Live on App Store' }],
						architectureNote: String(
							parsed.architectureNote ||
								'NATIVE SWIFTUI ARCHITECTURE · PRODUCTION AI ORCHESTRATION · APP STORE READY.'
						).toUpperCase(),
						source: 'live-ai'
					} satisfies BriefResponse);
				}
			} catch {
				// Fall through to deterministic engine
			}
		}

		return json(deterministicBrief(prompt));
	}

	const sys = `You are Atelier AI Concierge for Ghulam Mohiuddin's portfolio.
Answer strictly using this verified portfolio JSON (never invent projects or metrics): ${PORTFOLIO_CONTEXT}.
Return ONLY valid JSON with keys:
- "headline": crisp 3-6 word editorial heading
- "answer": concise, authoritative 2-3 sentence response
- "citationSlugs": array of 1-3 relevant project slugs strictly from the JSON.`;

	const raw = await callLiveLLM(sys, prompt);
	if (raw) {
		try {
			const parsed = JSON.parse(raw);
			const slugs: string[] = Array.isArray(parsed.citationSlugs) ? parsed.citationSlugs : [];
			const citations = slugs
				.map((slug) => projects.find((p) => p.slug === slug))
				.filter((p): p is (typeof projects)[number] => Boolean(p))
				.slice(0, 3)
				.map((p) => ({
					title: p.title,
					slug: p.slug,
					detail: p.technologies.slice(0, 4).join(' · ')
				}));

			if (parsed.headline && parsed.answer) {
				return json({
					headline: String(parsed.headline),
					answer: String(parsed.answer),
					citations,
					source: 'live-ai'
				} satisfies ConciergeResponse);
			}
		} catch {
			// Fall through
		}
	}

	return json(deterministicConcierge(prompt));
};

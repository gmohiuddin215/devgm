import { projects } from '$lib/data';

export interface BriefResponse {
	memoNumber: string;
	iosClient: string;
	intelligence: string;
	horizon: string;
	precedent: { title: string; slug: string; status: string }[];
	architectureNote: string;
	source: 'live-ai' | 'atelier-engine';
}

export interface ConciergeResponse {
	headline: string;
	answer: string;
	citations: { title: string; slug: string; detail: string }[];
	source: 'live-ai' | 'atelier-engine';
}

export function hashMemoNumber(input: string): string {
	let hash = 42;
	for (let i = 0; i < input.length; i++) {
		hash = (hash * 31 + input.charCodeAt(i)) % 900;
	}
	return `NO. ${String(Math.max(42, hash)).padStart(3, '0')}`;
}

export function deterministicBrief(prompt: string): BriefResponse {
	const t = prompt.toLowerCase();
	const memoNumber = hashMemoNumber(prompt);

	const iosLayers: string[] = ['SwiftUI'];
	const aiLayers: string[] = [];
	const matchedSlugs: string[] = [];

	const wantsSpatial = /room|3d|lidar|ar|arkit|spatial|reality|scene|scan|floor/.test(t);
	const wantsMigration = /uikit|legacy|migrat|refactor|moderniz|memory|leak|crash|slow/.test(t);
	const wantsVoice = /voice|siri|audio|speech|remind|widget|action button/.test(t);
	const wantsFineTuning =
		/fine.?tun|lora|qlora|peft|custom model|train|weights|dataset|llama|mistral|deepseek|huggingface/.test(
			t
		);
	const wantsRag = /rag|pdf|doc|knowledge|vector|search|enterprise|chat|llm|agent/.test(t);
	const wantsGenMedia = /image|photo|video|diffusion|generat|avatar|prank|media/.test(t);
	const wantsFinance =
		/invoice|finance|billing|payment|subscri|iap|monetiz|saas|health|macro|track/.test(t);

	if (wantsSpatial) {
		iosLayers.push('RoomPlan', 'RealityKit', 'SceneKit', 'ARKit');
		matchedSlugs.push('multiroom');
	}
	if (wantsMigration) {
		iosLayers.push('UIKit Interop', 'MVVM Boundaries', 'Instruments Profiling', 'SPM');
		matchedSlugs.push('leaf');
	}
	if (wantsVoice) {
		iosLayers.push('SiriKit App Intents', 'WidgetKit');
		matchedSlugs.push('ai-smart-reminder');
	}
	if (wantsFinance || !wantsSpatial) {
		iosLayers.push('SwiftData');
	}
	if (/subscri|iap|monetiz|paywall|billing|invoice/.test(t)) {
		iosLayers.push('Adapty / StoreKit 2');
		matchedSlugs.push('invoza');
	}
	if (/health|macro|fitness|nutrition|chart|track/.test(t)) {
		iosLayers.push('Swift Charts');
		matchedSlugs.push('puremetric');
	}

	if (wantsFineTuning) {
		aiLayers.push('Python', 'PyTorch', 'LoRA / QLoRA', 'Hugging Face', 'RunPod GPU', 'FastAPI');
		matchedSlugs.push('mimic-me', 'slyai');
	} else if (wantsRag) {
		aiLayers.push('Python', 'FastAPI', 'LangChain', 'pgvector RAG', 'OpenAI / Gemini');
		matchedSlugs.push('ai-smart-reminder', 'slyai');
	} else if (wantsGenMedia) {
		aiLayers.push('Python', 'FastAPI', 'Gemini / Stable Diffusion', 'RunPod / Supabase');
		matchedSlugs.push('slyai', 'mimic-me');
	} else if (/osint|scrape|aggregat|investig|intel/.test(t)) {
		aiLayers.push('Gemini Synthesis', 'REST Aggregation', 'NodeJS / Firebase');
		matchedSlugs.push('darkfinder');
	} else if (wantsSpatial) {
		aiLayers.push('On-Device CoreML / Optional Gemini Vision Pipeline');
	} else {
		aiLayers.push('Python', 'FastAPI', 'OpenAI / Gemini Structured Outputs', 'Supabase');
		matchedSlugs.push('slyai', 'ai-smart-reminder');
	}

	const uniqueSlugs = Array.from(new Set(matchedSlugs)).slice(0, 2);
	if (uniqueSlugs.length === 0) uniqueSlugs.push('invoza', 'ai-smart-reminder');

	const precedent = uniqueSlugs
		.map((slug) => projects.find((p) => p.slug === slug))
		.filter((p): p is (typeof projects)[number] => Boolean(p))
		.map((p) => ({ title: p.title, slug: p.slug, status: p.status }));

	let horizon = '5–7 Weeks · Three Milestone Releases';
	let architectureNote =
		'LOCAL-FIRST SWIFTDATA PERSISTENCE · LOW-LATENCY FASTAPI ORCHESTRATION · APP STORE COMPLIANCE BUILT IN.';

	if (wantsFineTuning) {
		horizon = '4–6 Weeks · Dataset Prep, Fine-Tuning & Inference API';
		architectureNote =
			'CURATED DOMAIN DATASET · LORA/QLORA ADAPTER TRAINING · EVALUATION BENCHMARKS & LOW-LATENCY GPU SERVING.';
	} else if (wantsSpatial) {
		horizon = '6–9 Weeks · Spatial Prototype to Field Release';
		architectureNote =
			'REAL-TIME LIDAR MESH CAPTURE · SYNCHRONIZED 2D FLOORPLAN & 3D REALITYKIT ANNOTATION COORDINATES.';
	} else if (wantsMigration) {
		horizon = '4–6 Weeks · Zero-Regression Phased Modernization';
		architectureNote =
			'INCREMENTAL UIKIT-TO-SWIFTUI BRIDGE · MEMORY-LEAK ELIMINATION · ZERO DISRUPTION TO EXISTING APP STORE USERS.';
	} else if (wantsRag) {
		horizon = '6–8 Weeks · Backend RAG + Native iOS Release';
		architectureNote =
			'SEMANTIC + HYBRID VECTOR RETRIEVAL · STREAMING TOKEN DELIVERY · CITATION-GROUNDED RESPONSES.';
	}

	return {
		memoNumber,
		iosClient: Array.from(new Set(iosLayers)).slice(0, 5).join(', '),
		intelligence: Array.from(new Set(aiLayers)).slice(0, 5).join(', '),
		horizon,
		precedent,
		architectureNote,
		source: 'atelier-engine'
	};
}

export function deterministicConcierge(prompt: string): ConciergeResponse {
	const t = prompt.toLowerCase();

	if (/openai|subscri|iap|adapty|monetiz|paywall/.test(t)) {
		return {
			headline: 'OpenAI & Monetized App Store Precedents',
			answer:
				'Yes — Ghulam has shipped production SwiftUI apps combining OpenAI natural-language workflows and Apple subscriptions. AI Smart Reminder integrates OpenAI NLP, SiriKit, WidgetKit, Action Button, and In-App Purchases, while Invoza ships SwiftData, PDFKit, and Adapty subscriptions live on the App Store.',
			citations: [
				{
					title: 'AI Smart Reminder',
					slug: 'ai-smart-reminder',
					detail: 'OpenAI · SiriKit · WidgetKit · IAP'
				},
				{ title: 'Invoza', slug: 'invoza', detail: 'SwiftUI · SwiftData · Adapty IAP' }
			],
			source: 'atelier-engine'
		};
	}

	if (/ar|3d|room|lidar|spatial|reality|scene/.test(t)) {
		return {
			headline: 'Spatial Computing & Apple RoomPlan',
			answer:
				'In Multiroom 3D, Ghulam engineered real-time LiDAR interior scanning using Apple RoomPlan, generating interactive 3D SceneKit/RealityKit meshes synchronized with 2D floorplans and custom wall/ceiling structural damage annotation.',
			citations: [
				{
					title: 'Multiroom 3D',
					slug: 'multiroom',
					detail: 'RoomPlan · RealityKit · SceneKit · ARKit'
				}
			],
			source: 'atelier-engine'
		};
	}

	if (/fine.?tun|lora|qlora|rag|backend|python|fastapi|langchain|vector|llm|gemini|ai/.test(t)) {
		return {
			headline: 'LLM Fine-Tuning, RAG & Backend Stack',
			answer:
				'Ghulam architects end-to-end AI backends with Python, PyTorch, LLM fine-tuning (LoRA / QLoRA / PEFT), FastAPI, LangChain, RAG vector pipelines, OpenAI, Gemini, Stable Diffusion (RunPod), Supabase, Firebase, and Docker — directly connected to native iOS clients such as Sly AI, Mimic.me, and AI Smart Reminder.',
			citations: [
				{ title: 'Sly AI', slug: 'slyai', detail: 'Gemini · FastAPI · Python · Supabase' },
				{ title: 'Mimic.me', slug: 'mimic-me', detail: 'Stable Diffusion · RunPod · Firebase' }
			],
			source: 'atelier-engine'
		};
	}

	if (/uikit|legacy|migrat|moderniz|refactor|leak/.test(t)) {
		return {
			headline: 'Legacy UIKit → SwiftUI Modernization',
			answer:
				'For Leaf Calendar (live on the App Store), Ghulam led a phased UIKit-to-SwiftUI modernization under MVVM, eliminating longstanding memory leaks, migrating to Swift Package Manager, and integrating OpenAI text understanding.',
			citations: [
				{ title: 'Leaf Calendar', slug: 'leaf', detail: 'UIKit → SwiftUI · MVVM · OpenAI' }
			],
			source: 'atelier-engine'
		};
	}

	if (/avail|hire|rate|contact|time|freelance|upwork|contra/.test(t)) {
		return {
			headline: 'Availability & Global Engagement',
			answer:
				'Ghulam Mohiuddin is based in Lahore, Pakistan and works with global startup founders and product teams via direct fixed-milestone scopes, monthly retainers, Upwork, Contra, or email (g.mohiuddin215@gmail.com). Most AI + iOS MVPs ship in 4–8 weeks.',
			citations: [
				{ title: 'Invoza', slug: 'invoza', detail: 'Live on App Store · 5.0 Client Rated' },
				{ title: 'PureMetric', slug: 'puremetric', detail: 'SwiftUI · SwiftData · App Store' }
			],
			source: 'atelier-engine'
		};
	}

	return {
		headline: 'Executive Profile Summary',
		answer:
			'Ghulam Mohiuddin is an AI Engineer & Senior iOS Architect at iParagons Tech (2021–Present) with 6 live App Store releases and a 5.0 rating across 8 verified client reviews. He owns the full stack from SwiftUI/RealityKit mobile apps to Python/FastAPI LLM & RAG backends.',
		citations: [
			{ title: 'Invoza', slug: 'invoza', detail: 'SwiftUI · SwiftData · PDFKit · Adapty' },
			{ title: 'AI Smart Reminder', slug: 'ai-smart-reminder', detail: 'OpenAI · SiriKit · IAP' },
			{ title: 'Sly AI', slug: 'slyai', detail: 'Gemini · FastAPI · Python · Supabase' }
		],
		source: 'atelier-engine'
	};
}

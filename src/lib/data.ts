export type ProjectCategory = 'ai' | 'ios' | 'spatial';

export interface Project {
	index: string;
	slug: string;
	title: string;
	tagline: string;
	category: ProjectCategory;
	categoryLabel: string;
	year: string;
	role: string;
	status: string;
	description: string;
	detailedDescription: string;
	challenge: string;
	architecture: string;
	highlights: string[];
	technologies: string[];
	screenshots: string[];
	appStoreUrl?: string;
}

export interface Review {
	name: string;
	role: string;
	company: string;
	projectSlug?: string;
	text: string;
}

export interface ExperienceItem {
	role: string;
	company: string;
	duration: string;
	location: string;
	description: string;
	technologies: string[];
}

export interface PracticePillar {
	index: string;
	label: string;
	title: string;
	stackSummary: string;
	disciplines: string[];
}

export interface FaqItem {
	question: string;
	answer: string;
}

export const socialLinks = {
	github: 'https://github.com/gmohiuddin215',
	linkedin: 'https://linkedin.com/in/mohiuddin2398',
	email: 'mailto:g.mohiuddin215@gmail.com',
	fiverr: 'https://www.fiverr.com/s/DBkkdrP',
	upwork: 'https://www.upwork.com/freelancers/~016d7a9c811354e794',
	contra:
		'https://contra.com/ghulam_mohiuddin_xop0t6wa?referralExperimentNid=DEFAULT_REFERRAL_PROGRAM&referrerUsername=ghulam_mohiuddin_xop0t6wa'
};

export const experience: ExperienceItem[] = [
	{
		role: 'AI Engineer & Senior iOS Architect',
		company: 'iParagons Tech',
		duration: '2021 — Present',
		location: 'Lahore · Global Clients',
		description:
			'Architecting production AI systems, LLM fine-tuning, RAG pipelines, and App Store-shipped native iOS applications. Bridging Python & FastAPI intelligence backends with high-craft SwiftUI, SwiftData, and RealityKit interfaces.',
		technologies: [
			'Swift',
			'SwiftUI',
			'Python',
			'LLM Fine-Tuning',
			'FastAPI',
			'LangChain',
			'RAG',
			'RealityKit'
		]
	}
];

export const practicePillars: PracticePillar[] = [
	{
		index: '01',
		label: 'Native Apple',
		title: 'SwiftUI & Spatial Systems',
		stackSummary: 'Swift · SwiftUI · SwiftData · RealityKit · RoomPlan · CoreML · WidgetKit · SiriKit',
		disciplines: [
			'Declarative native interfaces engineered for 120Hz ProMotion fluidity and zero-jank state',
			'Real-time LiDAR interior scanning and interactive 2D/3D RoomPlan & SceneKit visualization',
			'End-to-end subscription monetization (StoreKit 2, Adapty) and Apple App Store shipping'
		]
	},
	{
		index: '02',
		label: 'AI & Intelligence',
		title: 'LLM Fine-Tuning & RAG',
		stackSummary:
			'Python · PyTorch · LoRA / QLoRA · FastAPI · LangChain · OpenAI · Gemini · Vector DBs',
		disciplines: [
			'Domain-specific LLM fine-tuning (LoRA / QLoRA / PEFT), dataset curation, and evaluation',
			'Retrieval-Augmented Generation pipelines with semantic chunking and vector search',
			'Low-latency FastAPI inference orchestration & multimodal generative pipelines for mobile'
		]
	},
	{
		index: '03',
		label: 'Engagement',
		title: 'Executive Delivery Models',
		stackSummary: 'Flagship MVP Sprints · LLM Fine-Tuning & RAG · Legacy UIKit Modernization',
		disciplines: [
			'Zero-to-App Store native AI product builds delivered in structured weekly milestones',
			'Modernizing legacy UIKit codebases into leak-free, maintainable MVVM/VIPER SwiftUI',
			'Direct principal-level engineering partnership without agency handoffs or communication lag'
		]
	}
];

export const skillCategories = [
	{
		category: 'AI & Machine Learning',
		skills: [
			'Python',
			'PyTorch',
			'LLM Fine-Tuning',
			'LoRA / QLoRA',
			'TensorFlow',
			'LangChain',
			'RAG',
			'LLMs',
			'Prompt Engineering',
			'Hugging Face',
			'Vector DBs'
		]
	},
	{
		category: 'iOS & Mobile',
		skills: [
			'Swift',
			'SwiftUI',
			'Combine',
			'SceneKit',
			'RealityKit',
			'ARKit',
			'CoreML',
			'WidgetKit'
		]
	},
	{
		category: 'Backend & Infrastructure',
		skills: ['FastAPI', 'Python', 'Supabase', 'Firebase', 'REST APIs', 'PostgreSQL', 'Docker']
	}
];

export const projects: Project[] = [
	{
		index: '01',
		slug: 'invoza',
		title: 'Invoza',
		tagline: 'Native iOS Financial & Invoicing Suite',
		category: 'ios',
		categoryLabel: 'Native iOS · Finance',
		year: '2025',
		role: 'Lead iOS Architect',
		status: 'Live on App Store',
		description:
			'A professional invoicing and estimates suite engineered in SwiftUI with PDFKit export, offline-first SwiftData persistence, multi-currency billing, and Adapty subscriptions.',
		detailedDescription:
			'Invoza is a comprehensive invoicing and financial reporting application built for independent consultants and small agencies. I architected and developed the entire iOS product in SwiftUI on top of VIPER and SwiftData, delivering instant invoice and estimate drafting, pixel-accurate PDFKit export, multi-currency calculations, recurring billing, client ledgers, and Adapty-powered In-App Purchases.',
		challenge:
			'Independent businesses needed an executive-grade invoicing tool that felt instantaneous offline, generated crisp print-ready PDFs on device, and handled complex multi-currency profit-and-loss reporting without cloud latency.',
		architecture:
			'Structured on VIPER clean boundaries paired with local-first SwiftData persistence, custom PDFKit layout engines, and Adapty subscription paywalls for reliable recurring revenue.',
		highlights: [
			'Custom on-device PDFKit invoice & estimate renderer with tailored templates',
			'Offline-first SwiftData persistence with multi-currency P&L reporting',
			'Full Adapty & StoreKit subscription lifecycle integration'
		],
		technologies: ['Swift', 'SwiftUI', 'PDFKit', 'SwiftData', 'VIPER', 'In-App Purchases', 'Adapty'],
		screenshots: [
			'invoza/img_1.webp',
			'invoza/img_2.webp',
			'invoza/img_3.webp',
			'invoza/img_4.webp',
			'invoza/img_5.webp'
		],
		appStoreUrl: 'https://apps.apple.com/us/app/invoza-invoice-maker/id6756181651'
	},
	{
		index: '02',
		slug: 'ai-smart-reminder',
		title: 'AI Smart Reminder',
		tagline: 'Context-Aware Voice & LLM Task Engine',
		category: 'ai',
		categoryLabel: 'AI & Native iOS',
		year: '2025',
		role: 'AI & Lead iOS Engineer',
		status: 'Live on App Store',
		description:
			'An AI-powered reminders experience combining OpenAI natural-language task creation, SiriKit voice capture, WidgetKit timelines, Action Button shortcuts, and In-App Purchases.',
		detailedDescription:
			'I architected both the native SwiftUI application and the OpenAI-driven backend powering natural-language task extraction. Users capture reminders effortlessly through conversational text, SiriKit voice commands, or iPhone Action Button shortcuts, rendered across an animated timeline UI and synced live to Home Screen WidgetKit views.',
		challenge:
			'Traditional reminder apps force slow multi-field form entry. The goal was single-breath capture across Siri, Action Button, and widgets with reliable structured date/recurrence parsing.',
		architecture:
			'Native SwiftUI client integrating SiriKit App Intents, WidgetKit shared app groups, animated timeline transitions, and an OpenAI structured-output backend converting messy human phrasing into deterministic schedules.',
		highlights: [
			'OpenAI natural-language parser extracting dates, priorities, and recurrence rules',
			'Deep Apple ecosystem hooks: SiriKit, WidgetKit, and iPhone Action Button',
			'Monetized on the App Store with native In-App Purchases'
		],
		technologies: [
			'Swift',
			'SwiftUI',
			'OpenAI',
			'In-App Purchases',
			'WidgetKit',
			'SiriKit',
			'Action Button'
		],
		screenshots: [
			'aismartreminder/img_1.webp',
			'aismartreminder/img_2.webp',
			'aismartreminder/img_3.webp',
			'aismartreminder/img_4.webp'
		],
		appStoreUrl: 'https://apps.apple.com/us/app/ai-smart-reminder/id6747449550'
	},
	{
		index: '03',
		slug: 'multiroom',
		title: 'Multiroom 3D',
		tagline: 'Spatial LiDAR Scanning & Damage Mapping',
		category: 'spatial',
		categoryLabel: 'Spatial · ARKit',
		year: '2024',
		role: 'Spatial iOS Engineer',
		status: 'Production Enterprise',
		description:
			'Advanced LiDAR interior scanning built with Apple RoomPlan, generating synchronized 2D floorplans and interactive 3D SceneKit & RealityKit models with structural damage annotation.',
		detailedDescription:
			'Multiroom leverages Apple’s RoomPlan LiDAR framework to scan physical interiors and synthesize accurate 3D geometry alongside clean 2D floorplans. I engineered interactive SceneKit and RealityKit inspection views plus a specialized coordinate-mapped workflow for marking structural wall and ceiling damage across both 2D and 3D views.',
		challenge:
			'Field inspectors needed sub-minute interior capture on iPhone/iPad with persistent structural annotations accurately anchored across both 3D spatial meshes and 2D documentation exports.',
		architecture:
			'MVVM SwiftUI shell orchestrating RoomPlan capture sessions, parametric mesh transformation into SceneKit/RealityKit scenes, and bi-directional 2D/3D raycast coordinate mapping.',
		highlights: [
			'Real-time LiDAR multi-room capture using Apple RoomPlan & ARKit',
			'Synchronized 3D RealityKit/SceneKit viewer and 2D floorplan inspection',
			'Precision wall & ceiling structural damage annotation workflow'
		],
		technologies: ['Swift', 'SwiftUI', 'RoomPlan', 'SceneKit', 'RealityKit', 'ARKit', 'MVVM'],
		screenshots: [
			'multiroom/img_1.webp',
			'multiroom/img_2.webp',
			'multiroom/img_3.webp',
			'multiroom/img_4.webp',
			'multiroom/img_5.webp',
			'multiroom/img_6.webp',
			'multiroom/img_7.webp',
			'multiroom/img_8.webp',
			'multiroom/img_9.webp'
		]
	},
	{
		index: '04',
		slug: 'slyai',
		title: 'Sly AI',
		tagline: 'Generative Multimodal Photo & Video App',
		category: 'ai',
		categoryLabel: 'Generative AI · Full-Stack',
		year: '2025',
		role: 'Full-Stack AI & iOS Engineer',
		status: 'Live on App Store',
		description:
			'An end-to-end generative AI photo and video studio built with SwiftUI, Google Gemini multimodal APIs, a Python FastAPI orchestration backend, and Supabase storage.',
		detailedDescription:
			'Sly AI empowers users to generate convincing, stylized prank photos and short videos in seconds. I engineered the entire vertical slice: the responsive SwiftUI client, the Python FastAPI orchestration layer integrating Gemini generative models, and Supabase authentication/media storage pipelines optimized for fast mobile delivery.',
		challenge:
			'Coordinating asynchronous multimodal photo/video generation jobs with responsive iOS previews, media caching, and predictable latency under mobile network conditions.',
		architecture:
			'SwiftUI MVVM client communicating with a containerized Python FastAPI backend orchestrating Gemini multimodal generation and Supabase signed media pipelines.',
		highlights: [
			'Full-stack architecture spanning SwiftUI client to Python FastAPI AI backend',
			'Gemini multimodal image and video synthesis workflows',
			'Supabase-backed media storage, status polling, and smooth export'
		],
		technologies: ['Swift', 'SwiftUI', 'Gemini', 'MVVM', 'FastAPI', 'Python', 'Supabase'],
		screenshots: [
			'slyai/img_1.webp',
			'slyai/img_2.webp',
			'slyai/img_3.webp',
			'slyai/img_4.webp'
		],
		appStoreUrl: 'https://apps.apple.com/pk/app/sly-ai-prank-photos-videos/id6757885307'
	},
	{
		index: '05',
		slug: 'leaf',
		title: 'Leaf Calendar',
		tagline: 'UIKit → SwiftUI Modernization & OpenAI',
		category: 'ios',
		categoryLabel: 'Modernization · OpenAI',
		year: '2024',
		role: 'Senior iOS Engineer',
		status: 'Live on App Store',
		description:
			'Comprehensive modernization of a legacy UIKit social calendar into leak-free MVVM SwiftUI, unlocking smooth rendering performance and OpenAI-powered text understanding.',
		detailedDescription:
			'Leaf is an established community social calendar requiring a zero-regression architectural overhaul of its legacy UIKit codebase. I migrated core user flows to SwiftUI under clean MVVM boundaries, diagnosed and eliminated longstanding memory leaks, modernized dependency management to Swift Package Manager, and shipped OpenAI-powered text understanding for effortless event creation.',
		challenge:
			'Evolving a live production App Store codebase weighed down by tightly coupled UIKit controllers, retain cycles, and sluggish calendar rendering without breaking existing community workflows.',
		architecture:
			'Incremental UIKit-to-SwiftUI bridge using clean MVVM view models, Parse + Firebase real-time synchronization, SPM modularization, and OpenAI NLP event extraction.',
		highlights: [
			'Eliminated critical memory leaks and dramatically improved scroll/navigation fluidity',
			'Phased legacy UIKit migration to modular SwiftUI & Swift Package Manager',
			'Shipped OpenAI-powered text understanding directly inside social event flows'
		],
		technologies: ['Swift', 'SwiftUI', 'UIKit', 'OpenAI', 'MVVM', 'Parse', 'Firebase', 'SPM'],
		screenshots: [
			'leaf/img_1.webp',
			'leaf/img_2.webp',
			'leaf/img_3.webp',
			'leaf/img_4.webp',
			'leaf/img_5.webp'
		],
		appStoreUrl: 'https://apps.apple.com/us/app/leaf-build-your-community/id1040588046'
	},
	{
		index: '06',
		slug: 'puremetric',
		title: 'PureMetric',
		tagline: 'Zero-Clutter SwiftData Nutrition Tracker',
		category: 'ios',
		categoryLabel: 'Native iOS · Health',
		year: '2025',
		role: 'Lead iOS Developer',
		status: 'Live on App Store',
		description:
			'A disciplined, instant macro tracker engineered with SwiftUI, SwiftData, and Swift Charts — manual entry, zero database clutter, and crisp daily nutrition analytics.',
		detailedDescription:
			'PureMetric was crafted for users fatigued by bloated calorie apps. Built purely on modern Apple frameworks — SwiftUI, SwiftData, and native Swift Charts — it delivers instant manual macro logging, real-time daily target math, and clean visual reports with zero accounts, lag, or unnecessary complexity.',
		challenge:
			'Delivering a tactile, sub-second nutrition logging experience where typography, clarity, and native Swift Charts data visualization replace noisy consumer diet UI.',
		architecture:
			'Lightweight MVVM architecture backed by on-device SwiftData models and reactive Swift Charts daily & weekly macro summaries.',
		highlights: [
			'100% native Apple stack: SwiftUI, SwiftData, and Swift Charts',
			'Instantaneous offline entry and real-time macro calculation engine',
			'Clean minimalist visual hierarchy shipped live on the App Store'
		],
		technologies: ['Swift', 'SwiftUI', 'SwiftData', 'MVVM', 'Charts'],
		screenshots: ['puremetric/img_1.webp', 'puremetric/img_2.webp', 'puremetric/img_3.webp'],
		appStoreUrl: 'https://apps.apple.com/pk/app/puremetric/id6757596288'
	},
	{
		index: '07',
		slug: 'mimic-me',
		title: 'Mimic.me',
		tagline: 'Stable Diffusion Mobile Image Synthesis',
		category: 'ai',
		categoryLabel: 'Diffusion AI · Mobile',
		year: '2024',
		role: 'AI & iOS Engineer',
		status: 'Live on App Store',
		description:
			'Stylized AI portrait generation powered by Stable Diffusion on RunPod GPU workers, paired with a fluid SwiftUI creation studio and Firebase asset pipelines.',
		detailedDescription:
			'Mimic.me brings custom Stable Diffusion portrait synthesis directly to iOS. I built the complete SwiftUI client, engineered reliable reference-image upload and model training triggers, orchestrated RunPod GPU inference queues, and optimized generated asset delivery through Firebase for rapid mobile rendering.',
		challenge:
			'Abstracting multi-step GPU model uploads, prompt engineering parameters, and asynchronous Stable Diffusion inference into an intuitive mobile consumer workflow.',
		architecture:
			'SwiftUI client connected to serverless RunPod GPU inference endpoints and Firebase storage/auth orchestration with client-side image compression and caching.',
		highlights: [
			'End-to-end Stable Diffusion inference orchestrated on RunPod GPU workers',
			'Streamlined photo upload, prompt styling, and gallery management in SwiftUI',
			'Optimized image compression and caching for fast mobile playback'
		],
		technologies: ['Swift', 'SwiftUI', 'Stable Diffusion', 'Firebase', 'RunPod'],
		screenshots: [
			'mimic/img_1.webp',
			'mimic/img_2.webp',
			'mimic/img_3.webp',
			'mimic/img_4.webp',
			'mimic/img_5.webp'
		],
		appStoreUrl: 'https://apps.apple.com/us/app/mimic-me/id6480029254'
	},
	{
		index: '08',
		slug: 'darkfinder',
		title: 'Dark Finder',
		tagline: 'OSINT Multi-Source Intelligence Aggregator',
		category: 'ai',
		categoryLabel: 'OSINT · AI Search',
		year: '2025',
		role: 'Full-Stack Mobile Engineer',
		status: 'Production Private',
		description:
			'An Open-Source Intelligence (OSINT) iOS search platform aggregating public social profiles, imagery, and entity context via Gemini, REST APIs, Firebase, and NodeJS.',
		detailedDescription:
			'Dark Finder consolidates fragmented public online signals into a single high-contrast iOS investigative interface. I built the SwiftUI application and integrated multi-provider REST APIs, NodeJS aggregation services, Firebase persistence, and Gemini-assisted synthesis to surface social profiles, images, and public contact records rapidly.',
		challenge:
			'Normalizing inconsistent third-party OSINT search endpoints into a unified, responsive, dark-mode investigative experience with intelligent AI summarization.',
		architecture:
			'MVVM SwiftUI frontend backed by NodeJS aggregation endpoints, Firebase state persistence, and Gemini entity-summary pipelines.',
		highlights: [
			'Parallel multi-provider REST API aggregation with normalized entity results',
			'Gemini-powered synthesis for rapid public-profile context',
			'High-contrast dark interface built for dense data legibility'
		],
		technologies: ['Swift', 'SwiftUI', 'REST APIs', 'Gemini', 'Firebase', 'MVVM', 'NodeJS'],
		screenshots: [
			'darkfinder/img_1.webp',
			'darkfinder/img_2.webp',
			'darkfinder/img_3.webp',
			'darkfinder/img_4.webp',
			'darkfinder/img_5.webp',
			'darkfinder/img_6.webp',
			'darkfinder/img_7.webp',
			'darkfinder/img_8.webp',
			'darkfinder/img_9.webp',
			'darkfinder/img_10.webp'
		]
	}
];

export const reviews: Review[] = [
	{
		name: 'Henriette Novak',
		role: 'Founder',
		company: 'AI Smart Reminder',
		projectSlug: 'ai-smart-reminder',
		text: 'Mohiuddin truly impressed with his exceptional professionalism and coding expertise, ensuring a bug-free experience. His deep understanding and punctual delivery made working with him a breeze, and his fluent communication was the icing on the cake.'
	},
	{
		name: 'Moutamid Waseem',
		role: 'Founder',
		company: 'PureMetric',
		projectSlug: 'puremetric',
		text: 'I had a great experience working with this iOS developer. He delivered a clean, well-designed app that met my requirements perfectly. Communication was smooth, deadlines were respected, and he was quick to make adjustments when needed. Professional, reliable, and skilled.'
	},
	{
		name: 'Paul Greaves',
		role: 'Founder',
		company: 'Fixzy',
		text: 'Mohiuddin is a true professional. He delivered the app on time and with high quality. He is a great communicator and always available to help. I would recommend him.'
	},
	{
		name: 'Sebastian',
		role: 'Founder',
		company: 'Viflux.com',
		text: 'This was my first experience working with an iOS developer, and it turned out to be very positive. He was able to effectively solve the issues and bugs that came up throughout the project. Always available and willing to fix things quickly.'
	},
	{
		name: 'Justin Lahaie',
		role: 'Indie Developer',
		company: 'Independent',
		text: "Wow, just wow — I was struggling with something deep in my codebase and now it's completely solved. Great work."
	},
	{
		name: 'Gabriel John',
		role: 'Software Developer',
		company: 'Independent',
		text: 'Thank you for a job well done. That had really slowed me down and you sorted it cleanly in less than two days. Awesome stuff.'
	},
	{
		name: 'Alfonzo Welch',
		role: 'Founder',
		company: 'Baby Alert International Inc',
		text: 'Very skilled, professional engineer. We will hire him again.'
	},
	{
		name: 'Mustafa Toptas',
		role: 'Entrepreneur',
		company: 'Independent',
		text: 'Great engineer and reliable partner. Did a very good, deeply professional job.'
	}
];

export const faqItems: FaqItem[] = [
	{
		question: 'Can you build both the native iOS app and the AI backend end-to-end?',
		answer:
			'Yes. I specialize in owning the full vertical slice — native Swift & SwiftUI iOS apps paired with Python, LLM fine-tuning (LoRA/QLoRA), FastAPI, LangChain, RAG pipelines, OpenAI/Gemini integrations, and Supabase or Firebase backends.'
	},
	{
		question: 'How long does it take to ship an AI-powered iOS MVP to the App Store?',
		answer:
			'Focused native iOS + AI MVPs typically ship in 4 to 8 weeks across structured weekly milestones, covering architecture, SwiftUI implementation, AI backend orchestration, subscription setup, and App Store review submission.'
	},
	{
		question: 'Do you modernize existing legacy UIKit apps into SwiftUI?',
		answer:
			'Yes. I handle phased UIKit-to-SwiftUI migrations (as delivered for Leaf Calendar), eliminating memory leaks, introducing clean MVVM/VIPER boundaries, and adding modern AI features without disrupting live users.'
	},
	{
		question: 'How do global clients typically engage with you?',
		answer:
			'Founders and product teams work with me directly via fixed-milestone project scopes, dedicated monthly retainers, or verified contracts on Upwork and Contra. Use Atelier AI above to draft a technical brief in 30 seconds.'
	}
];

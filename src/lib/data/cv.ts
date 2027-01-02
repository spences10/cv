import { site_description, site_url } from '#lib/config.js';

export interface Role {
	id: string;
	position: string;
	company: string;
	start_date: string;
	end_date: string | null;
	summary: string[];
	highlights: string[];
	metrics: string[];
	tags: string[];
	case_study_slug?: string;
}

export interface Project {
	id: string;
	name: string;
	category: 'agent-harness' | 'knowledge-mcp' | 'svelte-oss';
	url: string;
	summary: string;
	tags: string[];
	featured?: boolean;
}

export interface TestimonialItem {
	id: string;
	name: string;
	title: string;
	date: string;
	relationship: string;
	paragraphs: string[];
}

export interface SkillGroup {
	category: string;
	skills: string[];
}

export const profile = {
	name: 'Scott Spence',
	label: 'Product Engineer | AI Engineering Lead | Svelte Ambassador',
	headline:
		'UK-based product engineer building production AI systems, coding-agent infrastructure, MCP tools, and SvelteKit products.',
	description: site_description,
	location: 'UK (Swanley, Kent)',
	email: 'cv@scottspence.com',
	github: 'spences10',
	website: 'scottspence.com',
	url: site_url,
	milestones: {
		typescript_since: '2020-04-01',
		commercial_dev_since: '2018-03-14',
		svelte_london_since: '2021-11-14',
		analyst_start: '2005-11-01',
		analyst_end: '2018-03-08',
	},
	same_as: [
		'https://scottspence.com',
		'https://github.com/spences10',
		'https://www.linkedin.com/in/spences10',
		'https://bsky.app/profile/scottspence.dev',
	],
} as const;

export const roles: Role[] = [
	{
		id: 'consulting',
		position: 'AI & Svelte Consultant',
		company: 'OES Technology Ltd',
		start_date: '2021-04-26',
		end_date: null,
		summary: [
			'Independent consultancy taking products from prototype to production and helping engineering teams adopt coding agents without lowering architectural standards. Contract product engineering, engineering leadership, and Svelte expertise.',
			'Product delivery covers SvelteKit and TypeScript platforms, cloud infrastructure, and production AI features. Coding-agent engineering covers deterministic guardrails, architecture boundary checks, searchable project knowledge, evals, and review workflows that keep teams in control while moving fast.',
			'Recognised by the Svelte core team as a Svelte Ambassador for sustained community contributions. Co-founder and organiser of Svelte Society London (running monthly community events since November 2021), international conference speaker, and technical author at scottspence.com with 2.1M+ page views and 791K+ unique visitors across 240+ articles.',
		],
		highlights: [
			'Authored 21 open-source MCP (Model Context Protocol) servers and tools since January 2025, accumulating 1,400+ GitHub stars, 260+ forks, and 11,000+ monthly npm downloads across search, memory, SQLite access, and workflow automation.',
			'Built a cohesive open-source coding-agent toolkit — Svarness, wiki0, omnirecall, nopeek, and MCPick — focused on context hygiene, session recall, secret safety, and repeatable verification.',
			'Speak and write on composable coding-agent harnesses, collaborative multi-agent teams, and persistent knowledge retrieval beyond context windows.',
		],
		metrics: [
			'2.1M+ blog page views',
			'21 MCP servers · 1,400+ stars',
			'Svelte Ambassador',
		],
		tags: [
			'SvelteKit',
			'TypeScript',
			'AI Engineering',
			'Coding Agents',
			'MCP',
			'WebMCP',
			'Technical Writing',
			'Speaking',
			'Consulting',
		],
		case_study_slug: 'composable-coding-agent-ecosystem',
	},
	{
		id: 'cloud-lobsters',
		position: 'Product Engineer',
		company: 'Cloud Lobsters',
		start_date: '2026-03-16',
		end_date: '2026-09-30',
		summary: [
			'Product engineer building client-facing insurance platforms, internal tools, and AI-assisted engineering workflows across SvelteKit, TypeScript, Azure/AWS cloud infrastructure, and LLM tooling. Architected a live reinsurance underwriting platform supporting roughly $20m in business, designed from day one for safe, high-standard coding-agent collaboration.',
		],
		highlights: [
			'Took a reinsurance underwriting platform from a clickable prototype with no backend to production in the client’s private Azure network in about six weeks, working solo for the first two months across the monorepo, web app, worker, rules, database, and domain packages. After handover, the team raised maximum underwriting capacity by over 130% (an eight-figure increase) in one week through rules and configuration rather than a rebuild.',
			'Maintained and extended a live UK deposit-replacement insurance platform, then built its claims platform from specification to production in about five weeks — covering mobile-only video evidence with location verification, transcription, tenant responses, and adjuster workflows. Discovered and repaired broken off-site production backups.',
			'Built deterministic architecture guardrails so coding agents could not erode codebase boundaries: AST-parsed blocking module-boundary rules, data-ownership checks, route-data checks, and CI gates that still guard production deploys and were adopted in a second product.',
			'Created a zero-dependency SQLite FTS5 documentation search CLI with fact extraction so coding agents retrieve exact requirements, schema notes, and decisions on demand across 291 documents instead of flooding context windows. Later open-sourced as wiki0.',
			'Engineered a verified client-release export pipeline ensuring clients receive only their application code while internal agency docs, agent skills, and delivery tooling remain isolated — failing the build if internal paths leak.',
			'Delivered cloud infrastructure and operational work across AWS and Azure: ECS/Container Apps, RDS/PostgreSQL, SES email, storage, secrets management, Terraform PRs, DNS, and production debugging.',
		],
		metrics: [
			'~$20m underwriting platform in 6 weeks',
			'130%+ capacity lift via config',
			'Claims platform in 5 weeks',
			'291 docs indexed in SQLite FTS5',
		],
		tags: [
			'SvelteKit',
			'TypeScript',
			'Azure',
			'AWS',
			'PostgreSQL',
			'Terraform',
			'SQLite',
			'FTS5',
			'Guardrails',
			'CI/CD',
			'Coding Agents',
			'Architecture',
		],
		case_study_slug: 'deterministic-guardrails-and-retrieval',
	},
	{
		id: 'xtendops',
		position: 'Engineering Team Lead',
		company: 'XtendOps',
		start_date: '2023-09-11',
		end_date: '2026-02-23',
		summary: [
			'Engineering team lead for a SvelteKit monorepo ecosystem powering AI customer service agents. Led 12 developers across two product teams (Customer Portal: 8, Smart Agent: 4) and served as primary architect for infrastructure, security, observability, and AI runtime decisions.',
		],
		highlights: [
			'Architected and shipped claude-sdk-runtime, a production AI customer service agent runtime on AWS ECS with Amazon Bedrock integration. Intelligent skill-based routing across chat, email, and SMS reduced average handle time (AHT) by 40% for enterprise accounts.',
			'Aligned AI observability across Langfuse and S3 trace archives, coordinating parallel multi-agent workstreams to validate trace parity, pricing telemetry, tool events, and automated GDPR-compliant trace cleanup.',
			'Pioneered structured coding-agent workflows across the engineering organisation — consolidating reusable skills, parallel worktree execution, and verification checklists across security, infrastructure, and runtime delivery.',
			'Led the Svelte 5 migration of the primary platform off a coupled Svelte 4 shared UI package onto native shadcn-svelte components, enabling 4 dependent applications to ship independently, and migrated high-risk fetch patterns to SvelteKit remote functions.',
			'Built reusable route-level ownership-validation security middleware across API endpoints and resolved high-severity production incidents including shadow-mode isolation issues and caching regressions.',
			'Evaluated and benchmarked the Vite 8 / Rolldown / OXC toolchain ahead of release to prepare monorepo build performance and plugin compatibility.',
		],
		metrics: [
			'40% reduction in average handle time',
			'Led 12 developers across 2 teams',
			'4 apps decoupled via Svelte 5',
		],
		tags: [
			'AI Agents',
			'Claude SDK',
			'AWS ECS',
			'Amazon Bedrock',
			'Langfuse',
			'OpenTelemetry',
			'Svelte 5',
			'shadcn-svelte',
			'SvelteKit',
			'Security',
			'Leadership',
			'Multi-Agent',
		],
		case_study_slug: 'production-ai-agent-runtime',
	},
];

export const projects: Project[] = [
	{
		id: 'svarness',
		name: 'Svarness',
		category: 'agent-harness',
		url: 'https://svarness.com',
		summary:
			'Open-source terminal coding-agent harness built with Svelte and OpenTUI. Supports inline diff review, session rewind, isolated replay/evals, and coordinated multi-agent workflows.',
		tags: [
			'Svelte',
			'OpenTUI',
			'Coding Agent',
			'Evals',
			'Multi-Agent',
		],
		featured: true,
	},
	{
		id: 'my-pi',
		name: 'my-pi',
		category: 'agent-harness',
		url: 'https://my-pi.dev',
		summary:
			'Composable terminal coding-agent environment combining MCP, LSP diagnostics, reusable skills, session recall, evals, telemetry, secret handling, and multi-agent workflows.',
		tags: [
			'MCP',
			'LSP',
			'Skills',
			'Evals',
			'Telemetry',
			'Multi-Agent',
		],
		featured: true,
	},
	{
		id: 'svortie',
		name: 'Svortie',
		category: 'agent-harness',
		url: 'https://svortie.com',
		summary:
			'AI agent orchestration platform with provider-agnostic execution, scheduled workflows, MCP servers, and isolated environments.',
		tags: ['AI Agents', 'Orchestration', 'MCP', 'Sandboxing'],
	},
	{
		id: 'wiki0',
		name: 'wiki0',
		category: 'knowledge-mcp',
		url: 'https://wiki0.app',
		summary:
			'Documentation search for coding agents. Indexes a repository’s docs into SQLite FTS5 and returns cited sections on demand so agents read only what they need.',
		tags: ['SQLite', 'FTS5', 'Retrieval', 'Documentation', 'CLI'],
		featured: true,
	},
	{
		id: 'omnirecall',
		name: 'omnirecall',
		category: 'knowledge-mcp',
		url: 'https://github.com/spences10/omnirecall',
		summary:
			'Unified local archive and search across past coding-agent sessions (Pi, Claude Code, Codex, OpenCode, and Svarness) with bounded context and evidence recall.',
		tags: ['Session Recall', 'SQLite', 'Claude Code', 'Codex', 'CLI'],
		featured: true,
	},
	{
		id: 'mcp-ecosystem',
		name: 'MCP Ecosystem',
		category: 'knowledge-mcp',
		url: 'https://github.com/spences10?tab=repositories&q=mcp&type=source',
		summary:
			'21 Model Context Protocol servers and tools built since January 2025 (1,400+ GitHub stars, 260+ forks, 11,000+ monthly npm downloads), anchored by mcp-omnisearch (Code Mode search gateway) and mcp-sqlite-tools.',
		tags: ['MCP', 'Code Mode', 'SQLite', 'Search', 'Open Source'],
		featured: true,
	},
	{
		id: 'mcpick',
		name: 'MCPick',
		category: 'knowledge-mcp',
		url: 'https://github.com/spences10/mcpick',
		summary:
			'Portable MCP server and agent-skill configuration manager across coding agents.',
		tags: ['MCP', 'Skills', 'DX'],
	},
	{
		id: 'nopeek',
		name: 'nopeek',
		category: 'knowledge-mcp',
		url: 'https://github.com/spences10/nopeek',
		summary:
			'Secret-hygiene guardrail that prevents accidental credential disclosure during coding-agent sessions.',
		tags: ['Security', 'Secrets', 'Agent Safety'],
	},
	{
		id: 'sveltest',
		name: 'Sveltest',
		category: 'svelte-oss',
		url: 'https://sveltest.dev',
		summary:
			'Maintained Svelte 5 testing examples and guidance for Vitest Browser Mode, Playwright, and AI-assisted development.',
		tags: ['Svelte 5', 'Vitest', 'Playwright', 'Testing'],
	},
	{
		id: 'svead',
		name: 'Svead',
		category: 'svelte-oss',
		url: 'https://github.com/spences10/svead',
		summary:
			'SvelteKit SEO and Schema.org metadata component used by Ashley Furniture and production SvelteKit sites.',
		tags: ['SvelteKit', 'SEO', 'Schema.org'],
	},
];

export const skill_groups: SkillGroup[] = [
	{
		category: 'AI & Agent Infrastructure',
		skills: [
			'Claude API & Agent SDK',
			'Multi-agent orchestration & harnesses',
			'MCP & WebMCP',
			'SQLite FTS5 knowledge retrieval',
			'Langfuse, OpenTelemetry & evals',
			'Deterministic CI guardrails',
		],
	},
	{
		category: 'Product Engineering',
		skills: [
			'Svelte 5 & SvelteKit',
			'TypeScript (including TS 7)',
			'shadcn-svelte & Tailwind CSS',
			'Node.js & Vite / Vite+',
			'Vitest Browser Mode & Playwright',
			'Accessibility & SEO',
		],
	},
	{
		category: 'Cloud & Delivery',
		skills: [
			'AWS (ECS, Bedrock, RDS, S3, SES)',
			'Azure (Container Apps, Private Networking)',
			'PostgreSQL & SQLite',
			'Terraform & Docker',
			'GitHub Actions & Monorepos (pnpm)',
			'Security middleware & GDPR retention',
		],
	},
];

export const testimonials: TestimonialItem[] = [
	{
		id: 'tara-whitaker',
		name: 'Tara Whitaker',
		title: 'CFO, Cloud Lobsters',
		date: '2026-09-23',
		relationship: 'managed Scott directly at Cloud Lobsters',
		paragraphs: [
			'I worked closely with Scott during his six-month engagement with Cloud Lobsters, where he joined us at a critical stage to strengthen our Svelte and AI development capabilities.',
			'Scott made an immediate impact. He quickly understood both the technical challenges and the commercial objectives behind the work, enabling him to contribute meaningfully from the outset. His deep knowledge of Svelte and practical experience with AI tooling helped us make better technical decisions and establish strong foundations for the project.',
			'Beyond his technical ability, Scott is dependable, pragmatic and easy to work with. He brought clarity to difficult problems and shared his expertise generously with the wider team.',
			'I would happily work with Scott again and strongly recommend him to any organisation looking for an experienced Svelte or AI engineer who can start delivering quickly.',
		],
	},
	{
		id: 'daniel-malmvarn',
		name: 'Daniel Malmvärn',
		title: 'CEO, Cloud Lobsters',
		date: '2026-09-23',
		relationship: 'managed Scott directly at Cloud Lobsters',
		paragraphs: [
			'We brought Scott into Cloud Lobsters for six months as our AI and Svelte expert, and he delivered from day one. He got up to speed quickly, bringing deep Svelte/SvelteKit and AI tooling expertise that raised the bar across the team.',
			'His input was particularly valuable early on, helping shape the technical direction and establish solid foundations for the project.',
			'Scott is a sharp, dependable engineer who we would bring back without hesitation. I would highly recommend him to any team looking for Svelte or AI engineering expertise.',
		],
	},
	{
		id: 'chris-ellis',
		name: 'Chris Ellis',
		title: 'Senior Director, AI Lab at Accordion',
		date: '2026-02-24',
		relationship: 'managed Scott directly at XtendOps',
		paragraphs: [
			'Scott joined my team at XtendOps when we were building an AI platform from scratch and shipping agentic systems into enterprise accounts. He owned the runtime architecture and consistently found the right level of abstraction. When production exposed things we hadn’t anticipated, he adapted quickly.',
			'He’s a genuine generalist. Broad experience across web development, comfortable anywhere in the stack (TypeScript, AWS, Svelte), and aware of what’s changing in the SWE ecosystem before the rest of the team. That meant he could assess new tools and approaches on their merits rather than defaulting to what he already knew. He’s forward-thinking without being reckless about it.',
			'On the team, he raised the standard through code reviews and pairing. Engineers wrote better code because Scott was reading it. He was generous with his time and patient with questions, which made him a great mentor for more junior engineers.',
		],
	},
];

export const interests = [
	'Building coding-agent tooling, sandboxed evals, and local-first developer utilities.',
	'Writing practical engineering guides at scottspence.com/posts.',
	'Mechanical keyboards — a never-ending rabbit hole.',
	'Mechanical engineering and restoration videos.',
	'Massive Drum and Bass fan.',
];

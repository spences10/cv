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
	print_summary?: string;
	tags: string[];
	featured?: boolean;
}

export interface TestimonialItem {
	id: string;
	name: string;
	title: string;
	date: string;
	relationship: string;
	print_quote: string;
	paragraphs: string[];
}

export const profile = {
	name: 'Scott Spence',
	label: 'Director, AI Product Engineer | Svelte Ambassador',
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
		id: 'accordion',
		position: 'Director, AI Product Engineer',
		company: 'Accordion',
		start_date: '2027-01-04',
		end_date: null,
		summary: [
			'Building applied AI products, proof-of-concepts, and reusable accelerators within Accordion’s Data, Analytics & AI practice (London / UK & Europe), partnering with private equity sponsors and portfolio company CFOs to turn finance, reporting, and operational workflows into scalable, observable production systems.',
		],
		highlights: [
			'Designing and building hands-on AI prototypes, demos, and production workflows across cloud and LLM platforms (Anthropic Claude, AWS Bedrock, Azure OpenAI) with evaluation, observability, identity, and auditability built in.',
			'Collaborating across distributed engineering, data, and advisory teams (UK, US, and Hyderabad) to take applied AI from experimentation to measurable commercial delivery.',
			'Contributing reusable AI frameworks, tooling, and engineering standards across the practice.',
		],
		metrics: [],
		tags: [
			'Applied AI',
			'AI Products',
			'Private Equity',
			'Anthropic Claude',
			'AWS Bedrock',
			'Azure OpenAI',
			'Evals',
			'Observability',
			'Architecture',
			'Leadership',
		],
	},
	{
		id: 'consulting',
		position: 'AI & Svelte Consultant',
		company: 'OES Technology Ltd',
		start_date: '2021-04-26',
		end_date: null,
		summary: [
			'Independent consultancy delivering prototype-to-production SvelteKit/TypeScript products and helping engineering teams adopt coding agents with deterministic guardrails and verification.',
		],
		highlights: [
			'Authored 21 open-source MCP servers and developer tools since Jan 2025 (1,400+ GitHub stars, 260+ forks, 11k+ monthly npm downloads) plus a composable coding-agent stack (Svarness, wiki0, omnirecall, nopeek, MCPick).',
			'Recognised Svelte Ambassador, co-founder/organiser of Svelte Society London (monthly events since Nov 2021), and international conference speaker on agent harnesses, collaborative teams, and persistent knowledge.',
			'Technical author at scottspence.com with 2.1M+ page views and 791K+ unique visitors across 240+ practical SvelteKit, TypeScript, and AI engineering articles.',
		],
		metrics: [
			'21 MCP tools · 1,400+ stars',
			'2.1M+ blog page views',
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
			'Built production insurance platforms, cloud infrastructure, and agent-safe engineering workflows across SvelteKit, TypeScript, Azure/AWS, and SQLite retrieval.',
		],
		highlights: [
			'Took a reinsurance underwriting platform (~$20m business volume) from clickable prototype to private Azure production in ~6 weeks (solo for 2 months); post-handover, the team increased max capacity by 130%+ in one week via rules/config without rebuilding.',
			'Shipped a UK insurance claims platform from spec to production in ~5 weeks (mobile video evidence, location checks, transcription, adjuster workflows) and repaired broken off-site production backups.',
			'Enforced deterministic coding-agent guardrails via AST-parsed module-boundary, data-ownership, and route checks in CI; retained and extended post-handover and adopted across a second product.',
			'Built a zero-dependency SQLite FTS5 docs search CLI across 291 project docs so agents fetch cited decisions on demand (open-sourced as wiki0), plus a verified client-release export pipeline and AWS/Azure/Terraform ops.',
		],
		metrics: [
			'~$20m platform in 6 weeks',
			'+130% capacity via config',
			'Claims platform in 5 weeks',
			'291 docs in SQLite FTS5',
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
			'Led 12 developers across Customer Portal (8) and Smart Agent (4) teams in a SvelteKit monorepo powering enterprise AI customer-service agents; primary architect for AI runtime, security, and observability.',
		],
		highlights: [
			'Architected claude-sdk-runtime on AWS ECS with Amazon Bedrock; skill-based routing across chat, email, and SMS reduced average handle time (AHT) by 40% for enterprise accounts.',
			'Aligned AI observability across Langfuse and S3 trace archives (tool events, pricing telemetry, automated GDPR trace cleanup) and built reusable route-level ownership-validation security middleware.',
			'Migrated the primary platform off a coupled Svelte 4 shared UI library onto Svelte 5 and native shadcn-svelte, enabling 4 dependent apps to ship independently, and moved high-risk fetches to SvelteKit remote functions.',
			'Pioneered team-wide coding-agent workflows (reusable skills, parallel worktrees, verification checklists) and benchmarked Vite 8 / Rolldown / OXC ahead of release.',
		],
		metrics: [
			'−40% average handle time',
			'Led 12 devs (2 teams)',
			'4 apps decoupled on Svelte 5',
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

export const earlier_experience = [
	{
		id: 'early-webdev-exp',
		title: 'Early Web Development & DevRel',
		period: '2018 – 2023',
		path: '/early-webdev-exp',
		summary:
			'Developer Relations Engineer at Storyblok, Developer Advocate at GraphCMS (now Hygraph), and Web Developer at Karmarama and Zaizi.',
		tags: [
			'Storyblok',
			'GraphCMS',
			'Hygraph',
			'Karmarama',
			'Zaizi',
			'Developer Relations',
			'DevRel',
		],
	},
	{
		id: 'non-webdev-exp',
		title: 'Senior Analyst Developer (Financial Services)',
		period: '2005 – 2018',
		path: '/non-webdev-exp',
		summary:
			'12+ years building enterprise Microsoft Office and VBA automation systems for major financial organisations.',
		tags: [
			'Financial Services',
			'Analyst Developer',
			'Automation',
			'VBA',
			'Microsoft Office',
		],
	},
] as const;

export const projects: Project[] = [
	{
		id: 'svarness',
		name: 'Svarness',
		category: 'agent-harness',
		url: 'https://svarness.com',
		summary:
			'Open-source terminal coding-agent harness built with Svelte and OpenTUI. Supports inline diff review, session rewind, isolated replay/evals, and coordinated multi-agent workflows.',
		print_summary:
			'Terminal coding-agent harness (Svelte + OpenTUI) with diff review, rewind, and evals.',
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
		print_summary:
			'Composable coding-agent environment with MCP, LSP diagnostics, skills, and evals.',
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
		print_summary:
			'Zero-dep SQLite FTS5 docs search returning cited sections for coding agents.',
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
		print_summary:
			'Unified local SQLite search archive across Pi, Claude Code, Codex, and OpenCode sessions.',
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
		print_summary:
			'21 MCP tools (1,400+ stars, 11k+ monthly npm downloads) incl. mcp-omnisearch & mcp-sqlite-tools.',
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
		print_summary:
			'Svelte 5 testing patterns for Vitest Browser Mode, Playwright, and agentic workflows.',
		tags: ['Svelte 5', 'Vitest', 'Playwright', 'Testing'],
		featured: true,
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

export const testimonials: TestimonialItem[] = [
	{
		id: 'chris-ellis',
		name: 'Chris Ellis',
		title: 'Senior Director, AI Lab at Accordion',
		date: '2026-02-24',
		relationship: 'managed Scott directly at XtendOps',
		print_quote:
			'He owned the runtime architecture and consistently found the right level of abstraction. When production exposed things we hadn’t anticipated, he adapted quickly... Engineers wrote better code because Scott was reading it.',
		paragraphs: [
			'Scott joined my team at XtendOps when we were building an AI platform from scratch and shipping agentic systems into enterprise accounts. He owned the runtime architecture and consistently found the right level of abstraction. When production exposed things we hadn’t anticipated, he adapted quickly.',
			'He’s a genuine generalist. Broad experience across web development, comfortable anywhere in the stack (TypeScript, AWS, Svelte), and aware of what’s changing in the SWE ecosystem before the rest of the team. That meant he could assess new tools and approaches on their merits rather than defaulting to what he already knew. He’s forward-thinking without being reckless about it.',
			'On the team, he raised the standard through code reviews and pairing. Engineers wrote better code because Scott was reading it. He was generous with his time and patient with questions, which made him a great mentor for more junior engineers.',
		],
	},
	{
		id: 'tara-whitaker',
		name: 'Tara Whitaker',
		title: 'CFO, Cloud Lobsters',
		date: '2026-09-23',
		relationship: 'managed Scott directly at Cloud Lobsters',
		print_quote:
			'Scott made an immediate impact. He quickly understood both the technical challenges and the commercial objectives behind the work... His deep knowledge of Svelte and practical experience with AI tooling helped us make better technical decisions.',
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
		print_quote:
			'We brought Scott into Cloud Lobsters for six months as our AI and Svelte expert, and he delivered from day one... Scott is a sharp, dependable engineer who we would bring back without hesitation.',
		paragraphs: [
			'We brought Scott into Cloud Lobsters for six months as our AI and Svelte expert, and he delivered from day one. He got up to speed quickly, bringing deep Svelte/SvelteKit and AI tooling expertise that raised the bar across the team.',
			'His input was particularly valuable early on, helping shape the technical direction and establish solid foundations for the project.',
			'Scott is a sharp, dependable engineer who we would bring back without hesitation. I would highly recommend him to any team looking for Svelte or AI engineering expertise.',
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

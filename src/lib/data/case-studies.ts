export interface CaseStudyDiagramNode {
	id: string;
	label: string;
	sublabel?: string;
	x: number;
	y: number;
	w: number;
	h: number;
	tone?: 'primary' | 'muted' | 'accent';
}

export interface CaseStudyDiagramEdge {
	from: string;
	to: string;
	label?: string;
}

export interface CaseStudy {
	slug: string;
	title: string;
	subtitle: string;
	context: string;
	role_id: string;
	period: string;
	outcomes: { label: string; value: string }[];
	tags: string[];
	diagram: {
		title: string;
		caption: string;
		width: number;
		height: number;
		nodes: CaseStudyDiagramNode[];
		edges: CaseStudyDiagramEdge[];
	};
	markdown: string;
}

export const case_studies: CaseStudy[] = [
	{
		slug: 'production-ai-agent-runtime',
		title: 'Production AI Agent Runtime & Telemetry Alignment',
		subtitle:
			'Operating multi-channel customer service agents on AWS ECS with skill-based routing, dual-sink observability, and deterministic security controls.',
		context: 'XtendOps · Engineering Team Lead',
		role_id: 'xtendops',
		period: '2023 – 2026',
		outcomes: [
			{ label: 'Average handle time', value: '−40%' },
			{ label: 'Engineering teams led', value: '12 devs (2 teams)' },
			{ label: 'Apps decoupled', value: '4 independent apps' },
		],
		tags: [
			'Claude SDK',
			'AWS ECS',
			'Amazon Bedrock',
			'Langfuse',
			'S3 Telemetry',
			'Svelte 5',
		],
		diagram: {
			title: 'Runtime & Telemetry Pipeline',
			caption:
				'Inbound customer interactions route into specialised agent skills with unified observability and security checks.',
			width: 720,
			height: 230,
			nodes: [
				{
					id: 'channels',
					label: 'Omnichannel Ingress',
					sublabel: 'Chat · Email · SMS',
					x: 16,
					y: 78,
					w: 148,
					h: 64,
					tone: 'muted',
				},
				{
					id: 'router',
					label: 'Skill Router',
					sublabel: 'Ownership + Policy',
					x: 204,
					y: 78,
					w: 148,
					h: 64,
					tone: 'primary',
				},
				{
					id: 'runtime',
					label: 'Agent Runtime',
					sublabel: 'ECS · Claude / Bedrock',
					x: 392,
					y: 78,
					w: 156,
					h: 64,
					tone: 'primary',
				},
				{
					id: 'langfuse',
					label: 'Langfuse Traces',
					sublabel: 'Live Evals & Cost',
					x: 584,
					y: 26,
					w: 120,
					h: 58,
					tone: 'accent',
				},
				{
					id: 's3',
					label: 'S3 Audit Archive',
					sublabel: 'GDPR Lifecycle',
					x: 584,
					y: 136,
					w: 120,
					h: 58,
					tone: 'muted',
				},
			],
			edges: [
				{ from: 'channels', to: 'router' },
				{ from: 'router', to: 'runtime' },
				{ from: 'runtime', to: 'langfuse' },
				{ from: 'runtime', to: 's3' },
			],
		},
		markdown: `## The problem

Enterprise customer-service teams were running manual multi-channel queues across chat, email, and SMS while trying to introduce LLM-driven automation without losing auditability, tenant isolation, or latency predictability.

Early prototypes worked in demos, but production exposed three hard realities:

- **Skill sprawl:** one monolithic system prompt degraded as policies, tool definitions, and channel rules multiplied.
- **Observability drift:** live debugging traces in Langfuse and durable compliance archives in S3 disagreed on tool events, token accounting, and generation metadata.
- **Platform coupling:** four SvelteKit applications depended on a shared Svelte 4 UI package, turning every design or runtime update into a coordinated release bottleneck.

## Architectural decisions

### 1. Skill-scoped runtime on AWS ECS

Instead of routing every customer message into a single broad prompt, the runtime decomposed workflows into focused skills with explicit tool boundaries, sub-scenarios, and per-channel formatting constraints.

- **Deployment:** containerised Node/TypeScript runtime on AWS ECS with Amazon Bedrock IAM integration and prompt-cache controls.
- **Guardrails:** reusable ownership-validation middleware enforced tenant and resource ownership across API routes rather than relying on per-handler checks.
- **Shadow-mode verification:** agent variants could run alongside existing queues, with strict isolation checks preventing shadow responses from leaking to live channels.

### 2. Unified telemetry schema (Langfuse + S3)

Rather than maintaining two separate instrumentation paths, trace emission was aligned around a single typed event contract capturing generation metadata, tool calls, token pricing, and session identifiers:

\`\`\`typescript
interface AlignedTraceEvent {
	trace_id: string;
	session_id: string;
	channel: 'chat' | 'email' | 'sms';
	skill: string;
	tool_events: Array<{
		name: string;
		duration_ms: number;
		status: 'ok' | 'error';
	}>;
	usage: {
		input_tokens: number;
		output_tokens: number;
		cache_read_tokens: number;
	};
}
\`\`\`

Automated retention jobs enforced GDPR-compliant trace cleanup on schedule without breaking aggregate cost metrics.

### 3. Decoupling the UI monorepo

Migrating the core application from a coupled Svelte 4 UI package to Svelte 5 and native \`shadcn-svelte\` primitives unblocked four dependent apps to deploy independently. Establishing clear Svelte 5 runes patterns and migrating high-risk client fetches to SvelteKit remote functions also gave coding agents clean, repeatable conventions to follow.

## Trade-offs & lessons

- **Rejected monolithic prompts:** harder to debug and test; modular skills made regression testing and handle-time attribution concrete.
- **Parallel agent workstreams need explicit contracts:** coordinating specialist workers (types, executor, pricing, tool events, verification) worked because each owned a bounded slice validated against shared tests and real traces.`,
	},
	{
		slug: 'deterministic-guardrails-and-retrieval',
		title: 'Deterministic Guardrails & Zero-Dep Retrieval',
		subtitle:
			'Keeping coding agents fast without letting them erode module boundaries or drown in growing project documentation.',
		context: 'Cloud Lobsters · Product Engineer',
		role_id: 'cloud-lobsters',
		period: '2026',
		outcomes: [
			{ label: 'Underwriting launch', value: '~6 weeks to prod' },
			{ label: 'Capacity expansion', value: '+130% via config' },
			{ label: 'Docs corpus indexed', value: '291 documents' },
		],
		tags: [
			'AST Guardrails',
			'SQLite FTS5',
			'wiki0',
			'Azure Private Net',
			'CI Gates',
			'SvelteKit',
		],
		diagram: {
			title: 'Agent-Safe Delivery Loop',
			caption:
				'Agents query cited project facts via SQLite FTS5 and ship through deterministic CI boundary gates.',
			width: 720,
			height: 220,
			nodes: [
				{
					id: 'docs',
					label: '291 Project Docs',
					sublabel: 'Specs · ADRs · Schema',
					x: 32,
					y: 30,
					w: 168,
					h: 62,
					tone: 'muted',
				},
				{
					id: 'fts',
					label: 'SQLite FTS5 CLI',
					sublabel: 'Cited Snippets (wiki0)',
					x: 32,
					y: 126,
					w: 168,
					h: 62,
					tone: 'accent',
				},
				{
					id: 'agent',
					label: 'Coding Agent + Dev',
					sublabel: 'Monorepo Changes',
					x: 276,
					y: 78,
					w: 168,
					h: 64,
					tone: 'primary',
				},
				{
					id: 'checks',
					label: 'AST Boundary Gates',
					sublabel: 'Imports · Ownership',
					x: 520,
					y: 30,
					w: 168,
					h: 62,
					tone: 'primary',
				},
				{
					id: 'export',
					label: 'Verified Export',
					sublabel: 'Client Repo · Azure',
					x: 520,
					y: 126,
					w: 168,
					h: 62,
					tone: 'muted',
				},
			],
			edges: [
				{ from: 'docs', to: 'fts' },
				{ from: 'fts', to: 'agent' },
				{ from: 'agent', to: 'checks' },
				{ from: 'checks', to: 'export' },
			],
		},
		markdown: `## The problem

Moving a greenfield reinsurance underwriting platform from a clickable prototype to a private Azure production network in six weeks — solo for the first two months — required heavy leverage from coding agents. The same velocity was needed shortly after to ship a mobile-first insurance claims platform in five weeks.

Left unchecked, coding agents fail in two predictable ways:

1. **Architectural drift:** agents take the shortest import path, leaking database calls into routes, crossing domain boundaries, or duplicating validation logic.
2. **Context rot:** once project specifications, domain decisions, and schema notes pass a few dozen Markdown files, stuffing docs into prompts wastes tokens and buries the one paragraph that matters.

## Architectural decisions

### 1. Blocking AST boundary checks instead of prose rules

Prompt instructions like *"don't import DB helpers directly from routes"* get ignored as context grows. Instead, architectural constraints became deterministic scripts in CI:

\`\`\`bash
pnpm check:boundaries   # AST-parsed import graph & package boundary rules
pnpm check:routes       # Route data-ownership & access enforcement
pnpm check              # Strict type-checking & zero-warning lint
\`\`\`

Because rules run mechanically on every change, both humans and coding agents get immediate, unambiguous failure messages. After handover, the client team kept the gates enabled, extended them, and adopted the same checker in a second product.

### 2. SQLite FTS5 retrieval over vector databases

At 291 project documents, a vector database + embedding pipeline would have added infrastructure, API latency, and drift for zero gain. A zero-dependency SQLite FTS5 CLI indexed headings, facts, and paragraphs locally in milliseconds and returned exact file-and-section citations:

\`\`\`sql
SELECT path, heading, snippet(docs_fts, 2, '[', ']', '…', 24)
FROM docs_fts
WHERE docs_fts MATCH ?
ORDER BY bm25(docs_fts)
LIMIT 8;
\`\`\`

Agents stopped reading whole folders speculatively and pulled only the relevant decision records. That internal tool proved useful enough that a teammate adopted it on another engagement and it was extracted as [wiki0](https://wiki0.app).

### 3. Verified client-release export boundary

Agency delivery repos naturally accumulate internal skills, retrospective notes, and delivery tooling. Rather than manually scrubbing branches at handover, the release pipeline exported only the client application tree and failed automatically if any internal path or reference leaked across the boundary.

## Trade-offs & lessons

- **Configuration over rewrites:** cleanly separating underwriting rules, domain logic, worker jobs, and database packages let the team expand maximum underwriting capacity by over 130% in a single week via configuration after handover.
- **Guardrails compound:** deterministic checks cost a couple of days upfront and save weeks of review friction across every subsequent feature.`,
	},
	{
		slug: 'composable-coding-agent-ecosystem',
		title: 'Svarness & a Composable Coding-Agent Ecosystem',
		subtitle:
			'Why I build small, interoperable tools — harness, docs search, session recall, secret safety, and MCP — instead of one opaque black-box agent.',
		context: 'Open Source · OES Technology Ltd',
		role_id: 'consulting',
		period: '2025 – Present',
		outcomes: [
			{ label: 'MCP tools published', value: '21 packages' },
			{ label: 'Community adoption', value: '1,400+ stars' },
			{ label: 'Monthly downloads', value: '11k+ / month' },
		],
		tags: [
			'Svarness',
			'OpenTUI',
			'wiki0',
			'omnirecall',
			'nopeek',
			'MCP / WebMCP',
		],
		diagram: {
			title: 'Composable Agent Tooling Stack',
			caption:
				'Each tool solves one durable engineering problem and composes cleanly across coding agents.',
			width: 720,
			height: 220,
			nodes: [
				{
					id: 'harness',
					label: 'Svarness / my-pi',
					sublabel: 'Harness · Diffs · Evals',
					x: 244,
					y: 22,
					w: 232,
					h: 60,
					tone: 'primary',
				},
				{
					id: 'wiki0',
					label: 'wiki0',
					sublabel: 'Docs FTS5 Retrieval',
					x: 24,
					y: 132,
					w: 148,
					h: 62,
					tone: 'accent',
				},
				{
					id: 'recall',
					label: 'omnirecall',
					sublabel: 'Cross-Agent History',
					x: 196,
					y: 132,
					w: 152,
					h: 62,
					tone: 'accent',
				},
				{
					id: 'nopeek',
					label: 'nopeek',
					sublabel: 'Secret Hygiene',
					x: 372,
					y: 132,
					w: 148,
					h: 62,
					tone: 'muted',
				},
				{
					id: 'mcp',
					label: 'MCPick + Omnisearch',
					sublabel: 'Config · Code Mode',
					x: 544,
					y: 132,
					w: 156,
					h: 62,
					tone: 'muted',
				},
			],
			edges: [
				{ from: 'harness', to: 'wiki0' },
				{ from: 'harness', to: 'recall' },
				{ from: 'harness', to: 'nopeek' },
				{ from: 'harness', to: 'mcp' },
			],
		},
		markdown: `## The philosophy

Most AI developer tools try to own the whole workflow in a monolithic wrapper. In daily production engineering, models and harnesses change every few months — what lasts is your **engineering context, verification discipline, and composable primitives**.

Each project in this ecosystem addresses one sharp bottleneck observed during real product delivery:

- **[Svarness](https://svarness.com):** an open-source terminal coding-agent harness built with Svelte and OpenTUI. Treats diff review, session rewind, isolated replay, and model/workflow evals as first-class primitives rather than afterthoughts.
- **[wiki0](https://wiki0.app):** local SQLite FTS5 documentation search returning bounded, cited sections so agents stop blowing context budgets on full-folder reads.
- **[omnirecall](https://github.com/spences10/omnirecall):** a single local SQLite archive indexing sessions across Claude Code, Pi, Codex, OpenCode, and Svarness so engineering decisions survive across sessions and tools.
- **[nopeek](https://github.com/spences10/nopeek):** reduces accidental secret exposure in coding-agent sessions.
- **[MCPick](https://github.com/spences10/mcpick) & [mcp-omnisearch](https://github.com/spences10/mcp-omnisearch):** portable MCP/skill config plus a shift from bloated per-provider tool wrappers to programmable Code Mode execution inside a sandboxed QuickJS runtime.

## Why local-first SQLite & progressive web standards

Across these tools, two technical bets keep paying off:

1. **SQLite FTS5 before vector infrastructure:** zero deployment overhead, deterministic ranking, instant local queries, and inspectable citations.
2. **Meet agents where they already operate:** CLI primitives for local coding agents, \`/llms.txt\` + \`/cv.md\` + \`/cv.json\` for headless retrieval, and **WebMCP** (\`document.modelContext.registerTool\`) for browser-based agents visiting live web pages — without bolting unnecessary servers onto every static site.

\`\`\`typescript
// Progressive WebMCP registration on this CV site
const ctx =
	(document as Document & { modelContext?: ModelContext })
		.modelContext ??
	(navigator as Navigator & { modelContext?: ModelContext })
		.modelContext;

ctx?.registerTool({
	name: 'search_cv',
	description: 'Search Scott Spence’s CV with cited sources.',
	inputSchema: {
		type: 'object',
		properties: { query: { type: 'string' } },
		required: ['query'],
	},
	execute: async ({ query }) => ({
		content: [{ type: 'text', text: JSON.stringify(search_cv(query)) }],
	}),
});
\`\`\``,
	},
];

export function get_case_study(slug: string) {
	return case_studies.find((study) => study.slug === slug);
}

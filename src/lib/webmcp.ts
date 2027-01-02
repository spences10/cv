import { goto } from '$app/navigation';
import {
	case_studies,
	get_case_study,
} from '#lib/data/case-studies.js';
import {
	earlier_experience,
	profile,
	projects,
	roles,
	testimonials,
} from '#lib/data/cv.js';
import { search_cv } from '#lib/data/search.js';

export interface WebMcpToolDefinition {
	name: string;
	title?: string;
	description: string;
	inputSchema: Record<string, unknown>;
	annotations?: {
		readOnlyHint?: boolean;
	};
	execute: (
		input: Record<string, unknown>,
		context?: { signal?: AbortSignal },
	) => Promise<unknown>;
}

interface ModelContextSurface {
	registerTool?: (
		tool: WebMcpToolDefinition,
		options?: { signal?: AbortSignal },
	) => unknown;
	unregisterTool?: (name: string) => void;
	provideContext?: (options: {
		tools: WebMcpToolDefinition[];
	}) => unknown;
	clearContext?: () => void;
	getTools?: () => Promise<Array<{ name: string }>>;
	executeTool?: (
		tool: { name: string },
		input: Record<string, unknown>,
	) => Promise<unknown>;
}

export type WebMcpSurfaceStatus =
	| 'document.modelContext'
	| 'navigator.modelContext'
	| 'unavailable';

function get_model_context(): {
	surface: ModelContextSurface | null;
	source: WebMcpSurfaceStatus;
} {
	if (typeof document !== 'undefined') {
		const doc_ctx = (
			document as Document & { modelContext?: ModelContextSurface }
		).modelContext;
		if (
			doc_ctx &&
			(typeof doc_ctx.registerTool === 'function' ||
				typeof doc_ctx.provideContext === 'function')
		) {
			return { surface: doc_ctx, source: 'document.modelContext' };
		}
	}

	if (typeof navigator !== 'undefined') {
		const nav_ctx = (
			navigator as Navigator & { modelContext?: ModelContextSurface }
		).modelContext;
		if (
			nav_ctx &&
			(typeof nav_ctx.registerTool === 'function' ||
				typeof nav_ctx.provideContext === 'function')
		) {
			return { surface: nav_ctx, source: 'navigator.modelContext' };
		}
	}

	return { surface: null, source: 'unavailable' };
}

export function detect_webmcp_surface(): WebMcpSurfaceStatus {
	return get_model_context().source;
}

export const webmcp_tools: WebMcpToolDefinition[] = [
	{
		name: 'search_cv',
		title: 'Search Scott Spence’s CV',
		description:
			'BM25 search across Scott Spence’s roles, projects, engineering deep dives, skills, and testimonials. Returns ranked hits with cited URLs.',
		annotations: { readOnlyHint: true },
		inputSchema: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					description:
						'Topic, skill, technology, or question (e.g. "AWS ECS telemetry", "SQLite FTS5", "Svelte 5").',
				},
				limit: {
					type: 'number',
					description: 'Maximum results to return (1–12, default 6).',
				},
			},
			required: ['query'],
		},
		execute: async (input) => {
			const query =
				typeof input.query === 'string' ? input.query.trim() : '';
			const limit =
				typeof input.limit === 'number'
					? Math.min(Math.max(Math.round(input.limit), 1), 12)
					: 6;
			if (!query) {
				return {
					error: 'Provide a non-empty query string.',
					hits: [],
				};
			}
			const hits = search_cv(query, limit);
			return {
				query,
				count: hits.length,
				hits,
			};
		},
	},
	{
		name: 'get_experience',
		title: 'Get Employment History',
		description:
			'Retrieve Scott Spence’s structured employment history, outcomes, and earlier career summaries. Optionally filter by company or role id.',
		annotations: { readOnlyHint: true },
		inputSchema: {
			type: 'object',
			properties: {
				role_id: {
					type: 'string',
					description:
						'Optional role identifier: "accordion", "consulting", "cloud-lobsters", or "xtendops".',
				},
			},
		},
		execute: async (input) => {
			const role_id =
				typeof input.role_id === 'string'
					? input.role_id.trim().toLowerCase()
					: '';
			const filtered = role_id
				? roles.filter(
						(r) =>
							r.id === role_id ||
							r.company.toLowerCase().includes(role_id),
					)
				: roles;
			return {
				profile: {
					name: profile.name,
					label: profile.label,
					location: profile.location,
				},
				roles: filtered,
				earlier_experience,
			};
		},
	},
	{
		name: 'get_projects',
		title: 'List Open Source Projects',
		description:
			'List Scott Spence’s open-source and AI engineering projects, optionally filtered by category.',
		annotations: { readOnlyHint: true },
		inputSchema: {
			type: 'object',
			properties: {
				category: {
					type: 'string',
					enum: ['agent-harness', 'knowledge-mcp', 'svelte-oss'],
					description: 'Optional project category filter.',
				},
			},
		},
		execute: async (input) => {
			const category =
				typeof input.category === 'string' ? input.category : '';
			const filtered = category
				? projects.filter((p) => p.category === category)
				: projects;
			return {
				count: filtered.length,
				projects: filtered,
			};
		},
	},
	{
		name: 'get_case_study',
		title: 'Get Engineering Deep Dive',
		description:
			'List engineering deep dives or fetch the full architectural write-up and outcomes for a specific slug.',
		annotations: { readOnlyHint: true },
		inputSchema: {
			type: 'object',
			properties: {
				slug: {
					type: 'string',
					description:
						'Optional slug: "production-ai-agent-runtime", "deterministic-guardrails-and-retrieval", or "composable-coding-agent-ecosystem".',
				},
			},
		},
		execute: async (input) => {
			const slug =
				typeof input.slug === 'string' ? input.slug.trim() : '';
			if (!slug) {
				return {
					case_studies: case_studies.map((s) => ({
						slug: s.slug,
						title: s.title,
						subtitle: s.subtitle,
						context: s.context,
						outcomes: s.outcomes,
					})),
				};
			}
			const study = get_case_study(slug);
			if (!study) {
				return {
					error: `Unknown case study slug "${slug}".`,
					available: case_studies.map((s) => s.slug),
				};
			}
			return study;
		},
	},
	{
		name: 'get_testimonials',
		title: 'Read Manager References',
		description:
			'Read published references from Scott Spence’s former managers and engineering leaders.',
		annotations: { readOnlyHint: true },
		inputSchema: {
			type: 'object',
			properties: {},
		},
		execute: async () => ({ testimonials }),
	},
	{
		name: 'navigate_cv',
		title: 'Navigate Active CV Tab',
		description:
			'Navigate the user’s active browser tab to a specific CV route or section anchor (e.g. "/work/production-ai-agent-runtime", "/oss", "/#xtendops").',
		annotations: { readOnlyHint: true },
		inputSchema: {
			type: 'object',
			properties: {
				target: {
					type: 'string',
					description:
						'Internal path or anchor starting with "/" (e.g. "/", "/work", "/oss", "/agent", "/#cloud-lobsters").',
				},
			},
			required: ['target'],
		},
		execute: async (input) => {
			const target =
				typeof input.target === 'string' ? input.target.trim() : '';
			if (!target.startsWith('/') || target.startsWith('//')) {
				return {
					error: 'Target must be an internal path starting with "/".',
				};
			}
			if (typeof window !== 'undefined') {
				await goto(target);
			}
			return { navigated_to: target };
		},
	},
];

export function register_webmcp_tools(): () => void {
	const { surface } = get_model_context();
	if (!surface) return () => {};

	const controller = new AbortController();
	const registered: string[] = [];

	if (typeof surface.registerTool === 'function') {
		for (const tool of webmcp_tools) {
			try {
				surface.registerTool(tool, { signal: controller.signal });
				registered.push(tool.name);
			} catch {
				try {
					surface.registerTool(tool);
					registered.push(tool.name);
				} catch {
					// Ignore duplicate or unsupported registrations gracefully.
				}
			}
		}
	} else if (typeof surface.provideContext === 'function') {
		try {
			surface.provideContext({ tools: webmcp_tools });
		} catch {
			// Ignore unsupported provideContext errors.
		}
	}

	return () => {
		controller.abort();
		if (typeof surface.unregisterTool === 'function') {
			for (const name of registered) {
				try {
					surface.unregisterTool(name);
				} catch {
					// Ignore cleanup errors.
				}
			}
		} else if (typeof surface.clearContext === 'function') {
			try {
				surface.clearContext();
			} catch {
				// Ignore cleanup errors.
			}
		}
	};
}

export async function invoke_webmcp_tool(
	name: string,
	input: Record<string, unknown>,
): Promise<{ text: string; via: 'browser-runtime' | 'local' }> {
	const { surface } = get_model_context();

	// When real Chromium WebMCP exposes getTools/executeTool, invoke through it directly.
	if (
		surface &&
		typeof surface.getTools === 'function' &&
		typeof surface.executeTool === 'function'
	) {
		try {
			const browser_tools = await surface.getTools();
			const match = browser_tools.find((t) => t.name === name);
			if (match) {
				const raw = await surface.executeTool(match, input);
				const text =
					typeof raw === 'string'
						? format_json_if_valid(raw)
						: JSON.stringify(raw, null, 2);
				return { text, via: 'browser-runtime' };
			}
		} catch {
			// Fall back to direct execution below.
		}
	}

	const tool = webmcp_tools.find((t) => t.name === name);
	if (!tool) {
		return {
			text: JSON.stringify(
				{ error: `Unknown tool "${name}".` },
				null,
				2,
			),
			via: 'local',
		};
	}

	const data = await tool.execute(input);
	return {
		text: JSON.stringify(data, null, 2),
		via: 'local',
	};
}

function format_json_if_valid(value: string) {
	try {
		return JSON.stringify(JSON.parse(value), null, 2);
	} catch {
		return value;
	}
}

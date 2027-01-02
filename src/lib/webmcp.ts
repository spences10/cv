import { goto } from '$app/navigation';
import {
	case_studies,
	get_case_study,
} from '#lib/data/case-studies.js';
import {
	profile,
	projects,
	roles,
	skill_groups,
	testimonials,
} from '#lib/data/cv.js';
import { search_cv } from '#lib/data/search.js';

export interface WebMcpToolResult {
	content: Array<{ type: 'text'; text: string }>;
}

export interface WebMcpToolDefinition {
	name: string;
	description: string;
	inputSchema: Record<string, unknown>;
	annotations?: {
		readOnlyHint?: boolean;
	};
	execute: (
		input: Record<string, unknown>,
	) => Promise<WebMcpToolResult>;
}

interface ModelContextSurface {
	registerTool?: (tool: WebMcpToolDefinition) => void;
	unregisterTool?: (name: string) => void;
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
		if (doc_ctx && typeof doc_ctx.registerTool === 'function') {
			return { surface: doc_ctx, source: 'document.modelContext' };
		}
	}

	if (typeof navigator !== 'undefined') {
		const nav_ctx = (
			navigator as Navigator & { modelContext?: ModelContextSurface }
		).modelContext;
		if (nav_ctx && typeof nav_ctx.registerTool === 'function') {
			return { surface: nav_ctx, source: 'navigator.modelContext' };
		}
	}

	return { surface: null, source: 'unavailable' };
}

export function detect_webmcp_surface(): WebMcpSurfaceStatus {
	return get_model_context().source;
}

const json_result = (data: unknown): WebMcpToolResult => ({
	content: [{ type: 'text', text: JSON.stringify(data, null, 2) }],
});

export const webmcp_tools: WebMcpToolDefinition[] = [
	{
		name: 'search_cv',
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
				return json_result({
					error: 'Provide a non-empty query string.',
					hits: [],
				});
			}
			const hits = search_cv(query, limit);
			return json_result({
				query,
				count: hits.length,
				hits,
			});
		},
	},
	{
		name: 'get_experience',
		description:
			'Retrieve Scott Spence’s structured employment history, outcomes, and skill groups. Optionally filter by company or role id.',
		annotations: { readOnlyHint: true },
		inputSchema: {
			type: 'object',
			properties: {
				role_id: {
					type: 'string',
					description:
						'Optional role identifier: "consulting", "cloud-lobsters", or "xtendops".',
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
			return json_result({
				profile: {
					name: profile.name,
					label: profile.label,
					location: profile.location,
				},
				roles: filtered,
				skill_groups,
			});
		},
	},
	{
		name: 'get_projects',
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
			return json_result({
				count: filtered.length,
				projects: filtered,
			});
		},
	},
	{
		name: 'get_case_study',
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
				return json_result({
					case_studies: case_studies.map((s) => ({
						slug: s.slug,
						title: s.title,
						subtitle: s.subtitle,
						context: s.context,
						outcomes: s.outcomes,
					})),
				});
			}
			const study = get_case_study(slug);
			if (!study) {
				return json_result({
					error: `Unknown case study slug "${slug}".`,
					available: case_studies.map((s) => s.slug),
				});
			}
			return json_result(study);
		},
	},
	{
		name: 'get_testimonials',
		description:
			'Read published references from Scott Spence’s former managers and engineering leaders.',
		annotations: { readOnlyHint: true },
		inputSchema: {
			type: 'object',
			properties: {},
		},
		execute: async () => json_result({ testimonials }),
	},
	{
		name: 'navigate_cv',
		description:
			'Navigate the user’s active browser tab to a specific CV route or section anchor (e.g. "/work/production-ai-agent-runtime", "/replay", "/#xtendops").',
		annotations: { readOnlyHint: true },
		inputSchema: {
			type: 'object',
			properties: {
				target: {
					type: 'string',
					description:
						'Internal path or anchor starting with "/" (e.g. "/", "/work", "/replay", "/agent", "/#cloud-lobsters").',
				},
			},
			required: ['target'],
		},
		execute: async (input) => {
			const target =
				typeof input.target === 'string' ? input.target.trim() : '';
			if (!target.startsWith('/') || target.startsWith('//')) {
				return json_result({
					error: 'Target must be an internal path starting with "/".',
				});
			}
			if (typeof window !== 'undefined') {
				await goto(target);
			}
			return json_result({ navigated_to: target });
		},
	},
];

export function register_webmcp_tools(): () => void {
	const { surface } = get_model_context();
	if (!surface?.registerTool) return () => {};

	const registered: string[] = [];
	for (const tool of webmcp_tools) {
		try {
			surface.registerTool(tool);
			registered.push(tool.name);
		} catch {
			// Ignore duplicate or unsupported tool registrations gracefully.
		}
	}

	return () => {
		if (!surface.unregisterTool) return;
		for (const name of registered) {
			try {
				surface.unregisterTool(name);
			} catch {
				// Ignore cleanup errors.
			}
		}
	};
}

export async function invoke_webmcp_tool(
	name: string,
	input: Record<string, unknown>,
): Promise<WebMcpToolResult> {
	const tool = webmcp_tools.find((t) => t.name === name);
	if (!tool) {
		return json_result({ error: `Unknown tool "${name}".` });
	}
	return tool.execute(input);
}

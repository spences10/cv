export type OssCategory =
	| 'agent-harness'
	| 'knowledge-mcp'
	| 'svelte-oss';

export interface TrackedRepoConfig {
	repo: string;
	name: string;
	category: OssCategory;
	summary: string;
	homepage?: string;
	npm_package?: string;
	install_cmd?: string;
	fallback_stars: number;
	fallback_forks: number;
	fallback_downloads?: number;
	fallback_pushed_at: string;
}

export interface OssRepoStats {
	repo: string;
	name: string;
	category: OssCategory;
	summary: string;
	github_url: string;
	homepage?: string;
	npm_package?: string;
	npm_url?: string;
	install_cmd?: string;
	stars: number;
	forks: number;
	monthly_downloads: number | null;
	language: string;
	pushed_at: string;
}

export interface OssDashboardData {
	source: 'live' | 'snapshot';
	fetched_at: string;
	totals: {
		stars: number;
		forks: number;
		monthly_downloads: number;
		mcp_repos: number;
		mcp_stars: number;
		latest_push: string;
	};
	repos: OssRepoStats[];
}

export const TRACKED_REPOS: readonly TrackedRepoConfig[] = [
	{
		repo: 'svarness',
		name: 'Svarness',
		category: 'agent-harness',
		summary:
			'Open-source terminal coding-agent harness built with Svelte and OpenTUI. Diff review, session rewind, replay/evals, and multi-agent workflows.',
		homepage: 'https://svarness.com',
		npm_package: 'svarness',
		install_cmd: 'pnpx svarness',
		fallback_stars: 17,
		fallback_forks: 0,
		fallback_downloads: 7129,
		fallback_pushed_at: '2027-01-01T22:00:00Z',
	},
	{
		repo: 'my-pi',
		name: 'my-pi',
		category: 'agent-harness',
		summary:
			'Composable terminal coding-agent environment combining MCP, LSP diagnostics, reusable skills, session recall, evals, telemetry, and secret handling.',
		homepage: 'https://my-pi.dev',
		fallback_stars: 148,
		fallback_forks: 23,
		fallback_pushed_at: '2027-01-02T10:12:27Z',
	},
	{
		repo: 'mcp-sequentialthinking-tools',
		name: 'mcp-sequentialthinking-tools',
		category: 'knowledge-mcp',
		summary:
			'MCP server guiding structured step-by-step reasoning with dynamic tool recommendations across multi-step agent tasks.',
		npm_package: 'mcp-sequentialthinking-tools',
		install_cmd: 'pnpx mcp-sequentialthinking-tools',
		fallback_stars: 587,
		fallback_forks: 83,
		fallback_downloads: 1200,
		fallback_pushed_at: '2026-12-27T01:00:00Z',
	},
	{
		repo: 'mcp-omnisearch',
		name: 'mcp-omnisearch',
		category: 'knowledge-mcp',
		summary:
			'Unified search gateway across providers with Code Mode execution inside a sandboxed runtime.',
		npm_package: 'mcp-omnisearch',
		install_cmd: 'pnpx mcp-omnisearch',
		fallback_stars: 363,
		fallback_forks: 46,
		fallback_downloads: 1716,
		fallback_pushed_at: '2026-12-29T11:28:58Z',
	},
	{
		repo: 'mcp-svelte-docs',
		name: 'mcp-svelte-docs',
		category: 'knowledge-mcp',
		summary:
			'MCP server providing structured, up-to-date Svelte 5 and SvelteKit documentation directly to coding agents.',
		npm_package: 'mcp-svelte-docs',
		install_cmd: 'pnpx mcp-svelte-docs',
		fallback_stars: 124,
		fallback_forks: 9,
		fallback_downloads: 900,
		fallback_pushed_at: '2026-12-27T01:00:00Z',
	},
	{
		repo: 'mcpick',
		name: 'MCPick',
		category: 'knowledge-mcp',
		summary:
			'Portable MCP server and agent-skill configuration manager across coding-agent tools.',
		npm_package: 'mcpick',
		install_cmd: 'pnpx mcpick',
		fallback_stars: 103,
		fallback_forks: 18,
		fallback_downloads: 1100,
		fallback_pushed_at: '2026-12-30T11:44:44Z',
	},
	{
		repo: 'wiki0',
		name: 'wiki0',
		category: 'knowledge-mcp',
		summary:
			'Zero-dependency SQLite FTS5 documentation search CLI returning bounded, cited sections for coding agents.',
		homepage: 'https://wiki0.app',
		npm_package: '@wiki0/cli',
		install_cmd: 'pnpx @wiki0/cli',
		fallback_stars: 6,
		fallback_forks: 0,
		fallback_downloads: 316,
		fallback_pushed_at: '2027-01-01T17:23:20Z',
	},
	{
		repo: 'omnirecall',
		name: 'omnirecall',
		category: 'knowledge-mcp',
		summary:
			'Unified local SQLite archive and search across past Pi, Claude Code, Codex, OpenCode, and Svarness sessions.',
		npm_package: 'omnirecall',
		install_cmd: 'pnpx omnirecall',
		fallback_stars: 5,
		fallback_forks: 0,
		fallback_downloads: 372,
		fallback_pushed_at: '2026-12-27T20:45:20Z',
	},
	{
		repo: 'mcp-sqlite-tools',
		name: 'mcp-sqlite-tools',
		category: 'knowledge-mcp',
		summary:
			'Safe, structured SQLite inspection and query tools exposed over Model Context Protocol.',
		npm_package: 'mcp-sqlite-tools',
		install_cmd: 'pnpx mcp-sqlite-tools',
		fallback_stars: 20,
		fallback_forks: 5,
		fallback_downloads: 1417,
		fallback_pushed_at: '2026-12-27T02:07:46Z',
	},
	{
		repo: 'nopeek',
		name: 'nopeek',
		category: 'knowledge-mcp',
		summary:
			'Secret-hygiene guardrail that prevents accidental credential disclosure in coding-agent sessions.',
		npm_package: 'nopeek',
		install_cmd: 'pnpx nopeek',
		fallback_stars: 20,
		fallback_forks: 1,
		fallback_downloads: 437,
		fallback_pushed_at: '2026-12-27T01:55:47Z',
	},
	{
		repo: 'sveltekit-embed',
		name: 'sveltekit-embed',
		category: 'svelte-oss',
		summary:
			'Zero-bloat embed components (YouTube, Bluesky, Spotify, CodePen, and more) for SvelteKit sites.',
		npm_package: 'sveltekit-embed',
		install_cmd: 'pnpm add sveltekit-embed',
		fallback_stars: 239,
		fallback_forks: 17,
		fallback_downloads: 6025,
		fallback_pushed_at: '2027-01-02T09:36:29Z',
	},
	{
		repo: 'svead',
		name: 'Svead',
		category: 'svelte-oss',
		summary:
			'SvelteKit SEO and Schema.org metadata component used in production sites including Ashley Furniture.',
		npm_package: 'svead',
		install_cmd: 'pnpm add svead',
		fallback_stars: 116,
		fallback_forks: 6,
		fallback_downloads: 6212,
		fallback_pushed_at: '2027-01-02T07:18:39Z',
	},
	{
		repo: 'sveltest',
		name: 'Sveltest',
		category: 'svelte-oss',
		summary:
			'Maintained Svelte 5 testing examples and patterns for Vitest Browser Mode, Playwright, and agentic workflows.',
		homepage: 'https://sveltest.dev',
		fallback_stars: 113,
		fallback_forks: 7,
		fallback_pushed_at: '2027-01-01T18:51:41Z',
	},
];

interface GitHubRepoPayload {
	name: string;
	fork?: boolean;
	stargazers_count?: number;
	forks_count?: number;
	language?: string | null;
	pushed_at?: string;
}

const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour
let cached: { expires_at: number; data: OssDashboardData } | null =
	null;

export function build_oss_dashboard(
	gh_repos: GitHubRepoPayload[],
	npm_downloads: Map<string, number>,
	source: 'live' | 'snapshot',
	fetched_at = new Date().toISOString(),
): OssDashboardData {
	const gh_by_name = new Map(
		gh_repos.map((repo) => [repo.name.toLowerCase(), repo]),
	);

	const repos: OssRepoStats[] = TRACKED_REPOS.map((cfg) => {
		const live_gh = gh_by_name.get(cfg.repo.toLowerCase());
		const live_dl = cfg.npm_package
			? npm_downloads.get(cfg.npm_package)
			: undefined;

		return {
			repo: cfg.repo,
			name: cfg.name,
			category: cfg.category,
			summary: cfg.summary,
			github_url: `https://github.com/spences10/${cfg.repo}`,
			homepage: cfg.homepage,
			npm_package: cfg.npm_package,
			npm_url: cfg.npm_package
				? `https://www.npmjs.com/package/${cfg.npm_package}`
				: undefined,
			install_cmd: cfg.install_cmd,
			stars: live_gh?.stargazers_count ?? cfg.fallback_stars,
			forks: live_gh?.forks_count ?? cfg.fallback_forks,
			monthly_downloads: cfg.npm_package
				? (live_dl ?? cfg.fallback_downloads ?? null)
				: null,
			language: live_gh?.language ?? 'TypeScript',
			pushed_at: live_gh?.pushed_at ?? cfg.fallback_pushed_at,
		};
	});

	const mcp_live = gh_repos.filter(
		(r) => !r.fork && r.name.toLowerCase().includes('mcp'),
	);

	const mcp_repos = mcp_live.length > 0 ? mcp_live.length : 15;
	const mcp_stars =
		mcp_live.length > 0
			? mcp_live.reduce(
					(sum, r) => sum + (r.stargazers_count ?? 0),
					0,
				)
			: 1472;

	const stars = repos.reduce((sum, r) => sum + r.stars, 0);
	const forks = repos.reduce((sum, r) => sum + r.forks, 0);
	const monthly_downloads = repos.reduce(
		(sum, r) => sum + (r.monthly_downloads ?? 0),
		0,
	);
	const latest_push =
		repos
			.map((r) => r.pushed_at)
			.sort()
			.at(-1) ?? fetched_at;

	return {
		source,
		fetched_at,
		totals: {
			stars,
			forks,
			monthly_downloads,
			mcp_repos,
			mcp_stars,
			latest_push,
		},
		repos,
	};
}

export async function get_oss_dashboard(
	fetch_fn: typeof fetch = fetch,
): Promise<OssDashboardData> {
	const now = Date.now();
	if (cached && cached.expires_at > now) {
		return cached.data;
	}

	const gh_headers: Record<string, string> = {
		Accept: 'application/vnd.github+json',
		'User-Agent': 'mecv-xyz',
	};
	if (process.env.GITHUB_TOKEN) {
		gh_headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
	}

	const gh_repos: GitHubRepoPayload[] = [];
	let got_live_gh = false;

	try {
		const res = await fetch_fn(
			'https://api.github.com/users/spences10/repos?per_page=100&type=owner&sort=updated',
			{
				headers: gh_headers,
				signal: AbortSignal.timeout(3000),
			},
		);
		if (res.ok) {
			const payload = (await res.json()) as GitHubRepoPayload[];
			if (Array.isArray(payload)) {
				gh_repos.push(...payload);
				got_live_gh = true;
			}
		}
	} catch {
		// Offline or rate-limited — fall back cleanly.
	}

	// Ensure svarness is present even if outside the top 100 recently updated repos.
	if (
		got_live_gh &&
		!gh_repos.some((r) => r.name.toLowerCase() === 'svarness')
	) {
		try {
			const res = await fetch_fn(
				'https://api.github.com/repos/spences10/svarness',
				{
					headers: gh_headers,
					signal: AbortSignal.timeout(2500),
				},
			);
			if (res.ok) {
				gh_repos.push((await res.json()) as GitHubRepoPayload);
			}
		} catch {
			// Ignore individual repo fetch error.
		}
	}

	const npm_downloads = new Map<string, number>();
	let got_live_npm = false;

	const npm_targets = TRACKED_REPOS.filter((r) => r.npm_package);
	const npm_results = await Promise.allSettled(
		npm_targets.map(async (target) => {
			const pkg = target.npm_package!;
			const res = await fetch_fn(
				`https://api.npmjs.org/downloads/point/last-month/${encodeURIComponent(pkg)}`,
				{ signal: AbortSignal.timeout(3000) },
			);
			if (!res.ok) return null;
			const body = (await res.json()) as { downloads?: number };
			if (typeof body.downloads === 'number') {
				return [pkg, body.downloads] as const;
			}
			return null;
		}),
	);

	for (const outcome of npm_results) {
		if (outcome.status === 'fulfilled' && outcome.value) {
			npm_downloads.set(outcome.value[0], outcome.value[1]);
			got_live_npm = true;
		}
	}

	const source = got_live_gh || got_live_npm ? 'live' : 'snapshot';
	const data = build_oss_dashboard(gh_repos, npm_downloads, source);

	// Cache live responses for 1 hour; cache snapshot briefly (5 min) so recovery is quick.
	cached = {
		expires_at:
			now + (source === 'live' ? CACHE_TTL_MS : 5 * 60 * 1000),
		data,
	};

	return data;
}

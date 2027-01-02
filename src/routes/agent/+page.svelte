<script lang="ts">
	import { onMount, tick } from 'svelte';
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';
	import Check from '@lucide/svelte/icons/check';
	import Copy from '@lucide/svelte/icons/copy';
	import Cpu from '@lucide/svelte/icons/cpu';
	import FileCode2 from '@lucide/svelte/icons/file-code-2';
	import FileJson from '@lucide/svelte/icons/file-json';
	import FileText from '@lucide/svelte/icons/file-text';
	import Play from '@lucide/svelte/icons/play';
	import Search from '@lucide/svelte/icons/search';
	import { Head, SchemaOrg } from 'svead';
	import CodeView from '#lib/components/code-view.svelte';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Card } from '#lib/components/ui/card/index.js';
	import { Input } from '#lib/components/ui/input/index.js';
	import { Separator } from '#lib/components/ui/separator/index.js';
	import * as Tabs from '#lib/components/ui/tabs/index.js';
	import { site_url } from '#lib/config.js';
	import { create_page_schema, create_seo_config } from '#lib/seo.js';
	import {
		detect_webmcp_surface,
		invoke_webmcp_tool,
		type WebMcpSurfaceStatus,
		webmcp_tools,
	} from '#lib/webmcp.js';

	const title = `Agent & WebMCP Interface | Scott Spence CV`;
	const description = `Progressive WebMCP client-side tools and machine-readable CV endpoints (/llms.txt, /cv.md, /cv.json) generated from one canonical source.`;
	const path = `/agent`;
	const seo_config = create_seo_config({ title, description, path });
	const schema = create_page_schema({
		title,
		description,
		path,
		page_type: 'WebPage',
	});

	let surface_status = $state<WebMcpSurfaceStatus>('unavailable');
	let selected_tool = $state(webmcp_tools[0].name);
	let query_input = $state('AWS ECS telemetry');
	let role_filter = $state('');
	let project_category = $state('');
	let study_slug = $state('');
	let output_json = $state('');
	let last_execution_via = $state<'browser-runtime' | 'local' | null>(
		null,
	);
	let copied_id = $state<string | null>(null);

	const active_tool = $derived(
		webmcp_tools.find((t) => t.name === selected_tool) ??
			webmcp_tools[0],
	);

	onMount(() => {
		surface_status = detect_webmcp_surface();
		void tick().then(() => run_tool());
	});

	async function run_tool() {
		let args: Record<string, unknown> = {};
		if (selected_tool === 'search_cv') {
			args = { query: query_input, limit: 5 };
		} else if (selected_tool === 'get_experience' && role_filter) {
			args = { role_id: role_filter };
		} else if (selected_tool === 'get_projects' && project_category) {
			args = { category: project_category };
		} else if (selected_tool === 'get_case_study' && study_slug) {
			args = { slug: study_slug };
		} else if (selected_tool === 'navigate_cv') {
			args = { target: '/#xtendops' };
		}
		const res = await invoke_webmcp_tool(selected_tool, args);
		output_json = res.text;
		last_execution_via = res.via;
	}

	async function copy_text(id: string, value: string) {
		try {
			await navigator.clipboard.writeText(value);
			copied_id = id;
			setTimeout(() => {
				if (copied_id === id) copied_id = null;
			}, 1800);
		} catch {
			// Clipboard unavailable
		}
	}

	const endpoints = [
		{
			id: 'llms',
			label: '/llms.txt',
			href: '/llms.txt',
			icon: FileText,
			summary:
				'Index of canonical CV formats, deep dives, and WebMCP tools.',
		},
		{
			id: 'md',
			label: '/cv.md',
			href: '/cv.md',
			icon: FileCode2,
			summary:
				'Complete CV rendered in clean Markdown with section links.',
		},
		{
			id: 'json',
			label: '/cv.json',
			href: '/cv.json',
			icon: FileJson,
			summary:
				'Structured JSON for roles, projects, skills, case studies, and references.',
		},
	];

	const registration_snippet = `// Registered progressively in +layout.svelte
const ctx = document.modelContext ?? navigator.modelContext;
const controller = new AbortController();

ctx?.registerTool(
	{
		name: 'search_cv',
		title: 'Search Scott Spence’s CV',
		description: 'BM25 search across Scott Spence’s CV with cited URLs.',
		inputSchema: {
			type: 'object',
			properties: { query: { type: 'string' } },
			required: ['query'],
		},
		execute: async ({ query }) => ({
			query,
			hits: search_cv(query),
		}),
	},
	{ signal: controller.signal },
);`;
</script>

<Head {seo_config} />
<SchemaOrg {schema} />

<div class="space-y-8 pb-12">
	<header class="space-y-3">
		<div class="flex flex-wrap items-center gap-2">
			<Badge variant="outline">
				<Cpu class="size-3 text-primary" />
				WebMCP + Agent-Native CV
			</Badge>
			{#if surface_status === 'unavailable'}
				<Badge variant="muted">
					Browser WebMCP API not detected (progressive enhancement)
				</Badge>
			{:else}
				<Badge variant="default">
					Registered via {surface_status}
				</Badge>
			{/if}
		</div>

		<h1 class="text-3xl font-bold tracking-tight text-foreground">
			Agent &amp; WebMCP Interface
		</h1>
		<p class="max-w-2xl text-base leading-7 text-muted-foreground">
			Rather than asking you to wire a remote MCP server into your
			client config just to read a CV, this site meets agents where
			they already operate: static canonical endpoints for CLI and
			headless agents, plus progressive
			<strong class="font-medium text-foreground">WebMCP</strong>
			client-side tools registered directly in the browser tab.
		</p>
	</header>

	<section aria-labelledby="endpoints-heading" class="space-y-3">
		<h2
			id="endpoints-heading"
			class="text-sm font-semibold tracking-wider text-muted-foreground uppercase"
		>
			Machine-Readable Endpoints
		</h2>
		<div class="grid gap-3 sm:grid-cols-3">
			{#each endpoints as ep (ep.id)}
				<Card class="justify-between gap-3 p-4">
					<div class="space-y-1.5">
						<div class="flex items-center justify-between gap-2">
							<a
								href={ep.href}
								class="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-primary hover:underline"
							>
								<ep.icon class="size-4" />
								{ep.label}
								<ArrowUpRight class="size-3.5" />
							</a>
							<Button
								variant="ghost"
								size="sm"
								class="h-7 px-2"
								aria-label={`Copy ${ep.label} curl command`}
								onclick={() =>
									copy_text(ep.id, `curl -s ${site_url}${ep.href}`)
								}
							>
								{#if copied_id === ep.id}
									<Check class="size-3.5 text-primary" />
								{:else}
									<Copy class="size-3.5" />
								{/if}
							</Button>
						</div>
						<p class="text-xs leading-5 text-muted-foreground">
							{ep.summary}
						</p>
					</div>
				</Card>
			{/each}
		</div>
	</section>

	<Separator />

	<section aria-labelledby="webmcp-heading" class="space-y-4">
		<div class="space-y-1">
			<h2
				id="webmcp-heading"
				class="text-xl font-semibold tracking-tight text-foreground"
			>
				Registered WebMCP Tools ({webmcp_tools.length})
			</h2>
			<p class="text-sm text-muted-foreground">
				Every tool executes against the same canonical TypeScript data
				that renders the CV. Inspect the schemas or invoke a tool
				directly below.
			</p>
		</div>

		<Tabs.Root value="playground">
			<Tabs.List>
				<Tabs.Trigger value="playground">
					<Play class="size-3.5" />
					Live Tool Inspector
				</Tabs.Trigger>
				<Tabs.Trigger value="contract">
					<FileCode2 class="size-3.5" />
					Registration Code
				</Tabs.Trigger>
			</Tabs.List>

			<Tabs.Content value="playground" class="space-y-4">
				<div class="flex flex-wrap gap-2">
					{#each webmcp_tools as tool (tool.name)}
						<Button
							variant={
								selected_tool === tool.name ? 'default' : 'outline'
							}
							size="sm"
							class="font-mono text-xs"
							onclick={() => {
								selected_tool = tool.name;
								if (tool.name !== 'navigate_cv') {
									void run_tool();
								} else {
									output_json = JSON.stringify(
										{
											note: 'Click "Run tool" to navigate this tab to /#xtendops via WebMCP.',
											example_input: { target: '/#xtendops' },
										},
										null,
										2,
									);
								}
							}}
						>
							{tool.name}
						</Button>
					{/each}
				</div>

				<Card class="space-y-4">
					<div class="space-y-1">
						<div class="flex flex-wrap items-center gap-2">
							<h3
								class="font-mono text-sm font-semibold text-foreground"
							>
								{active_tool.name}
							</h3>
							<Badge variant="muted">readOnly</Badge>
						</div>
						<p class="text-sm text-muted-foreground">
							{active_tool.description}
						</p>
					</div>

					<form
						class="flex flex-wrap items-center gap-2"
						onsubmit={(e) => {
							e.preventDefault();
							void run_tool();
						}}
					>
						{#if selected_tool === 'search_cv'}
							<div class="relative min-w-56 flex-1">
								<Search
									class="pointer-events-none absolute top-2.5 left-2.5 size-4 text-muted-foreground"
								/>
								<Input
									bind:value={query_input}
									aria-label="Search CV query"
									placeholder="e.g. SQLite FTS5, AWS ECS, Svelte 5"
									class="pl-8"
								/>
							</div>
						{:else if selected_tool === 'get_experience'}
							<Input
								bind:value={role_filter}
								aria-label="Optional role filter"
								placeholder="Optional role_id: consulting, cloud-lobsters, xtendops"
								class="min-w-56 flex-1"
							/>
						{:else if selected_tool === 'get_projects'}
							<Input
								bind:value={project_category}
								aria-label="Optional project category"
								placeholder="Optional category: agent-harness, knowledge-mcp, svelte-oss"
								class="min-w-56 flex-1"
							/>
						{:else if selected_tool === 'get_case_study'}
							<Input
								bind:value={study_slug}
								aria-label="Optional case study slug"
								placeholder="Leave blank to list all, or enter a slug"
								class="min-w-56 flex-1"
							/>
						{/if}
						<Button type="submit" size="sm">
							<Play class="size-3.5" />
							Run tool
						</Button>
					</form>

					<div class="space-y-2">
						<div class="flex items-center justify-between gap-2">
							<p
								class="font-mono text-xs font-medium text-muted-foreground uppercase"
							>
								Tool Response
							</p>
							{#if last_execution_via === 'browser-runtime'}
								<Badge
									variant="default"
									class="font-mono text-[10px]"
								>
									via browser executeTool()
								</Badge>
							{/if}
						</div>
						<CodeView code={output_json || '{}'} language="json" />
					</div>
				</Card>
			</Tabs.Content>

			<Tabs.Content value="contract" class="space-y-3">
				<p class="text-sm text-muted-foreground">
					WebMCP is a W3C Web Machine Learning Community Group draft
					(origin trial in Chrome 149+). This site checks
					<code class="font-mono text-xs">document.modelContext</code>
					first and falls back to
					<code class="font-mono text-xs">
						navigator.modelContext
					</code>, so unsupported browsers pay zero cost and never
					break.
				</p>
				<CodeView code={registration_snippet} language="typescript" />
			</Tabs.Content>
		</Tabs.Root>
	</section>
</div>

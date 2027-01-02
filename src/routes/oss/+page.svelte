<script lang="ts">
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';
	import Check from '@lucide/svelte/icons/check';
	import Copy from '@lucide/svelte/icons/copy';
	import Download from '@lucide/svelte/icons/download';
	import GitFork from '@lucide/svelte/icons/git-fork';
	import Globe from '@lucide/svelte/icons/globe';
	import Package from '@lucide/svelte/icons/package';
	import Radio from '@lucide/svelte/icons/radio';
	import Star from '@lucide/svelte/icons/star';
	import { formatDistanceToNowStrict } from 'date-fns';
	import { Head, SchemaOrg } from 'svead';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Card } from '#lib/components/ui/card/index.js';
	import * as Tabs from '#lib/components/ui/tabs/index.js';
	import type { OssCategory } from '#lib/server/oss.js';
	import { create_page_schema, create_seo_config } from '#lib/seo.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const dashboard = $derived(data.dashboard);

	const title = `Open Source & AI Tooling | Scott Spence CV`;
	const description = `Live GitHub stars, forks, recent activity, and monthly npm downloads across Scott Spence’s open-source coding-agent harnesses, MCP servers, and Svelte libraries.`;
	const path = `/oss`;
	const seo_config = create_seo_config({ title, description, path });
	const schema = create_page_schema({
		title,
		description,
		path,
		page_type: 'WebPage',
	});

	let active_tab = $state<'all' | OssCategory>('all');
	let copied_repo = $state<string | null>(null);

	const number_fmt = new Intl.NumberFormat('en-GB');

	const category_labels: Record<OssCategory, string> = {
		'agent-harness': 'Agent Harness',
		'knowledge-mcp': 'Knowledge & MCP',
		'svelte-oss': 'Svelte OSS',
	};

	const visible_repos = $derived(
		(active_tab === 'all'
			? dashboard.repos
			: dashboard.repos.filter((r) => r.category === active_tab)
		)
			.slice()
			.sort(
				(a, b) =>
					b.stars +
					Math.round((b.monthly_downloads ?? 0) / 40) -
					(a.stars + Math.round((a.monthly_downloads ?? 0) / 40)),
			),
	);

	function relative_time(iso: string) {
		try {
			return `${formatDistanceToNowStrict(new Date(iso))} ago`;
		} catch {
			return '';
		}
	}

	async function copy_install(repo: string, cmd: string) {
		try {
			await navigator.clipboard.writeText(cmd);
			copied_repo = repo;
			setTimeout(() => {
				if (copied_repo === repo) copied_repo = null;
			}, 1800);
		} catch {
			// Clipboard unavailable
		}
	}
</script>

<Head {seo_config} />
<SchemaOrg {schema} />

<div class="space-y-8 pb-12">
	<header class="space-y-3">
		<div class="flex flex-wrap items-center gap-2">
			<Badge variant="outline">
				<Radio class="size-3 text-primary" />
				{dashboard.source === 'live'
					? 'Live GitHub + npm telemetry'
					: 'Cached snapshot'}
			</Badge>
			<Badge variant="muted" class="font-mono">
				Latest push {relative_time(dashboard.totals.latest_push)}
			</Badge>
		</div>

		<div class="flex flex-wrap items-end justify-between gap-3">
			<h1 class="text-3xl font-bold tracking-tight text-foreground">
				Open Source &amp; AI Tooling
			</h1>
			<a
				href="https://github.com/spences10"
				target="_blank"
				rel="noopener noreferrer"
				class="inline-flex items-center gap-1 font-mono text-xs font-medium text-primary hover:underline"
			>
				github.com/spences10
				<ArrowUpRight class="size-3.5" />
			</a>
		</div>

		<p class="max-w-2xl text-base leading-7 text-muted-foreground">
			Adoption, downloads, and recent activity across my coding-agent
			harnesses, SQLite retrieval tools, MCP servers, and SvelteKit
			packages — fetched server-side from GitHub and npm with an
			hourly cache.
		</p>
	</header>

	<section
		aria-label="Open source summary metrics"
		class="grid grid-cols-2 gap-3 sm:grid-cols-4"
	>
		<Card class="gap-1 p-4">
			<span
				class="font-mono text-2xl font-bold text-foreground tabular-nums"
			>
				{number_fmt.format(dashboard.totals.stars)}
			</span>
			<span
				class="inline-flex items-center gap-1.5 text-xs text-muted-foreground"
			>
				<Star class="size-3.5 text-primary" />
				Tracked stars
			</span>
		</Card>

		<Card class="gap-1 p-4">
			<span
				class="font-mono text-2xl font-bold text-foreground tabular-nums"
			>
				{number_fmt.format(dashboard.totals.monthly_downloads)}
			</span>
			<span
				class="inline-flex items-center gap-1.5 text-xs text-muted-foreground"
			>
				<Download class="size-3.5 text-primary" />
				npm / 30 days
			</span>
		</Card>

		<Card class="gap-1 p-4">
			<span
				class="font-mono text-2xl font-bold text-foreground tabular-nums"
			>
				{number_fmt.format(dashboard.totals.mcp_stars)}
			</span>
			<span
				class="inline-flex items-center gap-1.5 text-xs text-muted-foreground"
			>
				<Package class="size-3.5 text-primary" />
				MCP repo stars
			</span>
		</Card>

		<Card class="gap-1 p-4">
			<span
				class="font-mono text-2xl font-bold text-foreground tabular-nums"
			>
				{number_fmt.format(dashboard.totals.forks)}
			</span>
			<span
				class="inline-flex items-center gap-1.5 text-xs text-muted-foreground"
			>
				<GitFork class="size-3.5 text-primary" />
				Tracked forks
			</span>
		</Card>
	</section>

	<Tabs.Root
		value={active_tab}
		onValueChange={(v) => {
			if (
				v === 'all' ||
				v === 'agent-harness' ||
				v === 'knowledge-mcp' ||
				v === 'svelte-oss'
			) {
				active_tab = v;
			}
		}}
	>
		<Tabs.List class="flex-wrap">
			<Tabs.Trigger value="all">
				All ({dashboard.repos.length})
			</Tabs.Trigger>
			<Tabs.Trigger value="agent-harness">
				Agent Harnesses
			</Tabs.Trigger>
			<Tabs.Trigger value="knowledge-mcp">
				Knowledge &amp; MCP
			</Tabs.Trigger>
			<Tabs.Trigger value="svelte-oss">Svelte OSS</Tabs.Trigger>
		</Tabs.List>

		<div class="grid gap-4 pt-2 sm:grid-cols-2">
			{#each visible_repos as item (item.repo)}
				<Card class="justify-between gap-4 p-4">
					<div class="space-y-2">
						<div class="flex items-start justify-between gap-2">
							<div class="min-w-0 flex-1">
								<a
									href={item.github_url}
									target="_blank"
									rel="noopener noreferrer"
									class="inline-flex max-w-full items-center gap-1 text-base font-semibold text-foreground transition-colors hover:text-primary"
								>
									<span class="truncate">{item.name}</span>
									<ArrowUpRight
										class="size-3.5 shrink-0 opacity-70"
									/>
								</a>
							</div>
							<Badge variant="muted" class="shrink-0 text-[10px]">
								{category_labels[item.category]}
							</Badge>
						</div>

						<p class="text-xs leading-5 text-muted-foreground">
							{item.summary}
						</p>
					</div>

					<div class="space-y-2.5">
						<div
							class="flex flex-wrap items-center gap-x-3.5 gap-y-1 font-mono text-xs text-muted-foreground tabular-nums"
						>
							<span
								class="inline-flex items-center gap-1 text-foreground"
							>
								<Star class="size-3.5 text-primary" />
								{number_fmt.format(item.stars)}
							</span>
							{#if item.forks > 0}
								<span class="inline-flex items-center gap-1">
									<GitFork class="size-3" />
									{number_fmt.format(item.forks)}
								</span>
							{/if}
							{#if item.monthly_downloads !== null}
								<a
									href={item.npm_url}
									target="_blank"
									rel="noopener noreferrer"
									class="inline-flex items-center gap-1 text-foreground hover:text-primary"
								>
									<Download class="size-3 text-primary" />
									{number_fmt.format(item.monthly_downloads)}/mo
								</a>
							{/if}
							{#if item.homepage}
								<a
									href={item.homepage}
									target="_blank"
									rel="noopener noreferrer"
									class="inline-flex items-center gap-1 hover:text-primary"
								>
									<Globe class="size-3" />
									site
								</a>
							{/if}
						</div>

						{#if item.install_cmd}
							<div
								class="flex items-center justify-between gap-2 rounded-md border border-border/80 bg-muted/50 px-2.5 py-1.5"
							>
								<code
									class="truncate font-mono text-[11px] text-foreground"
								>
									{item.install_cmd}
								</code>
								<Button
									variant="ghost"
									size="sm"
									class="h-6 px-1.5"
									aria-label={`Copy ${item.install_cmd}`}
									onclick={() =>
										copy_install(item.repo, item.install_cmd ?? '')
									}
								>
									{#if copied_repo === item.repo}
										<Check class="size-3 text-primary" />
									{:else}
										<Copy class="size-3" />
									{/if}
								</Button>
							</div>
						{/if}

						<p class="font-mono text-[10px] text-muted-foreground">
							{item.language} · pushed {relative_time(item.pushed_at)}
						</p>
					</div>
				</Card>
			{/each}
		</div>
	</Tabs.Root>
</div>

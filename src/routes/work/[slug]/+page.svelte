<script lang="ts">
	import ArrowLeft from '@lucide/svelte/icons/arrow-left';
	import Markdown from 'mdsvex/Markdown.svelte';
	import { Head, SchemaOrg } from 'svead';
	import ArchitectureDiagram from '#lib/components/architecture-diagram.svelte';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import { Separator } from '#lib/components/ui/separator/index.js';
	import { runtime_highlight } from '#lib/markdown/highlighter.js';
	import { create_page_schema, create_seo_config } from '#lib/seo.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const study = $derived(data.study);

	const seo_config = $derived(
		create_seo_config({
			title: `${study.title} | Scott Spence CV`,
			description: study.subtitle,
			path: `/work/${study.slug}`,
		}),
	);
	const schema = $derived(
		create_page_schema({
			title: `${study.title} | Scott Spence CV`,
			description: study.subtitle,
			path: `/work/${study.slug}`,
			page_type: 'WebPage',
		}),
	);
</script>

<Head {seo_config} />
<SchemaOrg {schema} />

<article class="space-y-6 pb-12">
	<a
		href="/work"
		class="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
	>
		<ArrowLeft class="size-3.5" />
		All deep dives
	</a>

	<header class="space-y-3">
		<p class="font-mono text-xs text-muted-foreground">
			{study.context} · {study.period}
		</p>
		<h1
			class="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
		>
			{study.title}
		</h1>
		<p class="text-base leading-7 text-muted-foreground">
			{study.subtitle}
		</p>
		<div class="flex flex-wrap gap-1.5 pt-1">
			{#each study.tags as tag (tag)}
				<Badge variant="secondary" class="text-[11px]">{tag}</Badge>
			{/each}
		</div>
	</header>

	<div class="grid gap-3 sm:grid-cols-3">
		{#each study.outcomes as outcome (outcome.label)}
			<div
				class="rounded-xl border border-border bg-card px-4 py-3 shadow-xs"
			>
				<div class="font-mono text-lg font-bold text-primary">
					{outcome.value}
				</div>
				<div class="text-xs text-muted-foreground">
					{outcome.label}
				</div>
			</div>
		{/each}
	</div>

	<ArchitectureDiagram {...study.diagram} />

	<Separator />

	<div class="all-prose">
		<Markdown source={study.markdown} highlight={runtime_highlight} />
	</div>

	<Separator />

	<div class="flex items-center justify-between text-xs">
		<a
			href={`/#${study.role_id}`}
			class="font-medium text-primary hover:underline"
		>
			View corresponding role on CV
		</a>
		<a
			href="/work"
			class="text-muted-foreground hover:text-foreground"
		>
			Back to all deep dives
		</a>
	</div>
</article>

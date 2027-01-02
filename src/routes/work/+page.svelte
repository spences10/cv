<script lang="ts">
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import Layers from '@lucide/svelte/icons/layers';
	import { Head, SchemaOrg } from 'svead';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import { Card } from '#lib/components/ui/card/index.js';
	import { case_studies } from '#lib/data/case-studies.js';
	import { create_page_schema, create_seo_config } from '#lib/seo.js';

	const title = `Engineering Deep Dives | Scott Spence CV`;
	const description = `Architectural case studies on production AI agent runtimes, deterministic coding-agent guardrails, SQLite FTS5 retrieval, and composable agent tooling.`;
	const path = `/work`;
	const seo_config = create_seo_config({ title, description, path });
	const schema = create_page_schema({
		title,
		description,
		path,
		page_type: 'WebPage',
	});
</script>

<Head {seo_config} />
<SchemaOrg {schema} />

<div class="space-y-8 pb-12">
	<header class="space-y-3">
		<Badge variant="outline">
			<Layers class="size-3 text-primary" />
			Architecture &amp; Outcomes
		</Badge>
		<h1 class="text-3xl font-bold tracking-tight text-foreground">
			Engineering Deep Dives
		</h1>
		<p class="max-w-2xl text-base leading-7 text-muted-foreground">
			Architectural decisions, rejected alternatives, and measurable
			outcomes from production AI systems and open-source coding-agent
			infrastructure.
		</p>
	</header>

	<div class="space-y-5">
		{#each case_studies as study (study.slug)}
			<a href={`/work/${study.slug}`} class="group block">
				<Card
					class="gap-4 transition-colors group-hover:border-primary/60"
				>
					<div class="space-y-1.5">
						<p class="font-mono text-xs text-muted-foreground">
							{study.context} · {study.period}
						</p>
						<h2
							class="text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-primary"
						>
							{study.title}
						</h2>
						<p class="text-sm leading-6 text-muted-foreground">
							{study.subtitle}
						</p>
					</div>

					<div class="grid gap-2 sm:grid-cols-3">
						{#each study.outcomes as outcome (outcome.label)}
							<div
								class="rounded-lg border border-border/80 bg-muted/40 px-3 py-2"
							>
								<div
									class="font-mono text-sm font-semibold text-foreground"
								>
									{outcome.value}
								</div>
								<div class="text-xs text-muted-foreground">
									{outcome.label}
								</div>
							</div>
						{/each}
					</div>

					<div
						class="flex flex-wrap items-center justify-between gap-3"
					>
						<div class="flex flex-wrap gap-1.5">
							{#each study.tags as tag (tag)}
								<Badge variant="secondary" class="text-[11px]">
									{tag}
								</Badge>
							{/each}
						</div>
						<span
							class="inline-flex items-center gap-1 text-xs font-medium text-primary"
						>
							Read case study
							<ArrowRight
								class="size-3.5 transition-transform group-hover:translate-x-0.5"
							/>
						</span>
					</div>
				</Card>
			</a>
		{/each}
	</div>
</div>

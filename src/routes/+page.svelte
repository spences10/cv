<script lang="ts">
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';
	import { Head, SchemaOrg } from 'svead';
	import {
		DD,
		RoleDetails,
		Testimonial,
	} from '#lib/components/index.js';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import { Separator } from '#lib/components/ui/separator/index.js';
	import { site_description } from '#lib/config.js';
	import {
		interests,
		profile,
		projects,
		roles,
		skill_groups,
		testimonials,
	} from '#lib/data/cv.js';
	import { create_page_schema, create_seo_config } from '#lib/seo.js';

	const title = `Scott Spence CV — Product Engineer & AI Engineering Lead`;
	const seo_config = create_seo_config({
		title,
		description: site_description,
	});
	const schema = create_page_schema({
		title,
		description: site_description,
		page_type: 'ProfilePage',
	});

	const project_groups = [
		{
			key: 'agent-harness',
			label: 'Coding-Agent Harnesses & Orchestration',
			items: projects.filter((p) => p.category === 'agent-harness'),
		},
		{
			key: 'knowledge-mcp',
			label: 'Knowledge Retrieval, Recall & MCP Tooling',
			items: projects.filter((p) => p.category === 'knowledge-mcp'),
		},
		{
			key: 'svelte-oss',
			label: 'Svelte Ecosystem',
			items: projects.filter((p) => p.category === 'svelte-oss'),
		},
	] as const;
</script>

<Head {seo_config} />
<SchemaOrg {schema} />

<article class="all-prose mb-10 print:mb-4">
	<p class="text-lg font-medium text-foreground">
		{profile.headline}
	</p>

	<p>
		I bring
		<strong>
			<DD from={profile.milestones.typescript_since} /> of TypeScript
			experience
		</strong>
		and
		<strong>
			<DD from={profile.milestones.commercial_dev_since} /> in
			commercial development teams
		</strong>. My work spans production customer-service agent
		runtimes that <strong>reduced average handle time by 40%</strong>,
		multi-agent orchestration harnesses, deterministic coding-agent
		guardrails, and MCP/WebMCP developer tooling.
	</p>

	<p>
		Most recently product engineer at Cloud Lobsters, shipping
		production insurance platforms and deterministic agent workflows
		across SvelteKit, TypeScript, Azure/AWS, and SQLite retrieval.
		Before that, engineering team lead at XtendOps,
		<strong>leading 12 developers across two product teams</strong>
		in a SvelteKit monorepo powering AI customer service agents.
	</p>

	<p>
		<strong>Co-founder of Svelte Society London</strong> (monthly
		events for <DD from={profile.milestones.svelte_london_since} />),
		Svelte Ambassador, international conference speaker, and technical
		author at
		<a
			href="https://scottspence.com"
			target="_blank"
			rel="noopener noreferrer"
		>
			scottspence.com
		</a>
		with <strong>2.1M+ page views</strong> across 240+ practical
		articles.
	</p>

	<p>
		Earlier roles include Developer Relations at Storyblok, Developer
		Advocate at GraphCMS (now Hygraph), and Web Developer at Karmarama
		and Zaizi (<a href="/early-webdev-exp">
			early web development roles
		</a>), following
		<DD
			from={profile.milestones.analyst_start}
			to={profile.milestones.analyst_end}
		/>
		as a
		<a href="/non-webdev-exp">senior Analyst Developer</a>
		building automation for major financial organisations.
	</p>

	<p class="text-sm text-muted-foreground">
		<strong class="text-foreground">Location:</strong>
		{profile.location}
	</p>
</article>

<Separator class="my-10 print:my-4" />

<section
	aria-labelledby="experience-heading"
	class="space-y-10 print:space-y-5"
>
	<h2 id="experience-heading" class="sr-only">Experience</h2>

	{#each roles as role, index (role.id)}
		<article id={role.id} class="scroll-mt-20">
			<RoleDetails
				position={role.position}
				company={role.company}
				startDate={role.start_date}
				endDate={role.end_date ?? ''}
			/>

			{#if role.metrics.length}
				<div class="mb-5 flex flex-wrap gap-1.5 print:mb-2">
					{#each role.metrics as metric (metric)}
						<Badge variant="muted" class="font-mono text-[11px]">
							{metric}
						</Badge>
					{/each}
				</div>
			{/if}

			<div class="all-prose">
				{#each role.summary as paragraph}
					<p>{paragraph}</p>
				{/each}

				{#if role.highlights.length}
					<h3>Highlights</h3>
					<ul>
						{#each role.highlights as highlight}
							<li>{highlight}</li>
						{/each}
					</ul>
				{/if}
			</div>

			{#if role.case_study_slug}
				<div class="mt-4 print:hidden">
					<a
						href={`/work/${role.case_study_slug}`}
						class="inline-flex items-center gap-1.5 text-sm font-medium text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary"
					>
						Read architecture deep dive
						<ArrowRight class="size-3.5" />
					</a>
				</div>
			{/if}
		</article>

		{#if index < roles.length - 1}
			<Separator class="print:my-4" />
		{/if}
	{/each}
</section>

<Separator class="my-10 print:my-4" />

<section
	id="skills"
	aria-labelledby="skills-heading"
	class="scroll-mt-20 print:break-inside-avoid"
>
	<h2
		id="skills-heading"
		class="mb-5 text-2xl font-bold tracking-tight text-foreground print:mb-2 print:text-lg print:text-black"
	>
		Core Skills
	</h2>
	<div
		class="grid gap-6 sm:grid-cols-3 print:grid-cols-3 print:gap-4"
	>
		{#each skill_groups as group (group.category)}
			<div>
				<h3
					class="mb-2.5 text-xs font-semibold tracking-wider text-primary uppercase print:text-black"
				>
					{group.category}
				</h3>
				<ul
					class="space-y-1.5 text-sm text-foreground/90 print:text-xs"
				>
					{#each group.skills as skill (skill)}
						<li>{skill}</li>
					{/each}
				</ul>
			</div>
		{/each}
	</div>
</section>

<Separator class="my-10 print:my-4" />

<section
	id="testimonials"
	aria-labelledby="testimonials-heading"
	class="scroll-mt-20"
>
	<h2
		id="testimonials-heading"
		class="mb-6 text-2xl font-bold tracking-tight text-foreground print:mb-3 print:text-lg print:text-black"
	>
		Testimonials
	</h2>
	{#each testimonials as item (item.id)}
		<Testimonial
			name={item.name}
			title={item.title}
			date={item.date}
			relationship={item.relationship}
			paragraphs={item.paragraphs}
		/>
	{/each}
</section>

<Separator class="my-10 print:my-4" />

<section
	id="projects"
	aria-labelledby="projects-heading"
	class="scroll-mt-20 space-y-6"
>
	<div class="flex flex-wrap items-baseline justify-between gap-2">
		<h2
			id="projects-heading"
			class="text-2xl font-bold tracking-tight text-foreground print:text-lg print:text-black"
		>
			Projects &amp; Open Source
		</h2>
		<a
			href="/work/composable-coding-agent-ecosystem"
			class="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline print:hidden"
		>
			How the ecosystem fits together
			<ArrowRight class="size-3" />
		</a>
	</div>

	<div class="space-y-6 print:space-y-3">
		{#each project_groups as group (group.key)}
			<div>
				<h3
					class="mb-3 text-xs font-semibold tracking-wider text-muted-foreground uppercase print:mb-1 print:text-black"
				>
					{group.label}
				</h3>
				<ul class="space-y-3 print:space-y-1.5">
					{#each group.items as project (project.id)}
						<li
							class="text-[0.95rem] leading-7 print:text-xs print:leading-5"
						>
							<a
								href={project.url}
								target="_blank"
								rel="noopener noreferrer"
								class="inline-flex items-center gap-1 font-semibold text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary print:text-black"
							>
								{project.name}
								<ArrowUpRight
									class="size-3.5 opacity-70 print:hidden"
								/>
							</a>
							<span class="text-foreground/90">
								— {project.summary}
							</span>
						</li>
					{/each}
				</ul>
			</div>
		{/each}
	</div>
</section>

<Separator class="my-10 print:my-4" />

<section
	id="interests"
	aria-labelledby="interests-heading"
	class="scroll-mt-20 print:hidden"
>
	<h2
		id="interests-heading"
		class="mb-4 text-2xl font-bold tracking-tight text-foreground"
	>
		Interests
	</h2>
	<ul
		class="list-disc space-y-1.5 pl-5 text-[0.95rem] leading-7 text-foreground/90"
	>
		{#each interests as item (item)}
			<li>{item}</li>
		{/each}
	</ul>
</section>

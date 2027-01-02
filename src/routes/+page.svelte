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
	import { site_description, site_url } from '#lib/config.js';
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

	const featured_projects = projects.filter((p) => p.featured);
</script>

<Head {seo_config} />
<SchemaOrg {schema} />

<article class="all-prose mb-8 print:mb-3">
	<p class="text-lg font-medium text-foreground print:text-[10pt]">
		{profile.headline}
	</p>

	<p>
		<strong>
			<DD from={profile.milestones.typescript_since} /> of TypeScript
		</strong>
		and
		<strong>
			<DD from={profile.milestones.commercial_dev_since} /> in
			commercial software teams
		</strong>
		(following
		<DD
			from={profile.milestones.analyst_start}
			to={profile.milestones.analyst_end}
		/>
		as a senior financial-services analyst developer). Proven record
		taking production AI platforms from prototype to enterprise scale
		—
		<strong>reducing customer-service handle time by 40%</strong>,
		leading <strong>12 developers across two teams</strong>, and
		shipping a
		<strong>~$20m underwriting platform in six weeks</strong>
		with deterministic coding-agent guardrails.
	</p>
</article>

<section
	id="skills"
	aria-labelledby="skills-heading"
	class="mb-8 scroll-mt-20 rounded-xl border border-border bg-card/60 p-4 print:mb-3 print:break-inside-avoid print:rounded-none print:border-x-0 print:border-y print:bg-transparent print:px-0 print:py-2"
>
	<h2
		id="skills-heading"
		class="mb-3 text-xs font-semibold tracking-wider text-muted-foreground uppercase print:mb-1.5 print:text-[8.5pt] print:text-black"
	>
		Core Skills
	</h2>
	<div
		class="grid gap-4 sm:grid-cols-3 print:grid-cols-3 print:gap-3"
	>
		{#each skill_groups as group (group.category)}
			<div>
				<h3
					class="mb-1.5 text-xs font-semibold text-primary print:mb-0.5 print:text-[8.5pt] print:text-black"
				>
					{group.category}
				</h3>
				<ul
					class="space-y-1 text-xs leading-5 text-foreground/90 print:space-y-0 print:text-[8.25pt] print:leading-[1.35] print:text-black"
				>
					{#each group.skills as skill (skill)}
						<li>{skill}</li>
					{/each}
				</ul>
			</div>
		{/each}
	</div>
</section>

<section
	aria-labelledby="experience-heading"
	class="space-y-8 print:space-y-2.5"
>
	<h2
		id="experience-heading"
		class="text-2xl font-bold tracking-tight text-foreground print:mb-1 print:text-[10pt] print:tracking-wider print:text-black print:uppercase"
	>
		Experience
	</h2>

	{#each roles as role, index (role.id)}
		<article
			id={role.id}
			class="scroll-mt-20 print:break-inside-avoid"
		>
			<RoleDetails
				position={role.position}
				company={role.company}
				startDate={role.start_date}
				endDate={role.end_date ?? ''}
			/>

			{#if role.metrics.length}
				<div
					class="mb-3.5 flex flex-wrap gap-1.5 print:mb-1.5 print:gap-1"
				>
					{#each role.metrics as metric (metric)}
						<Badge
							variant="muted"
							class="font-mono text-[11px] print:rounded print:border-black/25 print:bg-transparent print:px-1.5 print:py-0 print:text-[7.5pt] print:text-black"
						>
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
					<ul>
						{#each role.highlights as highlight}
							<li>{highlight}</li>
						{/each}
					</ul>
				{/if}
			</div>

			{#if role.case_study_slug}
				<div class="mt-3 print:hidden">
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
			<Separator class="print:my-2" />
		{/if}
	{/each}

	<p
		class="pt-1 text-sm text-muted-foreground print:pt-0 print:text-[8.5pt] print:text-[#374151]"
	>
		<strong class="font-semibold text-foreground print:text-black">
			Earlier roles (2005–2023):
		</strong>
		Developer Relations at Storyblok, Developer Advocate at GraphCMS
		(Hygraph), Web Developer at Karmarama &amp; Zaizi (<a
			href="/early-webdev-exp"
			class="text-primary underline underline-offset-4 print:text-black"
		>
			early web roles
		</a>), and 12 years as a
		<a
			href="/non-webdev-exp"
			class="text-primary underline underline-offset-4 print:text-black"
		>
			senior Analyst Developer
		</a>
		building automation in financial services.
	</p>
</section>

<Separator class="my-9 print:my-2.5" />

<section
	id="projects"
	aria-labelledby="projects-heading"
	class="scroll-mt-20 space-y-5 print:break-inside-avoid print:space-y-1.5"
>
	<div class="flex flex-wrap items-baseline justify-between gap-2">
		<h2
			id="projects-heading"
			class="text-2xl font-bold tracking-tight text-foreground print:text-[10pt] print:tracking-wider print:text-black print:uppercase"
		>
			Selected Open Source &amp; AI Tooling
		</h2>
		<a
			href="/work/composable-coding-agent-ecosystem"
			class="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline print:hidden"
		>
			How the ecosystem fits together
			<ArrowRight class="size-3" />
		</a>
	</div>

	<!-- Compact 2-column grid for crisp 2-page print layout -->
	<div class="hidden grid-cols-2 gap-x-5 gap-y-1.5 print:grid">
		{#each featured_projects as project (project.id)}
			<div class="text-[8.5pt] leading-[1.35] text-black">
				<strong class="font-semibold">{project.name}:</strong>
				{project.print_summary ?? project.summary}
			</div>
		{/each}
	</div>

	<!-- Full grouped ecosystem on screen -->
	<div class="space-y-6 print:hidden">
		{#each project_groups as group (group.key)}
			<div>
				<h3
					class="mb-2.5 text-xs font-semibold tracking-wider text-muted-foreground uppercase"
				>
					{group.label}
				</h3>
				<ul class="space-y-2.5">
					{#each group.items as project (project.id)}
						<li class="text-[0.95rem] leading-7">
							<a
								href={project.url}
								target="_blank"
								rel="noopener noreferrer"
								class="inline-flex items-center gap-1 font-semibold text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
							>
								{project.name}
								<ArrowUpRight class="size-3.5 opacity-70" />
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

<Separator class="my-9 print:my-2.5" />

<section
	id="testimonials"
	aria-labelledby="testimonials-heading"
	class="scroll-mt-20 print:break-inside-avoid"
>
	<h2
		id="testimonials-heading"
		class="mb-5 text-2xl font-bold tracking-tight text-foreground print:mb-1.5 print:text-[10pt] print:tracking-wider print:text-black print:uppercase"
	>
		References
	</h2>
	{#each testimonials as item (item.id)}
		<Testimonial
			name={item.name}
			title={item.title}
			date={item.date}
			relationship={item.relationship}
			print_quote={item.print_quote}
			paragraphs={item.paragraphs}
		/>
	{/each}
</section>

<Separator class="my-9 print:hidden" />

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

<div
	class="mt-3 hidden border-t border-black/20 pt-2 text-center font-mono text-[7.5pt] text-[#374151] print:block"
>
	Interactive CV, architecture deep dives, session replay &amp; WebMCP
	tools: {site_url}
</div>

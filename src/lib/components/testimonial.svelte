<script lang="ts">
	import { format } from 'date-fns';

	const {
		name,
		title,
		date,
		relationship,
		paragraphs,
		preview = 1,
	}: {
		name: string;
		title: string;
		date: string | number | Date;
		relationship: string;
		paragraphs: string[];
		preview?: number;
	} = $props();

	let expanded = $state(false);

	const visible = $derived(paragraphs.slice(0, preview));
	const rest = $derived(paragraphs.slice(preview));
</script>

<figure
	class="mb-8 border-l-2 border-primary/35 pl-5 print:mb-4 print:break-inside-avoid print:border-black/40"
>
	<figcaption class="not-prose mb-2.5">
		<span
			class="block text-base font-semibold text-foreground print:text-sm print:text-black"
		>
			{name}
		</span>
		<span
			class="block text-sm text-muted-foreground print:text-xs print:text-black"
		>
			{title}
		</span>
		<span
			class="block font-mono text-xs text-muted-foreground print:text-black"
		>
			{format(new Date(date), 'd MMMM yyyy')}, {relationship}
		</span>
	</figcaption>
	<blockquote class="my-0 border-none pl-0 not-italic">
		{#each visible as paragraph}
			<p class="mt-0 mb-3 text-[0.95rem] leading-7 last:mb-0">
				{paragraph}
			</p>
		{/each}
		<!-- animate grid rows rather than {#if} + slide so the full text
		     stays in the HTML for search engines and print -->
		<div
			class="grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none print:grid-rows-[1fr] {expanded
				? 'grid-rows-[1fr]'
				: 'grid-rows-[0fr]'}"
			inert={!expanded}
			data-testid="testimonial-rest"
		>
			<div
				class="min-h-0 overflow-hidden transition-opacity duration-300 motion-reduce:transition-none print:opacity-100 {expanded
					? 'opacity-100'
					: 'opacity-0'}"
			>
				{#each rest as paragraph}
					<p class="mt-0 mb-3 text-[0.95rem] leading-7 last:mb-0">
						{paragraph}
					</p>
				{/each}
			</div>
		</div>
		{#if rest.length > 0}
			<button
				type="button"
				class="mt-1 text-xs font-medium text-primary underline underline-offset-4 transition-colors hover:text-primary/80 print:hidden"
				aria-expanded={expanded}
				onclick={() => (expanded = !expanded)}
			>
				{expanded ? 'less' : '…more'}
			</button>
		{/if}
	</blockquote>
</figure>

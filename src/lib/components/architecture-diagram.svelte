<script lang="ts">
	import type {
		CaseStudyDiagramEdge,
		CaseStudyDiagramNode,
	} from '#lib/data/case-studies.js';

	const {
		title,
		caption,
		width,
		height,
		nodes,
		edges,
	}: {
		title: string;
		caption: string;
		width: number;
		height: number;
		nodes: CaseStudyDiagramNode[];
		edges: CaseStudyDiagramEdge[];
	} = $props();

	const node_map = $derived(
		new Map(nodes.map((node) => [node.id, node])),
	);

	function edge_path(edge: CaseStudyDiagramEdge) {
		const from = node_map.get(edge.from);
		const to = node_map.get(edge.to);
		if (!from || !to) return '';

		const from_cx = from.x + from.w / 2;
		const from_cy = from.y + from.h / 2;
		const to_cx = to.x + to.w / 2;
		const to_cy = to.y + to.h / 2;

		// Vertical flow when target is clearly below source
		if (to.y > from.y + from.h + 8) {
			const x1 = from_cx;
			const y1 = from.y + from.h;
			const x2 = to_cx;
			const y2 = to.y;
			const mid_y = (y1 + y2) / 2;
			return `M ${x1} ${y1} C ${x1} ${mid_y}, ${x2} ${mid_y}, ${x2} ${y2}`;
		}

		// Horizontal left-to-right flow
		const x1 = from.x + from.w;
		const y1 = from_cy;
		const x2 = to.x;
		const y2 = to_cy;
		const mid_x = (x1 + x2) / 2;
		return `M ${x1} ${y1} C ${mid_x} ${y1}, ${mid_x} ${y2}, ${x2} ${y2}`;
	}

	function fill_for(tone: CaseStudyDiagramNode['tone']) {
		if (tone === 'primary') return 'var(--accent)';
		if (tone === 'accent') return 'var(--secondary)';
		return 'var(--card)';
	}

	function stroke_for(tone: CaseStudyDiagramNode['tone']) {
		if (tone === 'primary') return 'var(--primary)';
		return 'var(--border)';
	}
</script>

<figure
	class="my-6 overflow-hidden rounded-xl border border-border bg-card p-4 shadow-xs"
>
	<div class="mb-3 flex items-center justify-between gap-2">
		<span
			class="font-mono text-xs font-medium tracking-wide text-muted-foreground uppercase"
		>
			{title}
		</span>
	</div>

	<div class="overflow-x-auto">
		<svg
			viewBox="0 0 {width} {height}"
			class="h-auto w-full min-w-[540px]"
			role="img"
			aria-label={`${title}: ${caption}`}
		>
			<defs>
				<marker
					id="diagram-arrow"
					viewBox="0 0 10 10"
					refX="8"
					refY="5"
					markerWidth="6"
					markerHeight="6"
					orient="auto-start-reverse"
				>
					<path
						d="M 0 1.5 L 8 5 L 0 8.5 z"
						fill="var(--muted-foreground)"
					/>
				</marker>
			</defs>

			{#each edges as edge (`${edge.from}-${edge.to}`)}
				<path
					d={edge_path(edge)}
					fill="none"
					stroke="var(--muted-foreground)"
					stroke-opacity="0.55"
					stroke-width="1.5"
					marker-end="url(#diagram-arrow)"
				/>
			{/each}

			{#each nodes as node (node.id)}
				<g>
					<rect
						x={node.x}
						y={node.y}
						width={node.w}
						height={node.h}
						rx="10"
						fill={fill_for(node.tone)}
						stroke={stroke_for(node.tone)}
						stroke-width={node.tone === 'primary' ? '1.5' : '1'}
					/>
					<text
						x={node.x + node.w / 2}
						y={node.y + (node.sublabel ? 27 : node.h / 2 + 4)}
						text-anchor="middle"
						fill="var(--foreground)"
						font-size="12.5"
						font-weight="600"
						font-family="var(--font-sans)"
					>
						{node.label}
					</text>
					{#if node.sublabel}
						<text
							x={node.x + node.w / 2}
							y={node.y + 45}
							text-anchor="middle"
							fill="var(--muted-foreground)"
							font-size="10.5"
							font-family="var(--font-mono)"
						>
							{node.sublabel}
						</text>
					{/if}
				</g>
			{/each}
		</svg>
	</div>

	<figcaption class="mt-3 text-xs text-muted-foreground">
		{caption}
	</figcaption>
</figure>

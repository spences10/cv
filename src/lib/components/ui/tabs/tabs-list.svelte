<script lang="ts">
	import { Tabs as TabsPrimitive } from 'bits-ui';
	import { onMount } from 'svelte';
	import { cn } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: TabsPrimitive.ListProps = $props();

	let indicator = $state({ left: 0, width: 0, ready: false });

	function measure() {
		if (!ref) return;
		const active = ref.querySelector<HTMLElement>(
			'[data-slot="tabs-trigger"][data-state="active"]',
		);
		if (!active) return;
		indicator = {
			left: active.offsetLeft,
			width: active.offsetWidth,
			ready: true,
		};
	}

	onMount(() => {
		if (!ref) return;
		measure();
		const mo = new MutationObserver(measure);
		mo.observe(ref, {
			subtree: true,
			attributes: true,
			attributeFilter: ['data-state', 'aria-selected'],
		});
		const ro = new ResizeObserver(measure);
		ro.observe(ref);
		return () => {
			mo.disconnect();
			ro.disconnect();
		};
	});
</script>

<TabsPrimitive.List
	bind:ref
	data-slot="tabs-list"
	class={cn(
		'relative inline-flex h-9 w-fit items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground',
		className,
	)}
	{...restProps}
>
	{#if indicator.ready}
		<span
			aria-hidden="true"
			data-slot="tabs-indicator"
			class="pointer-events-none absolute top-1 bottom-1 left-0 rounded-md bg-background shadow-xs ring-1 ring-primary/35 transition-[transform,width] duration-200 ease-out motion-reduce:transition-none"
			style="width: {indicator.width}px; transform: translateX({indicator.left}px);"
		></span>
	{/if}
	{@render children?.()}
</TabsPrimitive.List>

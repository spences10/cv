<script lang="ts">
	import ChevronDown from '@lucide/svelte/icons/chevron-down';
	import { Select as SelectPrimitive } from 'bits-ui';
	import { cn, type WithoutChild } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithoutChild<SelectPrimitive.TriggerProps> = $props();
</script>

<SelectPrimitive.Trigger
	bind:ref
	data-slot="select-trigger"
	class={cn(
		'inline-flex h-8 items-center justify-between gap-2 rounded-md border border-border bg-background px-2.5 text-xs font-medium text-foreground shadow-xs transition-colors outline-none hover:bg-accent hover:text-accent-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/40 disabled:cursor-not-allowed disabled:opacity-50',
		className,
	)}
	{...restProps}
>
	{@render children?.()}
	<ChevronDown class="size-3.5 opacity-60" />
</SelectPrimitive.Trigger>

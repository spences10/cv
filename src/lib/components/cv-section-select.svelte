<script lang="ts">
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import Briefcase from '@lucide/svelte/icons/briefcase-business';
	import * as Select from '#lib/components/ui/select/index.js';

	const sections = [
		{ value: '/', label: 'Current CV' },
		{ value: '/early-webdev-exp', label: 'Early Web Dev' },
		{ value: '/non-webdev-exp', label: 'Analyst Career' },
	] as const;

	const current_value = $derived(
		sections.find((s) => s.value === page.url.pathname)?.value ?? '/',
	);

	const current_label = $derived(
		sections.find((s) => s.value === current_value)?.label ??
			'Current CV',
	);

	function navigate(path: string) {
		if (path !== page.url.pathname) {
			void goto(path);
		}
	}
</script>

<div class="print:hidden">
	<Select.Root
		type="single"
		value={current_value}
		onValueChange={navigate}
	>
		<Select.Trigger
			aria-label="Choose CV section"
			data-cv-section
			class="whitespace-nowrap"
		>
			<span class="inline-flex items-center gap-1.5">
				<Briefcase class="size-3.5 text-primary" />
				<span>{current_label}</span>
			</span>
		</Select.Trigger>
		<Select.Content align="end">
			{#each sections as section (section.value)}
				<Select.Item value={section.value} label={section.label} />
			{/each}
		</Select.Content>
	</Select.Root>
</div>

<script lang="ts">
	import { browser } from '$app/env';
	import Palette from '@lucide/svelte/icons/palette';
	import { onMount } from 'svelte';
	import * as Select from '#lib/components/ui/select/index.js';
	import {
		default_theme,
		is_dark_theme,
		theme_list,
		themes,
	} from '#lib/themes/index.js';

	let current_theme = $state(
		browser
			? document.documentElement.dataset.theme || default_theme
			: default_theme,
	);

	onMount(() => {
		const dom_theme = document.documentElement.dataset.theme;
		if (dom_theme && themes.includes(dom_theme)) {
			current_theme = dom_theme;
		}
	});

	const active_label = $derived(
		theme_list.find((t) => t.id === current_theme)?.label ?? 'Theme',
	);

	function apply_theme(theme: string) {
		if (!themes.includes(theme)) return;
		const one_year = 60 * 60 * 24 * 365;
		localStorage.setItem('theme', theme);
		document.cookie = `theme=${theme}; max-age=${one_year}; path=/; SameSite=Lax`;
		document.documentElement.dataset.theme = theme;
		document.documentElement.classList.toggle(
			'dark',
			is_dark_theme(theme),
		);
		current_theme = theme;
	}
</script>

<div class="print:hidden">
	<Select.Root
		type="single"
		value={current_theme}
		onValueChange={apply_theme}
	>
		<Select.Trigger
			aria-label="Choose theme"
			data-choose-theme
			class="whitespace-nowrap"
		>
			<span class="inline-flex items-center gap-1.5">
				<Palette class="size-3.5 text-primary" />
				<span>{active_label}</span>
			</span>
		</Select.Trigger>
		<Select.Content align="end">
			{#each theme_list as theme (theme.id)}
				<Select.Item value={theme.id} label={theme.label} />
			{/each}
		</Select.Content>
	</Select.Root>
</div>

<script lang="ts">
	import '@fontsource-variable/space-grotesk';
	import '@fontsource-variable/victor-mono';
	import {
		PUBLIC_FATHOM_ID,
		PUBLIC_FATHOM_URL,
	} from '$app/env/public';
	import { page } from '$app/state';
	import Download from '@lucide/svelte/icons/download';
	import * as Fathom from 'fathom-client';
	import { onMount } from 'svelte';
	import { Basics, ThemeSelect } from '#lib/components/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Separator } from '#lib/components/ui/separator/index.js';
	import { profile } from '#lib/data/cv.js';
	import { register_webmcp_tools } from '#lib/webmcp.js';
	import '../app.css';

	let { children } = $props();

	const nav_items = [
		{ href: '/', label: 'CV' },
		{ href: '/work', label: 'Deep Dives' },
		{ href: '/replay', label: 'Replay' },
		{ href: '/agent', label: 'WebMCP' },
	];

	const show_cv_header = $derived(
		page.url.pathname === '/' ||
			page.url.pathname === '/early-webdev-exp' ||
			page.url.pathname === '/non-webdev-exp',
	);

	function is_active(href: string) {
		if (href === '/') return page.url.pathname === '/';
		return (
			page.url.pathname === href ||
			page.url.pathname.startsWith(`${href}/`)
		);
	}

	onMount(() => {
		Fathom.load(PUBLIC_FATHOM_ID?.toString() || ``, {
			url: PUBLIC_FATHOM_URL,
			auto: false,
			excludedDomains: ['localhost'],
		});

		const unregister = register_webmcp_tools();
		return () => unregister();
	});

	$effect(() => {
		const url = `${page.url.pathname}${page.url.search}`;

		Fathom.trackPageview({
			url,
			referrer: document.referrer,
		});
	});

	const print_page = () => {
		window.print();
	};
</script>

<svelte:head>
	<link rel="alternate" type="application/json" href="/cv.json" />
	<link rel="alternate" type="text/markdown" href="/cv.md" />
</svelte:head>

<header
	class="sticky top-0 z-30 border-b border-border/70 bg-background/85 backdrop-blur-md print:hidden"
>
	<div
		class="mx-auto flex h-14 max-w-3xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8"
	>
		<nav
			aria-label="Primary navigation"
			class="flex items-center gap-1"
		>
			{#each nav_items as item (item.href)}
				<a
					href={item.href}
					aria-current={is_active(item.href) ? 'page' : undefined}
					class="rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors sm:text-sm {is_active(
						item.href,
					)
						? 'bg-accent text-accent-foreground'
						: 'text-muted-foreground hover:bg-muted hover:text-foreground'}"
				>
					{item.label}
				</a>
			{/each}
		</nav>

		<div class="flex items-center gap-2">
			{#if show_cv_header}
				<Button
					variant="outline"
					size="sm"
					onclick={print_page}
					class="h-8"
				>
					<Download class="size-3.5" />
					<span class="hidden sm:inline">Download</span>
				</Button>
			{/if}
			<ThemeSelect />
		</div>
	</div>
</header>

<main
	class="mx-auto max-w-3xl px-4 pt-8 pb-16 sm:px-6 lg:px-8 print:px-0 print:py-0"
>
	{#if show_cv_header}
		<Basics
			name={profile.name}
			label={profile.label}
			email={profile.email}
			github={profile.github}
			website={profile.website}
			location={profile.location}
			imgSrc="/profile-pic.png"
		/>
	{/if}
	{@render children?.()}
</main>

<footer
	class="mx-auto max-w-3xl px-4 pb-10 sm:px-6 lg:px-8 print:hidden"
>
	<Separator class="mb-5" />
	<div
		class="flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground"
	>
		<p>Scott Spence · {profile.location}</p>
		<div class="flex flex-wrap items-center gap-3 font-mono">
			<a href="/agent" class="hover:text-primary">WebMCP</a>
			<a href="/llms.txt" class="hover:text-primary">llms.txt</a>
			<a href="/cv.md" class="hover:text-primary">cv.md</a>
			<a href="/cv.json" class="hover:text-primary">cv.json</a>
		</div>
	</div>
</footer>

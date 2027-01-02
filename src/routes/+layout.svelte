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
	import {
		Basics,
		CvSectionSelect,
		ThemeSelect,
	} from '#lib/components/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Separator } from '#lib/components/ui/separator/index.js';
	import { profile } from '#lib/data/cv.js';
	import { register_webmcp_tools } from '#lib/webmcp.js';
	import '../app.css';

	let { children } = $props();
	let nav_el = $state<HTMLElement | null>(null);
	let nav_pill = $state({ left: 0, width: 0, ready: false });

	function measure_nav() {
		if (!nav_el) return;
		const active = nav_el.querySelector<HTMLElement>(
			'a[aria-current="page"]',
		);
		if (!active) {
			nav_pill = { left: 0, width: 0, ready: false };
			return;
		}
		nav_pill = {
			left: active.offsetLeft,
			width: active.offsetWidth,
			ready: true,
		};
	}

	const nav_items = [
		{ href: '/', label: 'CV' },
		{ href: '/work', label: 'Deep Dives' },
		{ href: '/oss', label: 'Open Source' },
		{ href: '/agent', label: 'WebMCP' },
	];

	const show_cv_header = $derived(
		page.url.pathname === '/' ||
			page.url.pathname === '/early-webdev-exp' ||
			page.url.pathname === '/non-webdev-exp',
	);

	function is_active(href: string) {
		if (href === '/') {
			return (
				page.url.pathname === '/' ||
				page.url.pathname === '/early-webdev-exp' ||
				page.url.pathname === '/non-webdev-exp'
			);
		}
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

		measure_nav();
		const ro = nav_el ? new ResizeObserver(measure_nav) : null;
		if (nav_el && ro) ro.observe(nav_el);

		const unregister = register_webmcp_tools();
		return () => {
			ro?.disconnect();
			unregister();
		};
	});

	$effect(() => {
		const url = `${page.url.pathname}${page.url.search}`;
		measure_nav();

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
		class="mx-auto flex max-w-3xl flex-col gap-2 px-4 py-2.5 sm:h-14 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-6 sm:py-0 lg:px-8"
	>
		<nav
			bind:this={nav_el}
			aria-label="Primary navigation"
			class="relative isolate flex items-center gap-1 overflow-x-auto"
		>
			{#if nav_pill.ready}
				<span
					aria-hidden="true"
					data-slot="nav-indicator"
					class="pointer-events-none absolute inset-y-0 left-0 -z-10 rounded-md bg-accent transition-[transform,width] duration-200 ease-out motion-reduce:transition-none"
					style="width: {nav_pill.width}px; transform: translateX({nav_pill.left}px);"
				></span>
			{/if}
			{#each nav_items as item (item.href)}
				<a
					href={item.href}
					aria-current={is_active(item.href) ? 'page' : undefined}
					class="relative z-10 shrink-0 rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors sm:text-sm {is_active(
						item.href,
					)
						? 'text-accent-foreground'
						: 'text-muted-foreground hover:text-foreground'}"
				>
					{item.label}
				</a>
			{/each}
		</nav>

		<div
			class="flex items-center justify-between gap-2 sm:justify-end"
		>
			{#if show_cv_header}
				<div class="flex items-center gap-2">
					<CvSectionSelect />
					<Button
						variant="outline"
						size="sm"
						onclick={print_page}
						aria-label="Download PDF"
						class="h-8"
					>
						<Download class="size-3.5" />
						<span class="hidden sm:inline">Download</span>
					</Button>
				</div>
			{/if}
			<ThemeSelect />
		</div>
	</div>
</header>

<main
	class="mx-auto max-w-3xl px-4 pt-8 pb-16 sm:px-6 lg:px-8 print:max-w-none print:px-0 print:py-0"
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

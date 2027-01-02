<script lang="ts">
	import Globe from '@lucide/svelte/icons/globe';
	import Mail from '@lucide/svelte/icons/mail';
	import MapPin from '@lucide/svelte/icons/map-pin';
	import { Separator } from '#lib/components/ui/separator/index.js';

	const {
		name,
		label,
		email,
		github,
		website,
		location,
		imgSrc,
	}: {
		name: string;
		label: string;
		email: string;
		github?: string;
		website: string;
		location?: string;
		imgSrc?: string;
	} = $props();
</script>

<section class="mb-8 print:mb-3">
	<div class="flex items-end justify-between gap-4 print:mt-0">
		<div>
			<h1
				class="text-4xl font-bold tracking-tight text-foreground sm:text-5xl print:text-[22pt] print:leading-tight print:text-black"
			>
				{name}
			</h1>
			<p
				class="mt-2 text-lg font-medium text-primary sm:text-xl print:mt-0.5 print:text-[10.5pt] print:font-semibold print:text-black"
			>
				{label}
			</p>
		</div>

		{#if imgSrc !== undefined}
			<div
				class="size-20 shrink-0 overflow-hidden rounded-full sm:size-24 print:hidden"
			>
				<img
					src={imgSrc}
					alt={name}
					class="size-full object-cover blur transition-[filter] duration-200 hover:blur-none"
				/>
			</div>
		{/if}
	</div>

	<Separator class="my-5 print:my-2" />

	<dl
		class="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground print:gap-x-4 print:gap-y-1 print:text-[8.5pt] print:text-black"
	>
		<div>
			<dt class="sr-only">Email address</dt>
			<dd class="inline-flex items-center gap-2">
				<Mail
					class="size-4 text-primary print:size-3.5 print:text-black"
				/>
				<!-- opt this link out of Cloudflare email obfuscation -->
				{@html '<!--email_off-->'}
				<a
					href="mailto:{email}"
					class="text-foreground transition-colors hover:text-primary"
				>
					{email}
				</a>
				{@html '<!--/email_off-->'}
			</dd>
		</div>

		{#if github}
			<div>
				<dt class="sr-only">GitHub</dt>
				<dd class="inline-flex items-center gap-2">
					<svg
						class="size-4 text-primary print:size-3.5 print:text-black"
						viewBox="0 0 24 24"
						fill="currentColor"
						aria-hidden="true"
					>
						<path
							d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"
						/>
					</svg>
					<a
						href="https://github.com/{github}"
						target="_blank"
						rel="noopener noreferrer"
						class="text-foreground transition-colors hover:text-primary"
					>
						{github}
					</a>
				</dd>
			</div>
		{/if}

		<div>
			<dt class="sr-only">Website</dt>
			<dd class="inline-flex items-center gap-2">
				<Globe
					class="size-4 text-primary print:size-3.5 print:text-black"
				/>
				<a
					href="https://{website}"
					target="_blank"
					rel="noopener noreferrer"
					class="text-foreground transition-colors hover:text-primary"
				>
					{website}
				</a>
			</dd>
		</div>

		{#if location}
			<div>
				<dt class="sr-only">Location</dt>
				<dd class="inline-flex items-center gap-2">
					<MapPin
						class="size-4 text-primary print:size-3.5 print:text-black"
					/>
					<span class="text-foreground">{location}</span>
				</dd>
			</div>
		{/if}
	</dl>
</section>

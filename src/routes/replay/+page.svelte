<script lang="ts">
	import CheckCircle2 from '@lucide/svelte/icons/check-circle-2';
	import ChevronDown from '@lucide/svelte/icons/chevron-down';
	import ChevronLeft from '@lucide/svelte/icons/chevron-left';
	import ChevronRight from '@lucide/svelte/icons/chevron-right';
	import GitCommitHorizontal from '@lucide/svelte/icons/git-commit-horizontal';
	import Pause from '@lucide/svelte/icons/pause';
	import Play from '@lucide/svelte/icons/play';
	import RotateCcw from '@lucide/svelte/icons/rotate-ccw';
	import Terminal from '@lucide/svelte/icons/terminal';
	import Wrench from '@lucide/svelte/icons/wrench';
	import XCircle from '@lucide/svelte/icons/x-circle';
	import Markdown from 'mdsvex/Markdown.svelte';
	import { Head, SchemaOrg } from 'svead';
	import CodeView from '#lib/components/code-view.svelte';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Card } from '#lib/components/ui/card/index.js';
	import * as Collapsible from '#lib/components/ui/collapsible/index.js';
	import { Separator } from '#lib/components/ui/separator/index.js';
	import { replay_session } from '#lib/data/replay.js';
	import { runtime_highlight } from '#lib/markdown/highlighter.js';
	import { create_page_schema, create_seo_config } from '#lib/seo.js';

	const title = `Session Replay | Scott Spence CV`;
	const description = `Sanitised replay of a real TypeScript 7 & strict-checks migration session on spences10/cv, rendered with mdsvex PFM streaming and Twinkleplop syntax highlighting.`;
	const path = `/replay`;
	const seo_config = create_seo_config({ title, description, path });
	const schema = create_page_schema({
		title,
		description,
		path,
		page_type: 'WebPage',
	});

	let step_index = $state(0);
	let playing = $state(false);
	let stream_chars = $state(
		replay_session.steps[0].assistant_markdown.length,
	);
	let speed = $state<'1x' | '2x' | 'instant'>('2x');
	let open_tools = $state<Record<string, boolean>>({});

	const step = $derived(replay_session.steps[step_index]);
	const full_markdown = $derived(step.assistant_markdown);
	const is_streaming = $derived(
		playing && stream_chars < full_markdown.length,
	);
	const visible_markdown = $derived(
		stream_chars >= full_markdown.length
			? full_markdown
			: full_markdown.slice(0, stream_chars),
	);

	function select_step(next_index: number, auto_stream = false) {
		step_index = next_index;
		const target = replay_session.steps[next_index];
		open_tools = Object.fromEntries(
			target.tool_calls.map((call, idx) => [call.id, idx === 0]),
		);
		if (auto_stream && speed !== 'instant') {
			stream_chars = 0;
			playing = true;
		} else {
			stream_chars = target.assistant_markdown.length;
			playing = false;
		}
	}

	function toggle_play() {
		if (playing) {
			playing = false;
			return;
		}
		if (
			step_index === replay_session.steps.length - 1 &&
			stream_chars >= full_markdown.length
		) {
			select_step(0, true);
			return;
		}
		if (stream_chars >= full_markdown.length) {
			stream_chars = 0;
		}
		playing = true;
	}

	$effect(() => {
		if (!playing) return;
		if (speed === 'instant') {
			stream_chars = full_markdown.length;
			playing = false;
			return;
		}

		const chunk = speed === '2x' ? 14 : 6;
		const interval = setInterval(() => {
			if (stream_chars < full_markdown.length) {
				stream_chars = Math.min(
					stream_chars + chunk,
					full_markdown.length,
				);
			} else if (step_index < replay_session.steps.length - 1) {
				clearInterval(interval);
				setTimeout(() => {
					if (!playing) return;
					select_step(step_index + 1, true);
				}, 900);
			} else {
				playing = false;
			}
		}, 28);

		return () => clearInterval(interval);
	});

	// Default first tool call open on initial mount
	$effect(() => {
		const first = step.tool_calls[0];
		if (first && !(first.id in open_tools)) {
			open_tools = { ...open_tools, [first.id]: true };
		}
	});
</script>

<Head {seo_config} />
<SchemaOrg {schema} />

<div class="space-y-8 pb-12">
	<header class="space-y-3">
		<div class="flex flex-wrap items-center gap-2">
			<Badge variant="outline">
				<Terminal class="size-3 text-primary" />
				{replay_session.repo}
			</Badge>
			<Badge variant="muted" class="font-mono">
				{replay_session.date} · PFM Streaming + Twinkleplop
			</Badge>
		</div>
		<h1 class="text-3xl font-bold tracking-tight text-foreground">
			{replay_session.title}
		</h1>
		<p class="max-w-2xl text-base leading-7 text-muted-foreground">
			{replay_session.summary}
		</p>
	</header>

	<Card class="gap-5">
		<div
			class="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4"
		>
			<div class="flex items-center gap-2">
				<Button size="sm" onclick={toggle_play}>
					{#if playing}
						<Pause class="size-3.5" />
						Pause
					{:else if stream_chars < full_markdown.length}
						<Play class="size-3.5" />
						Resume
					{:else}
						<Play class="size-3.5" />
						Stream session
					{/if}
				</Button>
				<Button
					variant="outline"
					size="sm"
					onclick={() => select_step(0, true)}
				>
					<RotateCcw class="size-3.5" />
					Replay
				</Button>
			</div>

			<div class="flex items-center gap-1.5 font-mono text-xs">
				<span class="text-muted-foreground">Speed:</span>
				{#each ['1x', '2x', 'instant'] as option (option)}
					<Button
						variant={speed === option ? 'secondary' : 'ghost'}
						size="sm"
						class="h-7 px-2 font-mono text-xs"
						onclick={() => (speed = option as typeof speed)}
					>
						{option}
					</Button>
				{/each}
			</div>
		</div>

		<ol class="grid grid-cols-3 gap-2 sm:grid-cols-6">
			{#each replay_session.steps as item, idx (item.id)}
				<li>
					<button
						type="button"
						aria-current={idx === step_index ? 'step' : undefined}
						onclick={() => select_step(idx, false)}
						class="flex w-full flex-col items-start gap-1 rounded-lg border px-2.5 py-2 text-left transition-colors {idx ===
						step_index
							? 'border-primary bg-accent text-accent-foreground'
							: 'border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground'}"
					>
						<div class="flex w-full items-center justify-between">
							<span class="font-mono text-[10px]">0{item.index}</span>
							{#if item.status === 'failed'}
								<XCircle class="size-3.5 text-destructive" />
							{:else if item.status === 'repaired'}
								<Wrench class="size-3.5 text-primary" />
							{:else}
								<CheckCircle2 class="size-3.5 text-primary" />
							{/if}
						</div>
						<span class="text-xs font-semibold">{item.phase}</span>
					</button>
				</li>
			{/each}
		</ol>

		<div class="space-y-4" aria-live="polite">
			<div class="flex flex-wrap items-center justify-between gap-2">
				<h2 class="text-xl font-bold tracking-tight text-foreground">
					{step.title}
				</h2>
				<div class="flex items-center gap-2">
					{#if step.status === 'failed'}
						<Badge variant="destructive">Failure caught</Badge>
					{:else if step.status === 'repaired'}
						<Badge variant="default">Repaired</Badge>
					{:else if step.status === 'verified'}
						<Badge variant="default">Verified &amp; landed</Badge>
					{:else}
						<Badge variant="secondary">Passed</Badge>
					{/if}
					<span class="font-mono text-xs text-muted-foreground">
						{step.duration_s}s
					</span>
				</div>
			</div>

			{#if step.user_prompt}
				<div
					class="rounded-lg border border-border bg-muted/50 px-3.5 py-2.5 text-sm"
				>
					<span
						class="mr-2 font-mono text-xs font-semibold text-primary"
					>
						❯
					</span>
					<span class="text-foreground">{step.user_prompt}</span>
				</div>
			{/if}

			<div class="all-prose text-[0.95rem]">
				<Markdown
					source={visible_markdown}
					streaming={is_streaming}
					highlight={runtime_highlight}
				/>
			</div>

			{#if step.tool_calls.length}
				<div class="space-y-2.5 pt-1">
					{#each step.tool_calls as call (call.id)}
						<Collapsible.Root
							open={Boolean(open_tools[call.id])}
							onOpenChange={(is_open) => {
								open_tools = { ...open_tools, [call.id]: is_open };
							}}
							class="overflow-hidden rounded-lg border border-border bg-background"
						>
							<Collapsible.Trigger
								class="flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left text-xs font-medium transition-colors hover:bg-muted/60"
							>
								<span class="flex min-w-0 items-center gap-2">
									<Badge
										variant="outline"
										class="font-mono text-[10px]"
									>
										{call.tool}
									</Badge>
									<span class="truncate font-mono text-foreground">
										{call.label}
									</span>
								</span>
								<span class="flex shrink-0 items-center gap-2">
									{#if call.exit_code !== undefined}
										<Badge
											variant={
												call.exit_code === 0 ? 'muted' : 'destructive'
											}
											class="font-mono text-[10px]"
										>
											exit {call.exit_code}
										</Badge>
									{/if}
									<ChevronDown
										class="size-3.5 text-muted-foreground transition-transform duration-200 {open_tools[
											call.id
										]
											? 'rotate-180'
											: ''}"
									/>
								</span>
							</Collapsible.Trigger>
							<Collapsible.Content
								class="border-t border-border [&_.twinkleplop]:my-0 [&_.twinkleplop]:rounded-none [&_.twinkleplop]:border-0"
							>
								<CodeView code={call.code} language={call.language} />
							</Collapsible.Content>
						</Collapsible.Root>
					{/each}
				</div>
			{/if}
		</div>

		<div
			class="flex items-center justify-between border-t border-border pt-4"
		>
			<Button
				variant="outline"
				size="sm"
				disabled={step_index === 0}
				onclick={() => select_step(step_index - 1, false)}
			>
				<ChevronLeft class="size-3.5" />
				Previous
			</Button>
			<span class="font-mono text-xs text-muted-foreground">
				Step {step_index + 1} of {replay_session.steps.length}
			</span>
			<Button
				variant="outline"
				size="sm"
				disabled={step_index === replay_session.steps.length - 1}
				onclick={() => select_step(step_index + 1, false)}
			>
				Next
				<ChevronRight class="size-3.5" />
			</Button>
		</div>
	</Card>

	<Separator />

	<section aria-labelledby="commits-heading" class="space-y-3">
		<h2
			id="commits-heading"
			class="text-sm font-semibold tracking-wider text-muted-foreground uppercase"
		>
			Resulting Commits on spences10/cv
		</h2>
		<ul class="space-y-2">
			{#each replay_session.commits as commit (commit.hash)}
				<li class="flex items-baseline gap-2.5 text-sm">
					<GitCommitHorizontal
						class="size-4 shrink-0 translate-y-0.5 text-primary"
					/>
					<a
						href={`https://github.com/spences10/cv/commit/${commit.hash}`}
						target="_blank"
						rel="noopener noreferrer"
						class="font-mono text-xs font-semibold text-primary hover:underline"
					>
						{commit.hash}
					</a>
					<span class="text-foreground/90">{commit.message}</span>
				</li>
			{/each}
		</ul>
	</section>
</div>

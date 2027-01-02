<script lang="ts">
	import Markdown from 'mdsvex/Markdown.svelte';
	import { runtime_highlight } from '#lib/markdown/highlighter.js';

	const {
		code,
		language = 'text',
		streaming = false,
	}: {
		code: string;
		language?: string;
		streaming?: boolean;
	} = $props();

	const fenced = $derived(`\`\`\`${language}\n${code}\n\`\`\``);
</script>

<div class="not-prose text-sm">
	<Markdown
		source={fenced}
		{streaming}
		highlight={runtime_highlight}
	/>
</div>

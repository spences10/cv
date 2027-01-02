import * as bash from '@twinkleplop/bash';
import * as diff from '@twinkleplop/diff';
import * as json from '@twinkleplop/json';
import * as markdown from '@twinkleplop/markdown';
import * as sql from '@twinkleplop/sql';
import * as svelte from '@twinkleplop/svelte';
import * as typescript from '@twinkleplop/typescript';
import * as yaml from '@twinkleplop/yaml';
import {
	create_highlight,
	type HighlightOptions,
	type LanguageModule,
} from 'mdsvex/highlight';
import type { Warning } from 'svelte/compiler';

const plain: LanguageModule = {
	tokenize: () => () => ({
		tokens: new Uint32Array(0),
		token_types: [],
	}),
};

export function code_block_warning_filter(source: string) {
	return (warning: Warning) => {
		if (
			warning.code !== 'a11y_no_noninteractive_tabindex' ||
			!warning.start ||
			!warning.end
		) {
			return true;
		}
		const element = source.slice(
			warning.start.character,
			warning.end.character,
		);
		return !/^<pre class="twinkleplop(?: [^"]*)?" tabindex="0" role="region" aria-label="Code example"/.test(
			element,
		);
	};
}

export const build_highlight_options: HighlightOptions = {
	languages: {
		text: plain,
		txt: 'text',
		plaintext: 'text',
		git: 'diff',
		mdx: 'markdown',
	},
	on_unknown_language: 'plain',
	line_numbers: false,
	render: {
		attributes: {
			tabindex: 0,
			role: 'region',
			'aria-label': 'Code example',
		},
	},
};

export const runtime_highlight = create_highlight({
	languages: {
		bash,
		sh: 'bash',
		shell: 'bash',
		diff,
		git: 'diff',
		json,
		markdown,
		md: 'markdown',
		sql,
		svelte,
		typescript,
		ts: 'typescript',
		js: 'typescript',
		yaml,
		yml: 'yaml',
		text: plain,
		txt: 'text',
		plaintext: 'text',
	},
	on_unknown_language: 'plain',
});

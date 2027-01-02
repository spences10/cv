export interface ReplayToolCall {
	id: string;
	tool: 'bash' | 'edit' | 'search' | 'playwright' | 'git';
	label: string;
	language: 'bash' | 'diff' | 'typescript' | 'json' | 'text';
	code: string;
	exit_code?: number;
}

export interface ReplayStep {
	id: string;
	index: number;
	phase: string;
	title: string;
	status: 'passed' | 'failed' | 'repaired' | 'verified';
	duration_s: number;
	user_prompt?: string;
	assistant_markdown: string;
	tool_calls: ReplayToolCall[];
}

export const replay_session = {
	title: 'Migrating this CV to TypeScript 7 & Zero-Warning Checks',
	repo: 'spences10/cv',
	date: '2027-01-01',
	summary:
		'A sanitised trace from this public repository’s toolchain migration: recalling prior cross-repo conventions, removing dead deprecated Svelte slots, catching a server 500 that passed type-checking, and landing four logical commits.',
	commits: [
		{
			hash: 'e315961',
			message:
				'refactor: remove unused Collapse component and deprecated slots',
		},
		{
			hash: 'deb70dc',
			message:
				'fix(types): type Markdown imports instead of skipping type checks',
		},
		{
			hash: '73c4fec',
			message:
				'chore: migrate Svelte checks to TypeScript 7 and fail on warnings',
		},
		{
			hash: 'a49cdba',
			message: 'ci: run strict checks before the unit test build',
		},
	],
	steps: [
		{
			id: 'recall',
			index: 1,
			phase: 'Recall',
			title:
				'Distinguish a routine patch from the newer repo pattern',
			status: 'passed',
			duration_s: 14,
			user_prompt:
				'Check past sessions on updating Svelte and strict checks for this project; assess and report back before changing anything.',
			assistant_markdown: `Before touching dependencies, I queried the local \`omnirecall\` archive to avoid repeating solved mistakes.

The open dependency diff was only a minor Svelte patch, **but** prior migration sessions across sibling repos established a stricter standard:

- Migrate \`svelte-check\` to **TypeScript 7** using \`@sveltejs/ts-content-mapper\`
- Fail CI on warnings (\`--fail-on-warnings\` and \`vp check --deny-warnings\`)
- Replace \`@ts-nocheck\` suppressions with explicit ambient module types`,
			tool_calls: [
				{
					id: 'recall-search',
					tool: 'search',
					label:
						'pnpx omnirecall search "svelte-check OR fail-on-warnings OR ts-content-mapper"',
					language: 'bash',
					exit_code: 0,
					code: `$ pnpx omnirecall search "svelte-check OR ts-content-mapper" --by-session
→ Matched 3 prior migration sessions across SvelteKit repos
→ Key pattern: tsconfig.svelte.json + @sveltejs/ts-content-mapper + --fail-on-warnings`,
				},
			],
		},
		{
			id: 'audit',
			index: 2,
			phase: 'Audit',
			title: 'Expose suppressed warnings and dead deprecated code',
			status: 'passed',
			duration_s: 19,
			assistant_markdown: `Running \`svelte-check --fail-on-warnings\` surfaced **two hidden warnings** in \`collapse.svelte\` (deprecated Svelte 4 \`<slot>\` elements) and a \`// @ts-nocheck\` escape hatch in \`src/lib/copy/index.ts\`.

Checking usages showed \`Collapse\` was imported in \`work.md\` but never rendered anywhere — deleting dead code beats migrating it.`,
			tool_calls: [
				{
					id: 'audit-check',
					tool: 'bash',
					label: 'svelte-check --fail-on-warnings',
					language: 'text',
					exit_code: 1,
					code: `src/lib/components/collapse.svelte:7:3
Warn: Using \`<slot>\` to render parent content is deprecated. Use \`{@render ...}\` tags instead (slot_element_deprecated)

src/lib/components/collapse.svelte:10:3
Warn: Using \`<slot>\` to render parent content is deprecated. (slot_element_deprecated)

svelte-check found 0 errors and 2 warnings`,
				},
				{
					id: 'audit-diff',
					tool: 'edit',
					label:
						'Remove unused Collapse component & type *.md imports',
					language: 'diff',
					code: `--- a/src/lib/copy/index.ts
+++ b/src/lib/copy/index.ts
@@ -1,4 +1,3 @@
-// @ts-nocheck
 export { default as Basics } from './basics.md';

+++ b/src/markdown.d.ts
+declare module '*.md' {
+	import type { Component } from 'svelte';
+	const component: Component;
+	export default component;
+}`,
				},
			],
		},
		{
			id: 'migrate',
			index: 3,
			phase: 'Migrate',
			title: 'Wire TypeScript 7 + Svelte content mapper',
			status: 'passed',
			duration_s: 28,
			assistant_markdown: `Upgraded TypeScript from \`6.0.3\` to \`7.1.2\`, added \`@sveltejs/ts-content-mapper\`, and split \`tsconfig.svelte.json\` so \`svelte-check\` validates real Svelte component props while Vite+ keeps its fast check path.

The strict check gate passed with **0 errors and 0 warnings**.`,
			tool_calls: [
				{
					id: 'migrate-tsconfig',
					tool: 'edit',
					label: 'tsconfig.svelte.json & svelte-imports.d.ts',
					language: 'json',
					code: `{
	"extends": "./tsconfig.json",
	"files": [],
	"contentMappers": [
		{ "package": "@sveltejs/ts-content-mapper" }
	]
}`,
				},
				{
					id: 'migrate-check',
					tool: 'bash',
					label: 'pnpm run check',
					language: 'bash',
					exit_code: 0,
					code: `$ pnpm run check
> svelte-kit sync && pnpm run lint && svelte-check --tsconfig ./tsconfig.svelte.json --fail-on-warnings
svelte-check found 0 errors and 0 warnings in 24 files`,
				},
			],
		},
		{
			id: 'verify-fail',
			index: 4,
			phase: 'Verify',
			title: 'Green type checks, broken homepage in Playwright',
			status: 'failed',
			duration_s: 22,
			assistant_markdown: `Static checks were green — **but runtime E2E verification caught a real regression**.

When removing \`Collapse\` from \`work.md\`, an overly broad edit accidentally dropped the \`DD\` date-distance import used inside the Svelte Society London line. Markdown templates bypassed strict component prop validation, so only Playwright opening the built app exposed the \`500\` error.`,
			tool_calls: [
				{
					id: 'playwright-fail',
					tool: 'playwright',
					label: 'pnpm run test:e2e (failure caught)',
					language: 'text',
					exit_code: 1,
					code: `Running 7 tests using 4 workers

  ✗ 1 [chromium] › e2e/index-page.test.ts:30 › / has canonical metadata
  ✗ 2 [chromium] › e2e/index-page.test.ts:112 › index page has direct identity summary

  GET / → 500 Internal Server Error
  ReferenceError: DD is not defined
      at Work (src/lib/copy/work.md:27:8)

  2 failed, 5 passed`,
				},
			],
		},
		{
			id: 'repair',
			index: 5,
			phase: 'Repair',
			title: 'Restore the single missing import and re-verify',
			status: 'repaired',
			duration_s: 16,
			assistant_markdown: `Restored \`DD\` alongside \`RoleDetails\` in \`src/lib/copy/work.md\` without re-introducing \`Collapse\`, then re-ran the full build, unit suite, and Playwright suite against the production build.`,
			tool_calls: [
				{
					id: 'repair-diff',
					tool: 'edit',
					label: 'src/lib/copy/work.md',
					language: 'diff',
					code: `--- a/src/lib/copy/work.md
+++ b/src/lib/copy/work.md
@@ -1,5 +1,5 @@
 <script lang="ts">
-  import { RoleDetails } from '#lib/components/index.js'
+  import { DD, RoleDetails } from '#lib/components/index.js'
 </script>`,
				},
				{
					id: 'repair-test',
					tool: 'playwright',
					label: 'pnpm run check && pnpm run test',
					language: 'bash',
					exit_code: 0,
					code: `$ pnpm run check && pnpm run test:ci && pnpm run test:e2e
✓ svelte-check: 0 errors, 0 warnings
✓ Vitest: 12 passed (1 skipped)
✓ Playwright: 7 passed`,
				},
			],
		},
		{
			id: 'commit',
			index: 6,
			phase: 'Land',
			title: 'Pause for human review, then land four logical commits',
			status: 'verified',
			duration_s: 11,
			user_prompt: 'commit on main in logical commit groups pls',
			assistant_markdown: `After human review of the diff on \`main\`, the changes were grouped into four atomic commits — separating dead-code removal, Markdown typing, toolchain migration, and CI enforcement — so each commit is independently reviewable and revertible.`,
			tool_calls: [
				{
					id: 'git-log',
					tool: 'git',
					label: 'git log -n 4 --oneline',
					language: 'bash',
					exit_code: 0,
					code: `a49cdba ci: run strict checks before the unit test build
73c4fec chore: migrate Svelte checks to TypeScript 7 and fail on warnings
deb70dc fix(types): type Markdown imports instead of skipping type checks
e315961 refactor: remove unused Collapse component and deprecated slots`,
				},
			],
		},
	] satisfies ReplayStep[],
};

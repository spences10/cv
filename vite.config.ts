import adapter from '@sveltejs/adapter-node';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
import { mdsvex } from 'mdsvex';
import { defineConfig } from 'vite-plus';
import { playwright } from 'vite-plus/test/browser-playwright';
import {
	build_highlight_options,
	code_block_warning_filter,
} from './src/lib/markdown/highlighter.ts';

export default defineConfig({
	plugins: [
		tailwindcss(),
		mdsvex({
			extensions: ['.md'],
			highlight: build_highlight_options,
			parse_plugins: [
				{
					sequential: true,
					link: {
						parse(node) {
							return () => {
								if (/^(?:https?:)?\/\//i.test(node.href ?? '')) {
									node.attrs.target = '_blank';
									node.attrs.rel = 'noopener noreferrer';
								}
							};
						},
					},
				},
			],
		}),
		sveltekit({
			dynamicCompileOptions({ filename, code }) {
				if (filename.endsWith('.md')) {
					return { warningFilter: code_block_warning_filter(code) };
				}
			},
			adapter: adapter(),
			compilerOptions: { experimental: { async: true } },
			experimental: { remoteFunctions: true },
			extensions: ['.svelte', '.md'],
			preprocess: [vitePreprocess()],
		}),
	],
	test: {
		projects: [
			{
				// Client-side tests (Svelte components)
				extends: './vite.config.ts',
				test: {
					name: 'client',
					// Timeout for browser tests - prevent hanging on element lookups
					testTimeout: 2000,
					browser: {
						enabled: true,
						provider: playwright(),
						// Multiple browser instances for better performance
						// Uses single Vite server with shared caching
						instances: [{ browser: 'chromium', headless: true }],
					},
					// { browser: 'firefox' },
					// { browser: 'webkit' },
					include: ['src/**/*.svelte.{test,spec}.{js,ts}'],
					exclude: [
						'src/lib/server/**',
						'src/**/*.ssr.{test,spec}.{js,ts}',
					],
					setupFiles: ['./src/vitest-setup-client.ts'],
				},
			},
			{
				// SSR tests (Server-side rendering)
				extends: './vite.config.ts',
				test: {
					name: 'ssr',
					environment: 'node',
					include: ['src/**/*.ssr.{test,spec}.{js,ts}'],
				},
			},
			{
				// Server-side tests (Node.js utilities)
				extends: './vite.config.ts',
				test: {
					name: 'server',
					environment: 'node',
					include: ['src/**/*.{test,spec}.{js,ts}'],
					exclude: [
						'src/**/*.svelte.{test,spec}.{js,ts}',
						'src/**/*.ssr.{test,spec}.{js,ts}',
					],
				},
			},
		],
		// Improved performance: Vitest only checks files in src/
		// instead of scanning the entire project
		coverage: { include: ['src'] },
	},
	fmt: {
		useTabs: true,
		singleQuote: true,
		printWidth: 70,
		trailingComma: 'all',
		proseWrap: 'always',
		svelte: true,
		sortTailwindcss: {
			stylesheet: './src/app.css',
		},
		ignorePatterns: [
			'.svelte-kit/**',
			'build/**',
			'coverage/**',
			'playwright-report/**',
			'test-results/**',
			'package-lock.json',
			'pnpm-lock.yaml',
			'yarn.lock',
			'.claude/settings.local.json',
		],
	},
	lint: {
		ignorePatterns: [
			'.svelte-kit/**',
			'build/**',
			'coverage/**',
			'playwright-report/**',
			'test-results/**',
		],
		options: {
			typeAware: true,
			typeCheck: true,
		},
	},
});

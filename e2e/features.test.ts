import { expect, test } from '@playwright/test';

test('canonical machine-readable endpoints stay in sync with CV data', async ({
	request,
}) => {
	const [json_res, md_res, llms_res] = await Promise.all([
		request.get('/cv.json'),
		request.get('/cv.md'),
		request.get('/llms.txt'),
	]);

	expect(json_res.ok()).toBe(true);
	expect(md_res.ok()).toBe(true);
	expect(llms_res.ok()).toBe(true);

	expect(md_res.headers()['content-type']).toContain('text/markdown');
	expect(llms_res.headers()['content-type']).toContain('text/plain');

	const json = await json_res.json();
	const md = await md_res.text();
	const llms = await llms_res.text();

	expect(json.roles).toHaveLength(3);
	expect(json.case_studies).toHaveLength(3);
	expect(md).toContain('Svarness');
	expect(md).toContain('wiki0');
	expect(llms).toContain('document.modelContext.registerTool');
});

test('engineering deep dives render architecture diagrams and highlighted code', async ({
	page,
}) => {
	await page.goto('/work');
	await expect(
		page.getByRole('heading', { name: 'Engineering Deep Dives' }),
	).toBeVisible();

	await page
		.getByRole('link', {
			name: /Deterministic Guardrails & Zero-Dep Retrieval/,
		})
		.click();

	await expect(page).toHaveURL(
		'/work/deterministic-guardrails-and-retrieval',
	);
	await expect(page.locator('svg[role="img"]')).toBeVisible();
	const code_block = page.locator('pre.twinkleplop').first();
	await expect(code_block).toBeVisible();

	// Light mode uses Light Owl background (#FBFBFB)
	const light_bg = await code_block.evaluate(
		(el) => getComputedStyle(el).backgroundColor,
	);
	expect(light_bg).toBe('rgb(251, 251, 251)');

	// Switching to a dark theme switches Twinkleplop to Night Owl (#011627)
	await page.locator('[data-choose-theme]').click();
	await page.getByRole('option', { name: 'Dracula' }).click();
	const dark_bg = await code_block.evaluate(
		(el) => getComputedStyle(el).backgroundColor,
	);
	expect(dark_bg).toBe('rgb(1, 22, 39)');
});

test('open source dashboard displays live/snapshot stats and filters by category', async ({
	page,
}) => {
	await page.goto('/oss');
	await expect(
		page.getByRole('heading', { name: 'Open Source & AI Tooling' }),
	).toBeVisible();
	await expect(page.getByText('Tracked stars')).toBeVisible();
	await expect(page.getByText('npm / 30 days')).toBeVisible();
	await expect(
		page.getByRole('link', { name: 'Svarness', exact: true }),
	).toBeVisible();

	await page
		.getByRole('tab', { name: 'Svelte OSS', exact: true })
		.click();
	await expect(
		page.getByRole('link', { name: 'Svead', exact: true }),
	).toBeVisible();
	await expect(
		page.getByRole('link', { name: 'Svarness', exact: true }),
	).toHaveCount(0);
});

test('WebMCP registers read-only tools via document.modelContext when available', async ({
	page,
}) => {
	await page.addInitScript(() => {
		const tools: Array<{
			name: string;
			execute: (args: Record<string, unknown>) => Promise<{
				content: Array<{ type: string; text: string }>;
			}>;
		}> = [];
		(
			window as unknown as {
				__registered_webmcp_tools: typeof tools;
			}
		).__registered_webmcp_tools = tools;
		Object.defineProperty(document, 'modelContext', {
			configurable: true,
			value: {
				registerTool(tool: (typeof tools)[number]) {
					tools.push(tool);
				},
				unregisterTool(name: string) {
					const idx = tools.findIndex((t) => t.name === name);
					if (idx >= 0) tools.splice(idx, 1);
				},
			},
		});
	});

	await page.goto('/agent');
	await expect(
		page.getByText('Registered via document.modelContext'),
	).toBeVisible();

	const tool_names = await page.evaluate(() => {
		const tools = (
			window as unknown as {
				__registered_webmcp_tools: Array<{ name: string }>;
			}
		).__registered_webmcp_tools;
		return tools.map((t) => t.name);
	});

	expect(tool_names).toEqual([
		'search_cv',
		'get_experience',
		'get_projects',
		'get_case_study',
		'get_testimonials',
		'navigate_cv',
	]);

	const search_result = await page.evaluate(async () => {
		const tools = (
			window as unknown as {
				__registered_webmcp_tools: Array<{
					name: string;
					execute: (args: Record<string, unknown>) => Promise<{
						count: number;
						hits: Array<{ url: string }>;
					}>;
				}>;
			}
		).__registered_webmcp_tools;
		const search = tools.find((t) => t.name === 'search_cv');
		return await search?.execute({ query: 'SQLite FTS5' });
	});

	expect(search_result?.count).toBeGreaterThan(0);
	expect(
		search_result?.hits.some(
			(hit: { url: string }) => hit.url === 'https://wiki0.app',
		),
	).toBe(true);
	expect(
		search_result?.hits.some((hit: { url: string }) =>
			hit.url.includes('https://mecv.xyz/'),
		),
	).toBe(true);

	// Sliding tab indicator tracks active trigger on click
	const indicator = page.locator('[data-slot="tabs-indicator"]');
	await expect(indicator).toBeVisible();
	const before_style = await indicator.getAttribute('style');
	await page.getByRole('tab', { name: /Registration Code/ }).click();
	await expect
		.poll(() => indicator.getAttribute('style'))
		.not.toBe(before_style);
});

test('theme selector switches theme and dark class for syntax highlighting', async ({
	page,
}) => {
	await page.goto('/');
	await page.locator('[data-choose-theme]').click();
	await page.getByRole('option', { name: 'Dracula' }).click();

	await expect(page.locator('html')).toHaveAttribute(
		'data-theme',
		'dracula',
	);
	await expect(page.locator('html')).toHaveClass(/\bdark\b/);

	await page.emulateMedia({ media: 'print' });
	const print_colors = await page.evaluate(() => {
		const body_style = getComputedStyle(document.body);
		const paragraph = document.querySelector('article p');
		const p_style = paragraph ? getComputedStyle(paragraph) : null;
		return {
			bg: body_style.backgroundColor,
			color: body_style.color,
			p_color: p_style?.color ?? '',
		};
	});
	expect(print_colors.bg).toBe('rgb(255, 255, 255)');
	expect(print_colors.color).toBe('rgb(17, 17, 17)');
	expect(print_colors.p_color).toBe('rgb(17, 17, 17)');
});

test('CV section selector switches between current, early web, and analyst history', async ({
	page,
}) => {
	await page.goto('/');
	await page.locator('[data-cv-section]').click();
	await page.getByRole('option', { name: 'Early Web Dev' }).click();
	await expect(page).toHaveURL('/early-webdev-exp');
	await expect(page.getByText('Storyblok').first()).toBeVisible();

	await page.locator('[data-cv-section]').click();
	await page.getByRole('option', { name: 'Analyst Career' }).click();
	await expect(page).toHaveURL('/non-webdev-exp');
	await expect(page.getByText('VBA Developer').first()).toBeVisible();
});

test('mobile header stays single-line per nav item without overflowing or overlapping heading', async ({
	page,
}) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto('/');

	const metrics = await page.evaluate(() => {
		const header = document.querySelector('header')!;
		const h1 = document.querySelector('h1')!;
		const links = [...document.querySelectorAll('header nav a')];
		return {
			overflow_x:
				document.documentElement.scrollWidth >
				document.documentElement.clientWidth,
			header_bottom: header.getBoundingClientRect().bottom,
			h1_top: h1.getBoundingClientRect().top,
			max_link_height: Math.max(
				...links.map((el) => el.getBoundingClientRect().height),
			),
		};
	});

	expect(metrics.overflow_x).toBe(false);
	expect(metrics.max_link_height).toBeLessThan(40);
	expect(metrics.header_bottom).toBeLessThanOrEqual(metrics.h1_top);
});

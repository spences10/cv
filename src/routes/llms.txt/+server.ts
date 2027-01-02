import {
	author_name,
	site_description,
	site_url,
} from '#lib/config.js';
import { case_studies } from '#lib/data/case-studies.js';

export const GET = () => {
	const studies = case_studies
		.map(
			(study) =>
				`- [${study.title}](${site_url}/work/${study.slug}): ${study.subtitle}`,
		)
		.join('\n');

	const body = `# ${author_name}

> ${site_description}

## Canonical CV Formats

- [Full CV (HTML)](${site_url}/): printable CV with roles, projects, and references
- [Full CV (Markdown)](${site_url}/cv.md): complete canonical CV in Markdown with section links
- [Full CV (JSON)](${site_url}/cv.json): structured profile, roles, earlier career, projects, case studies, and testimonials
- [Agent & WebMCP Inspector](${site_url}/agent): client-side WebMCP tool definitions and live query playground

## Engineering Deep Dives

${studies}

## Live Open Source Telemetry

- [Open Source & AI Tooling](${site_url}/oss): live GitHub stars, forks, recent commits, and 30-day npm download stats across Svarness, MCP tools, wiki0, omnirecall, and SvelteKit packages

## Browser Agents (WebMCP)

This site progressively registers read-only WebMCP tools via \`document.modelContext.registerTool\` (with \`navigator.modelContext\` fallback): \`search_cv\`, \`get_experience\`, \`get_projects\`, \`get_case_study\`, \`get_testimonials\`, and \`navigate_cv\`.
`;

	return new Response(body, {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
			'Cache-Control': 'public, max-age=3600',
		},
	});
};

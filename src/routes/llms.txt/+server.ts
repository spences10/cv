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

- [Full CV (HTML)](${site_url}/): printable CV with roles, projects, skills, and testimonials
- [Full CV (Markdown)](${site_url}/cv.md): complete canonical CV in Markdown with section links
- [Full CV (JSON)](${site_url}/cv.json): structured profile, roles, projects, case studies, skills, and testimonials
- [Agent & WebMCP Inspector](${site_url}/agent): client-side WebMCP tool definitions and live query playground

## Engineering Deep Dives

${studies}

## Engineering Replay

- [TypeScript 7 Migration Replay](${site_url}/replay): sanitised session replay from spences10/cv showing recall, strict checks, Playwright failure diagnosis, and four atomic commits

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

import { site_url } from '#lib/config.js';
import { case_studies } from './case-studies.js';
import {
	earlier_experience,
	interests,
	profile,
	projects,
	roles,
	testimonials,
} from './cv.js';

export interface SearchDocument {
	id: string;
	kind: 'role' | 'project' | 'case-study' | 'testimonial';
	title: string;
	source: string;
	url: string;
	excerpt: string;
	tags: string[];
	body: string;
}

export interface SearchHit {
	id: string;
	kind: SearchDocument['kind'];
	title: string;
	source: string;
	url: string;
	excerpt: string;
	matched_terms: string[];
	score: number;
}

const STOPWORDS = new Set([
	'a',
	'about',
	'across',
	'after',
	'all',
	'an',
	'and',
	'any',
	'are',
	'as',
	'at',
	'be',
	'been',
	'being',
	'but',
	'by',
	'can',
	'could',
	'did',
	'do',
	'does',
	'for',
	'from',
	'had',
	'has',
	'have',
	'how',
	'in',
	'into',
	'is',
	'it',
	'its',
	'me',
	'more',
	'my',
	'of',
	'on',
	'or',
	'our',
	'over',
	'scott',
	'should',
	'some',
	'that',
	'the',
	'their',
	'them',
	'there',
	'these',
	'they',
	'this',
	'to',
	'up',
	'was',
	'we',
	'were',
	'what',
	'when',
	'where',
	'which',
	'who',
	'why',
	'will',
	'with',
	'would',
	'you',
	'your',
]);

const SYNONYMS: Record<string, string[]> = {
	ai: ['llm', 'agent', 'agents', 'claude', 'bedrock'],
	llm: ['ai', 'claude', 'bedrock', 'agent'],
	agent: ['agents', 'agentic', 'harness', 'orchestration'],
	agents: ['agent', 'agentic', 'harness', 'orchestration'],
	agentic: ['agent', 'agents', 'harness', 'guardrails'],
	ts: ['typescript'],
	typescript: ['ts'],
	js: ['javascript'],
	postgres: ['postgresql', 'rds'],
	postgresql: ['postgres', 'rds'],
	k8s: ['kubernetes'],
	kubernetes: ['k8s'],
	ci: ['ci/cd', 'actions', 'pipeline'],
	docs: ['documentation', 'wiki0', 'fts5', 'retrieval'],
	rag: ['retrieval', 'fts5', 'sqlite', 'search'],
	lead: ['leadership', 'led', 'team', 'management'],
	leadership: ['lead', 'led', 'team', 'teams'],
	observability: ['telemetry', 'langfuse', 'opentelemetry', 'traces'],
	telemetry: ['observability', 'langfuse', 'opentelemetry', 'traces'],
	testing: ['playwright', 'vitest', 'evals', 'sveltest'],
};

function tokenize(text: string): string[] {
	return text
		.toLowerCase()
		.replace(/[^\p{L}\d+#/-]+/gu, ' ')
		.split(/\s+/)
		.map((token) => token.replace(/^[-/]+|[-/]+$/g, ''))
		.filter((token) => token.length >= 2 && !STOPWORDS.has(token));
}

function build_corpus(): SearchDocument[] {
	const docs: SearchDocument[] = [];

	for (const role of roles) {
		docs.push({
			id: `role:${role.id}`,
			kind: 'role',
			title: `${role.position} — ${role.company}`,
			source: role.company,
			url: `${site_url}/#${role.id}`,
			excerpt: role.summary[0],
			tags: role.tags,
			body: [
				...role.summary,
				...role.highlights,
				...role.metrics,
			].join(' '),
		});
	}

	for (const past of earlier_experience) {
		docs.push({
			id: `role:${past.id}`,
			kind: 'role',
			title: `${past.title} (${past.period})`,
			source: 'Earlier Experience',
			url: `${site_url}${past.path}`,
			excerpt: past.summary,
			tags: [...past.tags],
			body: past.summary,
		});
	}

	for (const project of projects) {
		docs.push({
			id: `project:${project.id}`,
			kind: 'project',
			title: project.name,
			source: 'Open Source / Projects',
			url: project.url,
			excerpt: project.summary,
			tags: project.tags,
			body: project.summary,
		});
	}

	for (const study of case_studies) {
		docs.push({
			id: `case-study:${study.slug}`,
			kind: 'case-study',
			title: study.title,
			source: study.context,
			url: `${site_url}/work/${study.slug}`,
			excerpt: study.subtitle,
			tags: study.tags,
			body: `${study.subtitle} ${study.markdown}`,
		});
	}

	for (const t of testimonials) {
		docs.push({
			id: `testimonial:${t.id}`,
			kind: 'testimonial',
			title: `${t.name} (${t.title})`,
			source: t.relationship,
			url: `${site_url}/#testimonials`,
			excerpt: t.paragraphs[0],
			tags: ['reference', 'testimonial', 'manager'],
			body: t.paragraphs.join(' '),
		});
	}

	return docs;
}

const corpus = build_corpus();
const indexed = corpus.map((doc) => {
	const title_tokens = new Set(tokenize(doc.title));
	const tag_tokens = new Set(doc.tags.flatMap(tokenize));
	const body_tokens = tokenize(doc.body);
	const freq = new Map<string, number>();
	for (const token of body_tokens) {
		freq.set(token, (freq.get(token) ?? 0) + 1);
	}
	return {
		doc,
		title_tokens,
		tag_tokens,
		freq,
		length: Math.max(body_tokens.length, 1),
	};
});

const avg_doc_length =
	indexed.reduce((sum, entry) => sum + entry.length, 0) /
	Math.max(indexed.length, 1);

const doc_freq = new Map<string, number>();
for (const entry of indexed) {
	const seen = new Set([
		...entry.title_tokens,
		...entry.tag_tokens,
		...entry.freq.keys(),
	]);
	for (const token of seen) {
		doc_freq.set(token, (doc_freq.get(token) ?? 0) + 1);
	}
}

function idf(term: string) {
	const df = doc_freq.get(term) ?? 0;
	return Math.log(1 + (indexed.length - df + 0.5) / (df + 0.5));
}

export function search_cv(query: string, limit = 6): SearchHit[] {
	const raw_terms = [...new Set(tokenize(query))];
	if (raw_terms.length === 0) return [];

	const k1 = 1.4;
	const b = 0.75;
	const hits: SearchHit[] = [];

	for (const entry of indexed) {
		let score = 0;
		const matched = new Set<string>();

		for (const term of raw_terms) {
			const candidates = [term, ...(SYNONYMS[term] ?? [])];
			let best_term_score = 0;

			for (let i = 0; i < candidates.length; i++) {
				const candidate = candidates[i];
				const weight = i === 0 ? 1 : 0.45;
				const term_idf = idf(candidate);
				let local = 0;

				if (entry.title_tokens.has(candidate)) {
					local += 4.5 * term_idf;
				}
				if (entry.tag_tokens.has(candidate)) {
					local += 3.2 * term_idf;
				}
				const tf = entry.freq.get(candidate) ?? 0;
				if (tf > 0) {
					const norm =
						(tf * (k1 + 1)) /
						(tf + k1 * (1 - b + (b * entry.length) / avg_doc_length));
					local += norm * term_idf;
				}

				const weighted = local * weight;
				if (weighted > best_term_score) {
					best_term_score = weighted;
				}
			}

			if (best_term_score > 0) {
				score += best_term_score;
				matched.add(term);
			}
		}

		if (score > 0) {
			hits.push({
				id: entry.doc.id,
				kind: entry.doc.kind,
				title: entry.doc.title,
				source: entry.doc.source,
				url: entry.doc.url,
				excerpt: entry.doc.excerpt,
				matched_terms: [...matched],
				score: Number(score.toFixed(2)),
			});
		}
	}

	return hits.sort((a, b) => b.score - a.score).slice(0, limit);
}

export function render_cv_markdown(): string {
	const sections: string[] = [
		`# ${profile.name}`,
		`> ${profile.label}`,
		`${profile.headline}\n\n- **Location:** ${profile.location}\n- **Email:** ${profile.email}\n- **GitHub:** https://github.com/${profile.github}\n- **Website:** https://${profile.website}`,
		'## Experience',
		...roles.map((role) =>
			[
				`### ${role.position} — ${role.company}`,
				`_${role.start_date} to ${role.end_date ?? 'Present'}_ · [Section link](${site_url}/#${role.id})`,
				...role.summary,
				...role.highlights.map((h) => `- ${h}`),
			].join('\n\n'),
		),
		'## Earlier Experience',
		...earlier_experience.map(
			(past) =>
				`- **[${past.title} (${past.period})](${site_url}${past.path})**: ${past.summary}`,
		),
		'## Projects',
		...projects.map(
			(project) =>
				`- **[${project.name}](${project.url})**: ${project.summary}`,
		),
		'## Engineering Deep Dives',
		...case_studies.map(
			(study) =>
				`- **[${study.title}](${site_url}/work/${study.slug})** (${study.context}): ${study.subtitle}`,
		),
		'## Testimonials',
		...testimonials.map(
			(t) =>
				`### ${t.name} — ${t.title} (${t.date})\n\n${t.paragraphs.join('\n\n')}`,
		),
		'## Interests',
		interests.map((item) => `- ${item}`).join('\n'),
	];

	return sections.join('\n\n') + '\n';
}

export function render_cv_json() {
	return {
		profile,
		roles: roles.map((role) => ({
			...role,
			url: `${site_url}/#${role.id}`,
			case_study_url: role.case_study_slug
				? `${site_url}/work/${role.case_study_slug}`
				: undefined,
		})),
		earlier_experience: earlier_experience.map((past) => ({
			...past,
			url: `${site_url}${past.path}`,
		})),
		projects,
		case_studies: case_studies.map(
			({
				slug,
				title,
				subtitle,
				context,
				period,
				outcomes,
				tags,
			}) => ({
				slug,
				title,
				subtitle,
				context,
				period,
				outcomes,
				tags,
				url: `${site_url}/work/${slug}`,
			}),
		),
		testimonials,
		interests,
		endpoints: {
			html: `${site_url}/`,
			markdown: `${site_url}/cv.md`,
			json: `${site_url}/cv.json`,
			llms: `${site_url}/llms.txt`,
			open_source_dashboard: `${site_url}/oss`,
			agent_inspector: `${site_url}/agent`,
		},
	};
}

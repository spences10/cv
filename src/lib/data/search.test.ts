import { describe, expect, it } from 'vitest';
import {
	render_cv_json,
	render_cv_markdown,
	search_cv,
} from './search.js';

describe('canonical CV search & serializers', () => {
	it('ranks relevant experience and case studies for AI runtime queries', () => {
		const hits = search_cv('AWS ECS Claude telemetry');
		expect(hits.length).toBeGreaterThan(0);
		expect(hits[0].url).toContain('https://mecv.xyz/');
		expect(
			hits.some((hit) =>
				hit.id.includes('production-ai-agent-runtime'),
			),
		).toBe(true);
	});

	it('returns empty results for undocumented skills without fabricating claims', () => {
		const hits = search_cv('Kubernetes Helm Istio');
		expect(hits).toEqual([]);
	});

	it('renders consistent canonical JSON and Markdown from one source', () => {
		const json = render_cv_json();
		const md = render_cv_markdown();

		expect(json.roles).toHaveLength(4);
		expect(json.case_studies).toHaveLength(3);
		expect(md).toContain('# Scott Spence');
		expect(md).toContain('Svarness');
		expect(md).toContain('40%');
	});
});

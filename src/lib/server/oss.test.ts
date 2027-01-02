import { describe, expect, it } from 'vitest';
import { build_oss_dashboard, TRACKED_REPOS } from './oss.js';

describe('OSS dashboard aggregator', () => {
	it('merges live GitHub and npm telemetry over fallback defaults', () => {
		const data = build_oss_dashboard(
			[
				{
					name: 'svarness',
					fork: false,
					stargazers_count: 99,
					forks_count: 12,
					language: 'TypeScript',
					pushed_at: '2027-01-02T10:00:00Z',
				},
				{
					name: 'mcp-omnisearch',
					fork: false,
					stargazers_count: 400,
					forks_count: 50,
					language: 'TypeScript',
					pushed_at: '2027-01-01T10:00:00Z',
				},
			],
			new Map([
				['svarness', 8500],
				['svead', 7000],
			]),
			'live',
		);

		expect(data.source).toBe('live');
		expect(data.repos).toHaveLength(TRACKED_REPOS.length);

		const svarness = data.repos.find((r) => r.repo === 'svarness');
		expect(svarness?.stars).toBe(99);
		expect(svarness?.monthly_downloads).toBe(8500);
		expect(data.totals.mcp_repos).toBe(1);
		expect(data.totals.mcp_stars).toBe(400);
	});

	it('falls back cleanly to snapshot data when upstream APIs are unavailable', () => {
		const data = build_oss_dashboard([], new Map(), 'snapshot');

		expect(data.source).toBe('snapshot');
		expect(data.totals.stars).toBeGreaterThan(1000);
		expect(data.totals.monthly_downloads).toBeGreaterThan(10000);
		expect(data.totals.mcp_stars).toBeGreaterThan(1000);
	});
});

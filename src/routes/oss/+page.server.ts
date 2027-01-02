import { get_oss_dashboard } from '#lib/server/oss.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ fetch, setHeaders }) => {
	setHeaders({
		'cache-control':
			'public, max-age=300, stale-while-revalidate=3600',
	});
	const dashboard = await get_oss_dashboard(fetch);
	return { dashboard };
};

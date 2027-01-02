import { render_cv_json } from '#lib/data/search.js';

export const GET = () =>
	Response.json(render_cv_json(), {
		headers: {
			'Cache-Control': 'public, max-age=3600',
		},
	});

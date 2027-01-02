import { error } from '@sveltejs/kit';
import { get_case_study } from '#lib/data/case-studies.js';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
	const study = get_case_study(params.slug);
	if (!study) {
		error(404, 'Case study not found');
	}
	return { study };
};

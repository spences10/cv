import type { Handle } from '@sveltejs/kit/hooks';
import {
	default_theme,
	is_dark_theme,
	themes,
} from '#lib/themes/index.js';

export const handle: Handle = async ({ event, resolve }) => {
	const cookie_theme = event.cookies.get('theme');
	const theme =
		cookie_theme && themes.includes(cookie_theme)
			? cookie_theme
			: default_theme;
	const dark_class = is_dark_theme(theme) ? ' class="dark"' : '';

	return await resolve(event, {
		transformPageChunk: ({ html }) =>
			html.replace(
				'data-theme=""',
				`data-theme="${theme}"${dark_class}`,
			),
	});
};

export interface ThemeMeta {
	id: string;
	label: string;
	scheme: 'light' | 'dark';
}

export const theme_list: readonly ThemeMeta[] = [
	{ id: 'light', label: 'Light', scheme: 'light' },
	{ id: 'corporate', label: 'Corporate', scheme: 'light' },
	{ id: 'dark', label: 'Dark', scheme: 'dark' },
	{ id: 'night', label: 'Night', scheme: 'dark' },
	{ id: 'dracula', label: 'Dracula', scheme: 'dark' },
	{ id: 'forest', label: 'Forest', scheme: 'dark' },
] as const;

export const themes = theme_list.map((t) => t.id);

export const default_theme = 'light';

export function is_dark_theme(theme: string | null | undefined) {
	return theme_list.find((t) => t.id === theme)?.scheme === 'dark';
}

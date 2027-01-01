// Vite+ doesn't run the Svelte content mapper. Only its type check
// needs this declaration; svelte-check reads the component props.
declare module '*.svelte' {
	import type { Component } from 'svelte';
	const component: Component;
	export default component;
}

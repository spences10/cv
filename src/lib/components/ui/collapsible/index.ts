import { Collapsible as CollapsiblePrimitive } from 'bits-ui';
import Root from './collapsible.svelte';

const Trigger = CollapsiblePrimitive.Trigger;
const Content = CollapsiblePrimitive.Content;

export {
	Content,
	Root,
	Trigger,
	Root as Collapsible,
	Content as CollapsibleContent,
	Trigger as CollapsibleTrigger,
};

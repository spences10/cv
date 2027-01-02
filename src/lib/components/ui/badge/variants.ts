import { type VariantProps, tv } from 'tailwind-variants';

export const badgeVariants = tv({
	base: 'inline-flex w-fit shrink-0 items-center justify-center gap-1 rounded-md border px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-colors [&>svg]:pointer-events-none [&>svg]:size-3',
	variants: {
		variant: {
			default:
				'border-transparent bg-primary text-primary-foreground',
			secondary:
				'border-transparent bg-secondary text-secondary-foreground',
			outline: 'border-border bg-transparent text-foreground',
			muted: 'border-border/70 bg-muted text-muted-foreground',
			destructive:
				'border-transparent bg-destructive text-destructive-foreground',
		},
	},
	defaultVariants: {
		variant: 'secondary',
	},
});

export type BadgeVariant = VariantProps<
	typeof badgeVariants
>['variant'];

import type { ButtonHTMLAttributes } from 'react';
import { FOCUS_CLASS } from './focusClass.js';
import { joinClasses } from './joinClasses.js';

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: ButtonVariant;
}

const BUTTON_CLASS =
	'[:where(&)]:inline-flex min-h-8 cursor-pointer items-center justify-center gap-1.5 rounded-md border px-3 py-1 text-sm font-medium transition-colors enabled:active:translate-y-px disabled:cursor-not-allowed disabled:opacity-50';

const VARIANT_CLASS: Record<ButtonVariant, string> = {
	primary:
		'bg-accent text-accent-foreground border-accent enabled:hover:bg-accent-hover enabled:hover:border-accent-hover',
	secondary: 'bg-surface text-foreground border-faint enabled:hover:bg-raised enabled:hover:border-muted',
	danger:
		'bg-surface text-danger border-border enabled:hover:bg-danger enabled:hover:text-surface enabled:hover:border-danger',
	ghost: 'bg-transparent text-muted border-transparent enabled:hover:bg-raised enabled:hover:text-foreground',
};

export const Button = ({ variant = 'secondary', className, type = 'button', ...rest }: ButtonProps) => (
	<button {...rest} type={type} className={joinClasses(BUTTON_CLASS, FOCUS_CLASS, VARIANT_CLASS[variant], className)} />
);

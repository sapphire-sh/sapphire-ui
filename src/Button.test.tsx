import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { Button } from './Button.js';

afterEach(cleanup);

describe('Button', () => {
	it('renders the secondary variant when no variant is given', () => {
		render(<Button>Save</Button>);
		expect(screen.getByRole('button', { name: 'Save' }).className).toBe(
			'[:where(&)]:inline-flex min-h-8 cursor-pointer items-center justify-center gap-1.5 rounded-md border px-3 py-1 text-sm font-medium transition-colors enabled:active:translate-y-px disabled:cursor-not-allowed disabled:opacity-50 outline-offset-2 focus-visible:outline-2 focus-visible:outline-accent bg-surface text-foreground border-faint enabled:hover:bg-raised enabled:hover:border-muted',
		);
	});

	it('fills the danger variant with the danger color on hover', () => {
		render(<Button variant="danger">Delete</Button>);
		expect(screen.getByRole('button', { name: 'Delete' }).className).toBe(
			'[:where(&)]:inline-flex min-h-8 cursor-pointer items-center justify-center gap-1.5 rounded-md border px-3 py-1 text-sm font-medium transition-colors enabled:active:translate-y-px disabled:cursor-not-allowed disabled:opacity-50 outline-offset-2 focus-visible:outline-2 focus-visible:outline-accent bg-surface text-danger border-border enabled:hover:bg-danger enabled:hover:text-surface enabled:hover:border-danger',
		);
	});

	it('appends className after the variant classes', () => {
		render(<Button className="w-full">Save</Button>);
		expect(screen.getByRole('button', { name: 'Save' }).className).toBe(
			'[:where(&)]:inline-flex min-h-8 cursor-pointer items-center justify-center gap-1.5 rounded-md border px-3 py-1 text-sm font-medium transition-colors enabled:active:translate-y-px disabled:cursor-not-allowed disabled:opacity-50 outline-offset-2 focus-visible:outline-2 focus-visible:outline-accent bg-surface text-foreground border-faint enabled:hover:bg-raised enabled:hover:border-muted w-full',
		);
	});
});

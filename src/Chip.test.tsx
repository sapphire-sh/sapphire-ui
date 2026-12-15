import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Chip } from './Chip.js';

afterEach(cleanup);

describe('Chip', () => {
	it('reflects pressed in aria-pressed', () => {
		render(
			<>
				<Chip pressed onClick={vi.fn()}>
					Open
				</Chip>
				<Chip pressed={false} onClick={vi.fn()}>
					Closed
				</Chip>
			</>,
		);
		expect(screen.getByRole('button', { name: 'Open' }).getAttribute('aria-pressed')).toBe('true');
		expect(screen.getByRole('button', { name: 'Closed' }).getAttribute('aria-pressed')).toBe('false');
	});

	it('calls onClick when clicked', () => {
		const onClick = vi.fn();
		render(
			<Chip pressed={false} onClick={onClick}>
				Open
			</Chip>,
		);
		fireEvent.click(screen.getByRole('button', { name: 'Open' }));
		expect(onClick).toHaveBeenCalledTimes(1);
	});

	it('joins the pressed or idle class onto the chip class', () => {
		render(
			<>
				<Chip pressed onClick={vi.fn()}>
					Open
				</Chip>
				<Chip pressed={false} onClick={vi.fn()}>
					Closed
				</Chip>
			</>,
		);
		expect(screen.getByRole('button', { name: 'Open' }).className).toBe(
			'min-h-7 cursor-pointer rounded-full border px-3 text-[0.8125rem] transition-colors outline-offset-2 focus-visible:outline-2 focus-visible:outline-accent bg-accent-soft text-accent-ink border-transparent font-medium',
		);
		expect(screen.getByRole('button', { name: 'Closed' }).className).toBe(
			'min-h-7 cursor-pointer rounded-full border px-3 text-[0.8125rem] transition-colors outline-offset-2 focus-visible:outline-2 focus-visible:outline-accent bg-transparent text-muted border-border hover:text-foreground hover:border-faint',
		);
	});
});

import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Modal } from './Modal.js';

const showModal = vi.fn();
const close = vi.fn();

beforeEach(() => {
	HTMLDialogElement.prototype.showModal = showModal;
	HTMLDialogElement.prototype.close = close;
});

afterEach(cleanup);

describe('Modal', () => {
	it('opens the dialog with showModal when open becomes true', () => {
		const { rerender } = render(
			<Modal open={false} onClose={vi.fn()} title="Settings">
				body
			</Modal>,
		);
		expect(showModal).toHaveBeenCalledTimes(0);
		rerender(
			<Modal open onClose={vi.fn()} title="Settings">
				body
			</Modal>,
		);
		expect(showModal).toHaveBeenCalledTimes(1);
	});

	it('calls onClose when Escape closes the dialog', () => {
		const onClose = vi.fn();
		render(
			<Modal open onClose={onClose} title="Settings">
				body
			</Modal>,
		);
		fireEvent(screen.getByRole('dialog', { hidden: true }), new Event('cancel', { cancelable: true }));
		expect(onClose).toHaveBeenCalledTimes(1);
	});

	it('calls onClose when the dialog closes while open', () => {
		const onClose = vi.fn();
		render(
			<Modal open onClose={onClose} title="Settings">
				body
			</Modal>,
		);
		fireEvent(screen.getByRole('dialog', { hidden: true }), new Event('close'));
		expect(onClose).toHaveBeenCalledTimes(1);
	});

	it('skips onClose when the dialog closes after open becomes false', () => {
		const onClose = vi.fn();
		const { rerender } = render(
			<Modal open onClose={onClose} title="Settings">
				body
			</Modal>,
		);
		rerender(
			<Modal open={false} onClose={onClose} title="Settings">
				body
			</Modal>,
		);
		fireEvent(screen.getByRole('dialog', { hidden: true }), new Event('close'));
		expect(onClose).toHaveBeenCalledTimes(0);
	});

	it('centers the dialog over a black backdrop', () => {
		render(
			<Modal open onClose={vi.fn()} title="Settings">
				body
			</Modal>,
		);
		expect(screen.getByRole('dialog', { hidden: true }).className).toBe(
			'm-auto min-w-[min(20rem,calc(100%-2rem))] rounded-xl p-0 transition-[opacity,translate] duration-200 backdrop:bg-black/50 starting:open:opacity-0 motion-safe:starting:open:translate-y-2 border border-border bg-surface text-foreground shadow-[0_16px_40px_-12px_oklch(0.15_0.03_258/0.45)]',
		);
	});

	it('labels the dialog with its title', () => {
		render(
			<Modal open onClose={vi.fn()} title="Settings">
				body
			</Modal>,
		);
		const heading = screen.getByRole('heading', { hidden: true, name: 'Settings' });
		expect(screen.getByRole('dialog', { hidden: true }).getAttribute('aria-labelledby')).toBe(heading.id);
	});
});

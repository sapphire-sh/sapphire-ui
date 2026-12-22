import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Modal } from './Modal.js';

const showModal = vi.fn(function (this: HTMLDialogElement) {
	this.open = true;
});
const close = vi.fn(function (this: HTMLDialogElement) {
	this.open = false;
	this.dispatchEvent(new Event('close'));
});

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
		const dialog = screen.getByRole<HTMLDialogElement>('dialog', { hidden: true });
		act(() => {
			dialog.close();
		});
		expect(onClose).toHaveBeenCalledTimes(1);
	});

	it('reopens the dialog when it closes while open stays true', () => {
		render(
			<Modal open onClose={vi.fn()} title="Settings">
				body
			</Modal>,
		);
		const dialog = screen.getByRole<HTMLDialogElement>('dialog', { hidden: true });
		act(() => {
			dialog.close();
		});
		expect(showModal).toHaveBeenCalledTimes(2);
		expect(dialog.open).toBe(true);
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
		expect(screen.getByRole<HTMLDialogElement>('dialog', { hidden: true }).open).toBe(false);
		expect(onClose).toHaveBeenCalledTimes(0);
	});

	it('skips onClose when a close event arrives after the dialog reopened', () => {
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
		rerender(
			<Modal open onClose={onClose} title="Settings">
				body
			</Modal>,
		);
		fireEvent(screen.getByRole('dialog', { hidden: true }), new Event('close'));
		expect(showModal).toHaveBeenCalledTimes(2);
		expect(onClose).toHaveBeenCalledTimes(0);
	});

	it.each(['cancel', 'close'])('ignores the %s event of a dialog nested in its children', (type) => {
		const onClose = vi.fn();
		render(
			<Modal open onClose={onClose} title="Settings">
				<dialog />
			</Modal>,
		);
		const [dialog, nestedDialog] = screen.getAllByRole('dialog', { hidden: true });
		fireEvent(nestedDialog, new Event(type));
		expect(onClose).toHaveBeenCalledTimes(0);
		fireEvent(dialog, new Event('cancel'));
		expect(onClose).toHaveBeenCalledTimes(1);
	});

	it('calls onClose only when the press starts on the backdrop', () => {
		const onClose = vi.fn();
		render(
			<Modal open onClose={onClose} title="Settings">
				body
			</Modal>,
		);
		const dialog = screen.getByRole('dialog', { hidden: true });
		fireEvent.mouseDown(screen.getByText('body'));
		fireEvent.click(dialog);
		expect(onClose).toHaveBeenCalledTimes(0);
		fireEvent.mouseDown(dialog);
		fireEvent.click(dialog);
		expect(onClose).toHaveBeenCalledTimes(1);
	});

	it('calls onClose when the close button is clicked', () => {
		const onClose = vi.fn();
		render(
			<Modal open onClose={onClose} title="Settings">
				body
			</Modal>,
		);
		fireEvent.click(screen.getByRole('button', { hidden: true, name: 'Close' }));
		expect(onClose).toHaveBeenCalledTimes(1);
	});

	it('names the close button with closeLabel', () => {
		render(
			<Modal open onClose={vi.fn()} title="Settings" closeLabel="닫기">
				body
			</Modal>,
		);
		expect(screen.getByRole('button', { hidden: true }).getAttribute('aria-label')).toBe('닫기');
	});

	it('places the close button after its children', () => {
		render(
			<Modal open onClose={vi.fn()} title="Settings">
				<button type="button">Save</button>
			</Modal>,
		);
		const buttons = screen.getAllByRole('button', { hidden: true });
		expect(buttons.map((button) => button.getAttribute('aria-label') ?? button.textContent)).toEqual(['Save', 'Close']);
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

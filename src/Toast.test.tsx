import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { Activity, useEffect } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { ToastTone } from './Toast.js';
import { ToastProvider, useToast } from './Toast.js';

interface ShowButtonProps {
	tone?: ToastTone;
}

const ShowButton = ({ tone = 'success' }: ShowButtonProps) => {
	const { show } = useToast();
	return (
		<button
			type="button"
			onClick={() => {
				show({ message: 'Saved', tone });
			}}
		>
			show
		</button>
	);
};

const ShowOnMount = () => {
	const { show } = useToast();
	useEffect(() => {
		show({ message: 'Saved', tone: 'success' });
	}, [show]);
	return null;
};

beforeEach(() => {
	vi.useFakeTimers();
});

afterEach(() => {
	cleanup();
	vi.useRealTimers();
});

describe('Toast', () => {
	it('shows a toast in the status region', () => {
		render(
			<ToastProvider>
				<ShowButton />
			</ToastProvider>,
		);
		fireEvent.click(screen.getByRole('button', { name: 'show' }));
		expect(screen.getByRole('status').textContent).toBe('Saved');
	});

	it.each<[ToastTone, string]>([
		['success', 'lucide-circle-check'],
		['error', 'lucide-circle-alert'],
	])('draws the %s tone as the %s icon', (tone, iconClass) => {
		render(
			<ToastProvider>
				<ShowButton tone={tone} />
			</ToastProvider>,
		);
		fireEvent.click(screen.getByRole('button', { name: 'show' }));
		expect(screen.getByRole('status').querySelectorAll(`svg.${iconClass}`)).toHaveLength(1);
	});

	it('removes a toast after 3500ms', () => {
		render(
			<ToastProvider>
				<ShowButton />
			</ToastProvider>,
		);
		fireEvent.click(screen.getByRole('button', { name: 'show' }));
		act(() => {
			vi.advanceTimersByTime(3499);
		});
		expect(screen.getByRole('status').textContent).toBe('Saved');
		act(() => {
			vi.advanceTimersByTime(1);
		});
		expect(screen.getByRole('status').textContent).toBe('');
	});

	it('clears pending toast timers when the provider unmounts', () => {
		const { unmount } = render(
			<ToastProvider>
				<ShowButton />
			</ToastProvider>,
		);
		fireEvent.click(screen.getByRole('button', { name: 'show' }));
		expect(vi.getTimerCount()).toBe(1);
		unmount();
		expect(vi.getTimerCount()).toBe(0);
	});

	it('removes a toast shown before its provider was hidden and shown again', () => {
		const providerIn = (mode: 'hidden' | 'visible') => (
			<Activity mode={mode}>
				<ToastProvider>
					<ShowOnMount />
				</ToastProvider>
			</Activity>
		);
		const { rerender } = render(providerIn('visible'));
		rerender(providerIn('hidden'));
		rerender(providerIn('visible'));
		expect(screen.getByRole('status').textContent).toBe('SavedSaved');
		act(() => {
			vi.advanceTimersByTime(3500);
		});
		expect(screen.getByRole('status').textContent).toBe('');
	});
});

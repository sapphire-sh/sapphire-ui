import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ThemeToggle } from './ThemeToggle.js';

beforeEach(() => {
	vi.stubGlobal(
		'matchMedia',
		vi.fn(() => ({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() })),
	);
});

afterEach(() => {
	cleanup();
	localStorage.clear();
	delete document.documentElement.dataset.theme;
});

describe('ThemeToggle', () => {
	it('sets data-theme to dark when pressed in the light scheme', () => {
		render(<ThemeToggle />);
		fireEvent.click(screen.getByRole('button', { name: 'Dark mode' }));
		expect(document.documentElement.dataset.theme).toBe('dark');
	});

	it('follows the system scheme again when pressed twice', () => {
		render(<ThemeToggle />);
		const button = screen.getByRole('button', { name: 'Dark mode' });
		fireEvent.click(button);
		fireEvent.click(button);
		expect([document.documentElement.dataset.theme, localStorage.getItem('theme')]).toEqual([undefined, null]);
	});

	it('stores the pressed scheme', () => {
		render(<ThemeToggle />);
		fireEvent.click(screen.getByRole('button', { name: 'Dark mode' }));
		expect(localStorage.getItem('theme')).toBe('dark');
	});

	it('reflects the dark scheme in aria-pressed', async () => {
		render(<ThemeToggle />);
		const button = screen.getByRole('button', { name: 'Dark mode' });
		expect(button.getAttribute('aria-pressed')).toBe('false');
		fireEvent.click(button);
		await act(async () => {
			await Promise.resolve();
		});
		expect(button.getAttribute('aria-pressed')).toBe('true');
	});

	it('reads the pressed scheme from data-theme on mount', () => {
		document.documentElement.dataset.theme = 'dark';
		render(<ThemeToggle />);
		expect(screen.getByRole('button', { name: 'Dark mode' }).getAttribute('aria-pressed')).toBe('true');
	});

	it('keeps two toggles on the same scheme', async () => {
		render(
			<>
				<ThemeToggle />
				<ThemeToggle />
			</>,
		);
		const buttons = screen.getAllByRole('button', { name: 'Dark mode' });
		const [button] = buttons;
		fireEvent.click(button);
		await act(async () => {
			await Promise.resolve();
		});
		expect(buttons.map((toggle) => toggle.getAttribute('aria-pressed'))).toEqual(['true', 'true']);
	});

	it('hydrates without a recoverable error when data-theme is set before hydration', () => {
		const container = document.createElement('div');
		container.innerHTML = renderToString(<ThemeToggle />);
		document.body.append(container);
		document.documentElement.dataset.theme = 'dark';
		const onRecoverableError = vi.fn();
		render(<ThemeToggle />, { container, hydrate: true, onRecoverableError });
		expect(onRecoverableError).toHaveBeenCalledTimes(0);
		expect(screen.getByRole('button', { name: 'Dark mode' }).getAttribute('aria-pressed')).toBe('true');
	});

	it('sets data-theme to light when pressed in the dark system scheme', () => {
		vi.stubGlobal(
			'matchMedia',
			vi.fn(() => ({ matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() })),
		);
		render(<ThemeToggle />);
		fireEvent.click(screen.getByRole('button', { name: 'Dark mode' }));
		expect(document.documentElement.dataset.theme).toBe('light');
	});

	it('names the button with label', () => {
		render(<ThemeToggle label="Night mode" />);
		expect(screen.getByRole('button').getAttribute('aria-label')).toBe('Night mode');
	});

	it('sets data-theme when localStorage throws', () => {
		const storage = vi.spyOn(window, 'localStorage', 'get').mockImplementation(() => {
			throw new DOMException('denied', 'SecurityError');
		});
		render(<ThemeToggle />);
		fireEvent.click(screen.getByRole('button', { name: 'Dark mode' }));
		storage.mockRestore();
		expect(document.documentElement.dataset.theme).toBe('dark');
	});
});

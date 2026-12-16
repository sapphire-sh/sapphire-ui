'use client';

import Moon from 'lucide-react/icons/moon';
import Sun from 'lucide-react/icons/sun';
import { useSyncExternalStore } from 'react';
import { Button } from './Button.js';
import { THEME_STORAGE_KEY } from './themeScript.js';

export type ColorScheme = 'light' | 'dark';

export interface ThemeToggleProps {
	label?: string;
}

const DARK_QUERY = '(prefers-color-scheme: dark)';

const subscribe = (onChange: () => void) => {
	const query = window.matchMedia(DARK_QUERY);
	const observer = new MutationObserver(onChange);
	query.addEventListener('change', onChange);
	observer.observe(document.documentElement, { attributeFilter: ['data-theme'] });
	return () => {
		query.removeEventListener('change', onChange);
		observer.disconnect();
	};
};

const readSystemScheme = (): ColorScheme => (window.matchMedia(DARK_QUERY).matches ? 'dark' : 'light');

const getSnapshot = (): ColorScheme => {
	const { theme } = document.documentElement.dataset;
	return theme === 'light' || theme === 'dark' ? theme : readSystemScheme();
};

const getServerSnapshot = (): ColorScheme => 'light';

const storeScheme = (scheme: ColorScheme | null) => {
	try {
		if (scheme === null) {
			localStorage.removeItem(THEME_STORAGE_KEY);
		} else {
			localStorage.setItem(THEME_STORAGE_KEY, scheme);
		}
	} catch {
		// Reading localStorage throws where the browser blocks site data.
	}
};

const toggleScheme = () => {
	const next = getSnapshot() === 'dark' ? 'light' : 'dark';
	if (next === readSystemScheme()) {
		delete document.documentElement.dataset.theme;
		storeScheme(null);
	} else {
		document.documentElement.dataset.theme = next;
		storeScheme(next);
	}
};

export const ThemeToggle = ({ label = 'Dark mode' }: ThemeToggleProps) => {
	const scheme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
	const Icon = scheme === 'dark' ? Sun : Moon;

	return (
		<Button
			variant="ghost"
			className="w-8 px-0!"
			aria-label={label}
			aria-pressed={scheme === 'dark'}
			onClick={toggleScheme}
		>
			<Icon aria-hidden className="size-4" />
		</Button>
	);
};

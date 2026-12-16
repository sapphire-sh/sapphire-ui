'use client';

import { Moon, Sun } from 'lucide-react';
import { useSyncExternalStore } from 'react';
import { Button } from './Button.js';

export type ColorScheme = 'light' | 'dark';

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

const getSnapshot = (): ColorScheme => {
	const { theme } = document.documentElement.dataset;
	if (theme === 'light' || theme === 'dark') {
		return theme;
	}
	return window.matchMedia(DARK_QUERY).matches ? 'dark' : 'light';
};

const getServerSnapshot = (): ColorScheme => 'light';

const toggleScheme = () => {
	document.documentElement.dataset.theme = getSnapshot() === 'dark' ? 'light' : 'dark';
};

export const ThemeToggle = () => {
	const scheme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
	const Icon = scheme === 'dark' ? Sun : Moon;

	return (
		<Button
			variant="ghost"
			className="w-8 px-0!"
			aria-label="Dark mode"
			aria-pressed={scheme === 'dark'}
			onClick={toggleScheme}
		>
			<Icon aria-hidden className="size-4" />
		</Button>
	);
};

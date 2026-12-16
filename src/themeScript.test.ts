import { runInThisContext } from 'node:vm';
import { afterEach, describe, expect, it } from 'vitest';
import { THEME_SCRIPT, THEME_STORAGE_KEY } from './themeScript.js';

afterEach(() => {
	localStorage.clear();
	delete document.documentElement.dataset.theme;
});

describe('THEME_SCRIPT', () => {
	it.each([
		['dark', 'dark'],
		['light', 'light'],
		['sepia', undefined],
	])('turns the stored theme %s into data-theme %s', (stored, expected) => {
		localStorage.setItem(THEME_STORAGE_KEY, stored);
		runInThisContext(THEME_SCRIPT);
		expect(document.documentElement.dataset.theme).toBe(expected);
	});
});

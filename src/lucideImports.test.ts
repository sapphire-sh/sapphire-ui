import { describe, expect, it, vi } from 'vitest';

vi.mock('lucide-react', () => {
	throw new Error('lucide-react');
});

describe('lucide imports', () => {
	it.each([
		['Modal', async () => import('./Modal.js')],
		['Nav', async () => import('./Nav.js')],
		['Pagination', async () => import('./Pagination.js')],
		['ThemeToggle', async () => import('./ThemeToggle.js')],
		['ToastProvider', async () => import('./Toast.js')],
	])('loads %s without importing the lucide-react root entry', async (component, load) => {
		expect(Object.keys(await load())).toContain(component);
	});
});

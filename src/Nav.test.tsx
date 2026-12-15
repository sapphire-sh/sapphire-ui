import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Nav } from './Nav.js';

vi.mock('next/navigation', () => ({ usePathname: () => '/posts/42' }));

afterEach(cleanup);

describe('Nav', () => {
	it('marks the current item with aria-current page', () => {
		render(
			<Nav
				brand="sapphire"
				items={[
					{ href: '/', label: 'Home' },
					{ href: '/posts', label: 'Posts' },
				]}
			/>,
		);
		expect(screen.getByRole('link', { name: 'Posts' }).getAttribute('aria-current')).toBe('page');
		expect(screen.getByRole('link', { name: 'Home' }).getAttribute('aria-current')).toBeNull();
	});

	it('renders actions inside the nav', () => {
		render(
			<Nav brand="sapphire" items={[{ href: '/', label: 'Home' }]} actions={<button type="button">Action</button>} />,
		);
		expect(screen.getByRole('navigation').contains(screen.getByRole('button', { name: 'Action' }))).toBe(true);
	});

	it('draws a chevron only on an item holding children', () => {
		render(
			<Nav
				brand="sapphire"
				items={[
					{ href: '/', label: 'Home' },
					{ href: '/posts', label: 'Posts', children: [{ href: '/posts/drafts', label: 'Drafts' }] },
				]}
			/>,
		);
		const links = screen.getAllByRole('link');
		expect(links.map((link) => [link.textContent, link.querySelectorAll('svg').length])).toEqual([
			['Home', 0],
			['Posts', 1],
			['Drafts', 0],
		]);
	});

	it('joins the current or idle link class onto the link class', () => {
		render(
			<Nav
				brand="sapphire"
				items={[
					{ href: '/', label: 'Home' },
					{ href: '/posts', label: 'Posts' },
				]}
			/>,
		);
		expect(screen.getByRole('link', { name: 'Posts' }).className).toBe(
			'flex min-h-8 items-center gap-1 rounded-md px-2.5 text-sm transition-colors outline-offset-2 focus-visible:outline-2 focus-visible:outline-accent bg-accent-soft text-accent-ink font-medium',
		);
		expect(screen.getByRole('link', { name: 'Home' }).className).toBe(
			'flex min-h-8 items-center gap-1 rounded-md px-2.5 text-sm transition-colors outline-offset-2 focus-visible:outline-2 focus-visible:outline-accent text-muted hover:bg-raised hover:text-foreground',
		);
	});
});

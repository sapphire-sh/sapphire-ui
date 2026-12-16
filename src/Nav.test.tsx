import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Nav } from './Nav.js';

vi.mock('next/navigation', () => ({ usePathname: () => '/posts/42' }));

afterEach(cleanup);

const renderMenu = () => {
	render(
		<Nav
			brand="sapphire"
			items={[{ href: '/posts', label: 'Posts', children: [{ href: '/posts/drafts', label: 'Drafts' }] }]}
		/>,
	);
	const [item] = screen.getAllByRole('listitem');
	const [, menu] = screen.getAllByRole('list');
	return { item, menu };
};

const visibleClasses = (menu: HTMLElement) => [...menu.classList].filter((name) => name.endsWith(':visible'));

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

	it('draws a menu only for an item holding children', () => {
		render(
			<Nav
				brand="sapphire"
				items={[
					{ href: '/', label: 'Home', children: [] },
					{ href: '/posts', label: 'Posts', children: [{ href: '/posts/42', label: 'Latest' }] },
				]}
			/>,
		);
		const items = screen.getAllByRole('listitem');
		expect(
			items.map((item) => [item.textContent, item.querySelectorAll('ul').length, item.querySelectorAll('svg').length]),
		).toEqual([
			['Home', 0, 0],
			['PostsLatest', 1, 1],
			['Latest', 0, 0],
		]);
		expect(screen.getByRole('link', { name: 'Latest' }).getAttribute('aria-current')).toBe('page');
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

	it('closes the menu on Escape and opens it again on focus', () => {
		const { menu } = renderMenu();
		expect(visibleClasses(menu)).toEqual(['group-focus-within:visible', 'group-hover:visible']);
		fireEvent.keyDown(document.body, { key: 'Escape' });
		expect(visibleClasses(menu)).toEqual([]);
		fireEvent.focus(screen.getByRole('link', { name: 'Posts' }));
		expect(visibleClasses(menu)).toEqual(['group-focus-within:visible', 'group-hover:visible']);
	});

	it('opens the menu again when the pointer enters its item', () => {
		const { item, menu } = renderMenu();
		fireEvent.keyDown(document.body, { key: 'Escape' });
		expect(visibleClasses(menu)).toEqual([]);
		fireEvent.pointerEnter(item);
		expect(visibleClasses(menu)).toEqual(['group-focus-within:visible', 'group-hover:visible']);
	});

	it('moves focus to the parent link and closes the menu on Escape', () => {
		const { menu } = renderMenu();
		const child = screen.getByRole('link', { name: 'Drafts' });
		child.focus();
		fireEvent.keyDown(child, { key: 'Escape' });
		expect(document.activeElement).toBe(screen.getByRole('link', { name: 'Posts' }));
		expect(visibleClasses(menu)).toEqual([]);
	});
});

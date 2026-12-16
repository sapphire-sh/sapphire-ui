import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { Pagination } from './Pagination.js';

afterEach(cleanup);

describe('Pagination', () => {
	it('links every target page through hrefForPage', () => {
		render(<Pagination page={15} totalPages={30} hrefForPage={(page) => `/posts?page=${page}`} />);
		expect(screen.getAllByRole('link').map((link) => link.getAttribute('href'))).toEqual([
			'/posts?page=1',
			'/posts?page=5',
			'/posts?page=14',
			'/posts?page=13',
			'/posts?page=14',
			'/posts?page=15',
			'/posts?page=16',
			'/posts?page=17',
			'/posts?page=16',
			'/posts?page=25',
			'/posts?page=30',
		]);
	});

	it('replaces the labels it receives and keeps the default for the others', () => {
		render(
			<Pagination
				page={15}
				totalPages={30}
				hrefForPage={(page) => `/posts?page=${page}`}
				labels={{ navigation: 'Post pages', previous: 'Newer posts' }}
			/>,
		);
		expect(screen.getByRole('navigation').getAttribute('aria-label')).toBe('Post pages');
		expect(
			screen
				.getAllByRole('link')
				.map((link) => link.getAttribute('aria-label'))
				.filter((label) => label !== null),
		).toEqual(['First page', 'Back 10 pages', 'Newer posts', 'Next page', 'Forward 10 pages', 'Last page']);
	});

	it('renders nothing when totalPages is 0', () => {
		const { container } = render(<Pagination page={1} totalPages={0} hrefForPage={(page) => `/posts?page=${page}`} />);
		expect(container.innerHTML).toBe('');
	});

	it('joins the current or idle class onto the item class', () => {
		render(<Pagination page={15} totalPages={30} hrefForPage={(page) => `/posts?page=${page}`} />);
		expect(screen.getByRole('link', { name: '15' }).className).toBe(
			'flex h-8 min-w-8 items-center justify-center rounded-md px-2 text-sm tabular-nums transition-colors outline-offset-2 focus-visible:outline-2 focus-visible:outline-accent bg-accent-soft text-accent-ink font-medium',
		);
		expect(screen.getByRole('link', { name: '16' }).className).toBe(
			'flex h-8 min-w-8 items-center justify-center rounded-md px-2 text-sm tabular-nums transition-colors outline-offset-2 focus-visible:outline-2 focus-visible:outline-accent text-muted hover:bg-raised hover:text-foreground',
		);
		expect(screen.getByRole('link', { name: 'First page' }).className).toBe(
			'flex h-8 min-w-8 items-center justify-center rounded-md px-2 text-sm tabular-nums transition-colors outline-offset-2 focus-visible:outline-2 focus-visible:outline-accent text-muted hover:bg-raised hover:text-foreground',
		);
	});
});

'use client';

import ChevronDown from 'lucide-react/icons/chevron-down';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import { FLOATING_CLASS } from './floatingClass.js';
import { FOCUS_CLASS } from './focusClass.js';
import { joinClasses } from './joinClasses.js';
import { CURRENT_LINK_CLASS, IDLE_LINK_CLASS } from './linkClass.js';
import { currentNavHref } from './navHref.js';

export interface NavLink {
	href: string;
	label: string;
}

export interface NavItem extends NavLink {
	children?: readonly NavLink[];
}

export interface NavProps {
	brand: string;
	items: readonly NavItem[];
	actions?: ReactNode;
}

const LINK_CLASS = 'flex min-h-8 items-center gap-1 rounded-md px-2.5 text-sm transition-colors';
const MENU_CLASS =
	'invisible absolute top-full left-0 z-10 mt-1 min-w-40 rounded-[0.625rem] p-1 before:absolute before:inset-x-0 before:-top-1 before:h-1';
const OPEN_MENU_CLASS = 'group-focus-within:visible group-hover:visible';

const flattenNavItems = (items: readonly NavItem[]): NavLink[] =>
	items.flatMap((item) => [item, ...(item.children ?? [])]);

export const Nav = ({ brand, items, actions }: NavProps) => {
	const pathname = usePathname();
	const current = currentNavHref(pathname, flattenNavItems(items));
	const listRef = useRef<HTMLUListElement>(null);
	const [menusDismissed, setMenusDismissed] = useState(false);

	useEffect(() => {
		const dismissMenus = (event: KeyboardEvent) => {
			if (event.key !== 'Escape') {
				return;
			}
			// Focusing the parent link runs onFocus of its item, which restores the menus, so they are dismissed after it.
			listRef.current?.querySelector<HTMLAnchorElement>(':scope > li:focus-within > a')?.focus();
			setMenusDismissed(true);
		};
		document.addEventListener('keydown', dismissMenus);
		return () => {
			document.removeEventListener('keydown', dismissMenus);
		};
	}, []);

	const restoreMenus = () => {
		setMenusDismissed(false);
	};

	const renderLink = (item: NavItem) => {
		const isCurrent = item.href === current;
		return (
			<Link
				href={item.href}
				aria-current={isCurrent ? 'page' : undefined}
				className={joinClasses(LINK_CLASS, FOCUS_CLASS, isCurrent ? CURRENT_LINK_CLASS : IDLE_LINK_CLASS)}
			>
				{item.label}
				{item.children !== undefined && item.children.length > 0 && <ChevronDown aria-hidden className="size-3.5" />}
			</Link>
		);
	};

	return (
		<nav className="flex items-center gap-4 border-b border-border bg-surface px-4 py-2">
			<span className="font-semibold text-foreground">{brand}</span>
			<ul ref={listRef} className="flex items-center gap-1">
				{items.map((item) => (
					<li key={item.href} onPointerEnter={restoreMenus} onFocus={restoreMenus} className="group relative">
						{renderLink(item)}
						{item.children !== undefined && item.children.length > 0 && (
							<ul className={joinClasses(MENU_CLASS, !menusDismissed && OPEN_MENU_CLASS, FLOATING_CLASS)}>
								{item.children.map((child) => (
									<li key={child.href}>{renderLink(child)}</li>
								))}
							</ul>
						)}
					</li>
				))}
			</ul>
			{actions !== undefined && <div className="ml-auto">{actions}</div>}
		</nav>
	);
};

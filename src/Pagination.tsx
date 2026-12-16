import type { LucideIcon } from 'lucide-react';
import ChevronFirst from 'lucide-react/icons/chevron-first';
import ChevronLast from 'lucide-react/icons/chevron-last';
import ChevronLeft from 'lucide-react/icons/chevron-left';
import ChevronRight from 'lucide-react/icons/chevron-right';
import ChevronsLeft from 'lucide-react/icons/chevrons-left';
import ChevronsRight from 'lucide-react/icons/chevrons-right';
import Link from 'next/link';
import { FOCUS_CLASS } from './focusClass.js';
import { joinClasses } from './joinClasses.js';
import { CURRENT_LINK_CLASS, IDLE_LINK_CLASS } from './linkClass.js';
import type { PaginationTargetKind } from './paginationTargets.js';
import { JUMP_PAGES, paginationTargets } from './paginationTargets.js';

type MoveTargetKind = Exclude<PaginationTargetKind, 'page'>;

export type PaginationLabels = Record<MoveTargetKind | 'navigation', string>;

export interface PaginationProps {
	page: number;
	totalPages: number;
	hrefForPage: (page: number) => string;
	labels?: Partial<PaginationLabels>;
}

const MOVE_ICONS: Record<MoveTargetKind, LucideIcon> = {
	first: ChevronFirst,
	jumpBack: ChevronsLeft,
	previous: ChevronLeft,
	next: ChevronRight,
	jumpForward: ChevronsRight,
	last: ChevronLast,
};

const DEFAULT_LABELS: PaginationLabels = {
	navigation: 'Pagination',
	first: 'First page',
	jumpBack: `Back ${JUMP_PAGES} pages`,
	previous: 'Previous page',
	next: 'Next page',
	jumpForward: `Forward ${JUMP_PAGES} pages`,
	last: 'Last page',
};

const ITEM_CLASS =
	'flex h-8 min-w-8 items-center justify-center rounded-md px-2 text-sm tabular-nums transition-colors';

export const Pagination = ({ page, totalPages, hrefForPage, labels }: PaginationProps) => {
	const targets = paginationTargets(page, totalPages);
	if (targets.length === 0) {
		return null;
	}

	return (
		<nav aria-label={labels?.navigation ?? DEFAULT_LABELS.navigation}>
			<ul className="flex items-center gap-1">
				{targets.map(({ kind, page: target }) => {
					if (kind === 'page') {
						const isCurrent = target === page;
						return (
							<li key={`page-${target}`}>
								<Link
									href={hrefForPage(target)}
									aria-current={isCurrent ? 'page' : undefined}
									className={joinClasses(ITEM_CLASS, FOCUS_CLASS, isCurrent ? CURRENT_LINK_CLASS : IDLE_LINK_CLASS)}
								>
									{target}
								</Link>
							</li>
						);
					}
					const Icon = MOVE_ICONS[kind];
					return (
						<li key={kind}>
							<Link
								href={hrefForPage(target)}
								aria-label={labels?.[kind] ?? DEFAULT_LABELS[kind]}
								className={joinClasses(ITEM_CLASS, FOCUS_CLASS, IDLE_LINK_CLASS)}
							>
								<Icon aria-hidden className="size-4" />
							</Link>
						</li>
					);
				})}
			</ul>
		</nav>
	);
};

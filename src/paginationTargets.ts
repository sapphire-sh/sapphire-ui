export type PaginationTargetKind = 'first' | 'jumpBack' | 'previous' | 'page' | 'next' | 'jumpForward' | 'last';

export interface PaginationTarget {
	kind: PaginationTargetKind;
	page: number;
}

export const JUMP_PAGES = 10;
const NEIGHBOR_PAGES = 2;

export const paginationTargets = (page: number, totalPages: number): PaginationTarget[] => {
	if (totalPages < 1) {
		return [];
	}
	const targets: PaginationTarget[] = [];
	if (page > 1) {
		targets.push({ kind: 'first', page: 1 });
	}
	if (page - JUMP_PAGES >= 1) {
		targets.push({ kind: 'jumpBack', page: Math.min(totalPages, page - JUMP_PAGES) });
	}
	if (page > 1) {
		targets.push({ kind: 'previous', page: Math.min(totalPages, page - 1) });
	}
	const firstNeighbor = Math.max(1, Math.min(totalPages, page) - NEIGHBOR_PAGES);
	const lastNeighbor = Math.min(totalPages, page + NEIGHBOR_PAGES);
	for (let neighbor = firstNeighbor; neighbor <= lastNeighbor; neighbor += 1) {
		targets.push({ kind: 'page', page: neighbor });
	}
	if (page < totalPages) {
		targets.push({ kind: 'next', page: page + 1 });
	}
	if (page + JUMP_PAGES <= totalPages) {
		targets.push({ kind: 'jumpForward', page: page + JUMP_PAGES });
	}
	if (page < totalPages) {
		targets.push({ kind: 'last', page: totalPages });
	}
	return targets;
};

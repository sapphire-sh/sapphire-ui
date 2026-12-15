import type { ReactNode } from 'react';
import { joinClasses } from './joinClasses.js';

export interface DataTableProps {
	widthClass?: string;
	children: ReactNode;
}

export const DataTable = ({ widthClass = 'w-full', children }: DataTableProps) => (
	<div className="overflow-x-auto rounded-[0.625rem] border border-border bg-surface">
		<table
			className={joinClasses(
				'border-collapse text-sm text-foreground tabular-nums [:where(&_th)]:text-left [:where(&_th)]:text-xs [:where(&_th)]:font-medium [:where(&_th)]:text-muted',
				widthClass,
			)}
		>
			{children}
		</table>
	</div>
);

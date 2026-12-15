import type { ReactNode } from 'react';

export interface EmptyStateProps {
	children: ReactNode;
}

export const EmptyState = ({ children }: EmptyStateProps) => (
	<p className="py-8 text-center text-sm text-muted">{children}</p>
);

import type { ReactNode } from 'react';
import { FOCUS_CLASS } from './focusClass.js';
import { joinClasses } from './joinClasses.js';

export interface ChipProps {
	pressed: boolean;
	onClick: () => void;
	children: ReactNode;
}

const CHIP_CLASS = 'min-h-7 cursor-pointer rounded-full border px-3 text-[0.8125rem] transition-colors';
const PRESSED_CHIP_CLASS = 'bg-accent-soft text-accent-ink border-transparent font-medium';
const IDLE_CHIP_CLASS = 'bg-transparent text-muted border-border hover:text-foreground hover:border-faint';

export const Chip = ({ pressed, onClick, children }: ChipProps) => (
	<button
		type="button"
		aria-pressed={pressed}
		onClick={onClick}
		className={joinClasses(CHIP_CLASS, FOCUS_CLASS, pressed ? PRESSED_CHIP_CLASS : IDLE_CHIP_CLASS)}
	>
		{children}
	</button>
);

'use client';

import X from 'lucide-react/icons/x';
import type { ReactNode } from 'react';
import { useEffect, useId, useRef, useState } from 'react';
import { Button } from './Button.js';
import { FLOATING_CLASS } from './floatingClass.js';
import { joinClasses } from './joinClasses.js';

export interface ModalProps {
	open: boolean;
	onClose: () => void;
	title: string;
	closeLabel?: string;
	children: ReactNode;
}

const DIALOG_CLASS =
	'm-auto min-w-[min(20rem,calc(100%-2rem))] rounded-xl p-0 transition-[opacity,translate] duration-200 backdrop:bg-black/50 starting:open:opacity-0 motion-safe:starting:open:translate-y-2';

export const Modal = ({ open, onClose, title, closeLabel = 'Close', children }: ModalProps) => {
	const dialogRef = useRef<HTMLDialogElement>(null);
	const pressedBackdropRef = useRef(false);
	const [closeCount, setCloseCount] = useState(0);
	const titleId = useId();

	useEffect(() => {
		const dialog = dialogRef.current;
		if (dialog === null) {
			return;
		}
		if (open && !dialog.open) {
			dialog.showModal();
		}
		if (!open && dialog.open) {
			dialog.close();
		}
	}, [open, closeCount]);

	return (
		<dialog
			ref={dialogRef}
			aria-labelledby={titleId}
			onCancel={(event) => {
				if (event.target !== event.currentTarget) {
					return;
				}
				event.preventDefault();
				onClose();
			}}
			onClose={(event) => {
				if (event.target !== event.currentTarget || !open || event.currentTarget.open) {
					return;
				}
				setCloseCount((count) => count + 1);
				onClose();
			}}
			onMouseDown={(event) => {
				pressedBackdropRef.current = event.target === event.currentTarget;
			}}
			onClick={(event) => {
				if (event.target === event.currentTarget && pressedBackdropRef.current) {
					onClose();
				}
			}}
			className={joinClasses(DIALOG_CLASS, FLOATING_CLASS)}
		>
			<div className="relative p-5">
				<h2 id={titleId} className="mb-3 pr-8 text-base font-semibold">
					{title}
				</h2>
				{children}
				<Button variant="ghost" className="absolute top-4 right-4 w-8 px-0!" aria-label={closeLabel} onClick={onClose}>
					<X aria-hidden className="size-4" />
				</Button>
			</div>
		</dialog>
	);
};

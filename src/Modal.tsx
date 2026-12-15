'use client';

import type { ReactNode } from 'react';
import { useEffect, useId, useRef } from 'react';
import { FLOATING_CLASS } from './floatingClass.js';
import { joinClasses } from './joinClasses.js';

export interface ModalProps {
	open: boolean;
	onClose: () => void;
	title: string;
	children: ReactNode;
}

const DIALOG_CLASS =
	'm-auto min-w-[min(20rem,calc(100%-2rem))] rounded-xl p-0 transition-[opacity,translate] duration-200 backdrop:bg-black/50 starting:open:opacity-0 motion-safe:starting:open:translate-y-2';

export const Modal = ({ open, onClose, title, children }: ModalProps) => {
	const dialogRef = useRef<HTMLDialogElement>(null);
	const openRef = useRef(open);
	const titleId = useId();

	useEffect(() => {
		openRef.current = open;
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
	}, [open]);

	return (
		<dialog
			ref={dialogRef}
			aria-labelledby={titleId}
			onCancel={(event) => {
				event.preventDefault();
				onClose();
			}}
			onClose={() => {
				if (openRef.current) {
					onClose();
				}
			}}
			onClick={(event) => {
				if (event.target === event.currentTarget) {
					onClose();
				}
			}}
			className={joinClasses(DIALOG_CLASS, FLOATING_CLASS)}
		>
			<div className="p-5">
				<h2 id={titleId} className="mb-3 text-base font-semibold">
					{title}
				</h2>
				{children}
			</div>
		</dialog>
	);
};

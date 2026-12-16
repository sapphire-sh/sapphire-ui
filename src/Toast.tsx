'use client';

import type { LucideIcon } from 'lucide-react';
import CircleAlert from 'lucide-react/icons/circle-alert';
import CircleCheck from 'lucide-react/icons/circle-check';
import type { ReactNode } from 'react';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { FLOATING_CLASS } from './floatingClass.js';
import { joinClasses } from './joinClasses.js';

export type ToastTone = 'success' | 'error';

export interface ToastOptions {
	message: string;
	tone: ToastTone;
}

interface ToastEntry extends ToastOptions {
	id: number;
}

export interface ToastContextValue {
	show: (options: ToastOptions) => void;
}

export interface ToastProviderProps {
	children: ReactNode;
}

const TOAST_DURATION_MS = 3500;

interface ToneMark {
	icon: LucideIcon;
	colorClass: string;
}

const TONE_MARKS: Record<ToastTone, ToneMark> = {
	success: { icon: CircleCheck, colorClass: 'text-success' },
	error: { icon: CircleAlert, colorClass: 'text-danger' },
};

const TOAST_CLASS =
	'flex items-center gap-2 rounded-lg py-2.5 pr-3.5 pl-3 text-sm transition-[opacity,translate] duration-200 starting:opacity-0 motion-safe:starting:translate-y-2';

const ToastContext = createContext<ToastContextValue | null>(null);

interface ToastItemProps {
	toast: ToastEntry;
	onExpire: (id: number) => void;
}

const ToastItem = ({ toast, onExpire }: ToastItemProps) => {
	const { id, message, tone } = toast;
	const { icon: Icon, colorClass } = TONE_MARKS[tone];

	useEffect(() => {
		const timeout = setTimeout(() => {
			onExpire(id);
		}, TOAST_DURATION_MS);
		return () => {
			clearTimeout(timeout);
		};
	}, [id, onExpire]);

	return (
		<div className={joinClasses(TOAST_CLASS, FLOATING_CLASS)}>
			<Icon aria-hidden className={joinClasses('size-4 shrink-0', colorClass)} />
			{message}
		</div>
	);
};

export const ToastProvider = ({ children }: ToastProviderProps) => {
	const [toasts, setToasts] = useState<ToastEntry[]>([]);
	const nextIdRef = useRef(0);

	const removeToast = useCallback((id: number) => {
		setToasts((current) => current.filter((toast) => toast.id !== id));
	}, []);

	const value = useMemo(
		() => ({
			show: (options: ToastOptions) => {
				const id = nextIdRef.current;
				nextIdRef.current += 1;
				setToasts((current) => [...current, { ...options, id }]);
			},
		}),
		[],
	);

	return (
		<ToastContext value={value}>
			{children}
			<div role="status" className="fixed right-4 bottom-4 z-50 flex flex-col gap-2">
				{toasts.map((toast) => (
					<ToastItem key={toast.id} toast={toast} onExpire={removeToast} />
				))}
			</div>
		</ToastContext>
	);
};

export const useToast = (): ToastContextValue => {
	const value = useContext(ToastContext);
	if (value === null) {
		throw new Error('useToast must be used inside ToastProvider');
	}
	return value;
};

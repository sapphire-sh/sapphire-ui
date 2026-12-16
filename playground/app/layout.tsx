import type { Metadata } from 'next';
import { JetBrains_Mono, Noto_Sans_KR } from 'next/font/google';
import type { ReactNode } from 'react';
import { THEME_SCRIPT, ThemeToggle, ToastProvider } from '../../lib/index.js';
import { Nav } from '../../lib/Nav.js';
import './globals.css';

const notoSansKr = Noto_Sans_KR({ subsets: ['latin'], variable: '--font-noto-sans-kr' });
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains-mono' });

const NAV_ITEMS = [
	{ href: '/', label: 'Dashboard' },
	{ href: '/tokens', label: 'Tokens' },
];

export const metadata: Metadata = {
	title: '@sapphire-sh/ui',
};

interface RootLayoutProps {
	children: ReactNode;
}

const RootLayout = ({ children }: RootLayoutProps) => (
	<html lang="ko" className={`${notoSansKr.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
		<head>
			<script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
		</head>
		<body className="bg-background font-sans text-foreground">
			<ToastProvider>
				<Nav brand="@sapphire-sh/ui" items={NAV_ITEMS} actions={<ThemeToggle />} />
				{children}
			</ToastProvider>
		</body>
	</html>
);

export default RootLayout;

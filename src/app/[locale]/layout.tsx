import type {Metadata, Viewport} from 'next';
import {Cormorant_Garamond, Golos_Text, JetBrains_Mono, Prata} from 'next/font/google';
import {NextIntlClientProvider, hasLocale} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing, type Locale} from '@/i18n/routing';
import {site} from '@/lib/site';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Grain from '@/components/ui/Grain';
import '../globals.css';

const prata = Prata({
	subsets: ['cyrillic', 'latin'],
	weight: ['400'],
	variable: '--font-prata',
	display: 'swap',
});

const cormorant = Cormorant_Garamond({
	subsets: ['cyrillic', 'latin'],
	weight: ['400', '500', '600'],
	style: ['normal', 'italic'],
	variable: '--font-cormorant',
	display: 'swap',
});

const golos = Golos_Text({
	subsets: ['cyrillic', 'latin'],
	weight: ['400', '500', '600'],
	variable: '--font-golos',
	display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
	subsets: ['cyrillic', 'latin'],
	weight: ['400', '500'],
	variable: '--font-jetbrains',
	display: 'swap',
});

type LocaleLayoutProps = {
	children: React.ReactNode;
	params: Promise<{locale: string}>;
};

export function generateStaticParams() {
	return routing.locales.map((locale) => ({locale}));
}

export const viewport: Viewport = {
	width: 'device-width',
	initialScale: 1,
	themeColor: '#111916',
	colorScheme: 'light',
};

export async function generateMetadata({
	params,
}: Omit<LocaleLayoutProps, 'children'>): Promise<Metadata> {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) return {};
	const locale = requested as Locale;
	const t = await getTranslations({locale, namespace: 'meta'});

	return {
		metadataBase: new URL(site.url),
		title: {
			default: t('title'),
			template: `%s — ${t('siteName')}`,
		},
		description: t('description'),
		keywords: t('keywords'),
		applicationName: t('siteName'),
		authors: [{name: 'Daniel Kuzmin', url: site.personalAbout}],
		creator: 'Digital Belarus',
		publisher: t('siteName'),
		formatDetection: {telephone: false, address: false, email: false},
		icons: {
			icon: [
				{url: '/favicon.svg', type: 'image/svg+xml'},
				{url: '/icon.png', sizes: '512x512', type: 'image/png'},
			],
			apple: [{url: '/apple-icon.png', sizes: '180x180', type: 'image/png'}],
		},
	};
}

export default async function LocaleLayout({children, params}: LocaleLayoutProps) {
	const {locale} = await params;
	if (!hasLocale(routing.locales, locale)) {
		notFound();
	}

	setRequestLocale(locale);
	const t = await getTranslations('a11y');

	return (
		<html
			lang={locale}
			className={`${prata.variable} ${cormorant.variable} ${golos.variable} ${jetbrainsMono.variable}`}
		>
			<body>
				<NextIntlClientProvider>
					<a className="skip-link" href="#main">
						{t('skipToContent')}
					</a>
					<Header />
					<main id="main">{children}</main>
					<Footer />
					<Grain />
				</NextIntlClientProvider>
			</body>
		</html>
	);
}

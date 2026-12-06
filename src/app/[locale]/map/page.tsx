import type {Metadata} from 'next';
import {Suspense} from 'react';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import type {Locale} from '@/i18n/routing';
import {pageMetadata} from '@/lib/seo';
import MapQueryBridge from '@/components/map/MapQueryBridge';
import styles from './MapPage.module.css';

type MapPageProps = {
	params: Promise<{locale: string}>;
};

export async function generateMetadata({params}: MapPageProps): Promise<Metadata> {
	const {locale} = await params;
	const tMeta = await getTranslations({locale, namespace: 'meta'});
	const tMap = await getTranslations({locale, namespace: 'mapSection'});
	return pageMetadata({
		locale: locale as Locale,
		path: '/map',
		title: tMap('pageTitle'),
		description: tMap('pageLead'),
		imageAlt: tMeta('ogAlt'),
		siteName: tMeta('siteName'),
	});
}

export default async function MapPage({params}: MapPageProps) {
	const {locale} = await params;
	setRequestLocale(locale);
	const tMap = await getTranslations('mapSection');

	return (
		<section className="section">
			<div className="container">
				<div className={styles.head}>
					<p className="eyebrow">{tMap('eyebrow')}</p>
					<h1 className={styles.title}>{tMap('pageTitle')}</h1>
					<p className={styles.lead}>{tMap('pageLead')}</p>
				</div>

				<Suspense fallback={<div style={{minHeight: '580px'}} />}>
					<MapQueryBridge />
				</Suspense>
			</div>
		</section>
	);
}

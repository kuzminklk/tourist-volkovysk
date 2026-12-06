import type {Metadata} from 'next';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import type {Locale} from '@/i18n/routing';
import {pageMetadata} from '@/lib/seo';
import PlacesDirectory from '@/components/places/PlacesDirectory';
import styles from './PlacesPage.module.css';

type PlacesPageProps = {
	params: Promise<{locale: string}>;
};

export async function generateMetadata({params}: PlacesPageProps): Promise<Metadata> {
	const {locale} = await params;
	const tMeta = await getTranslations({locale, namespace: 'meta'});
	const tSec = await getTranslations({locale, namespace: 'placesSection'});
	return pageMetadata({
		locale: locale as Locale,
		path: '/places',
		title: tSec('catalogTitle'),
		description: tSec('catalogLead'),
		imageAlt: tMeta('ogAlt'),
		siteName: tMeta('siteName'),
	});
}

export default async function PlacesPage({params}: PlacesPageProps) {
	const {locale} = await params;
	setRequestLocale(locale);
	const tSec = await getTranslations('placesSection');

	return (
		<section className="section">
			<div className="container">
				<header className={styles.head}>
					<p className="eyebrow">{tSec('eyebrow')}</p>
					<h1 className={styles.title}>{tSec('catalogTitle')}</h1>
					<p className={styles.lead}>{tSec('catalogLead')}</p>
				</header>

				<PlacesDirectory />
			</div>
		</section>
	);
}

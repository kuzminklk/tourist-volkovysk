import type {Metadata} from 'next';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import type {Locale} from '@/i18n/routing';
import {pageMetadata} from '@/lib/seo';
import {site} from '@/lib/site';
import styles from './AboutPage.module.css';

type AboutPageProps = {
	params: Promise<{locale: string}>;
};

export async function generateMetadata({params}: AboutPageProps): Promise<Metadata> {
	const {locale} = await params;
	const tMeta = await getTranslations({locale, namespace: 'meta'});
	const tAbout = await getTranslations({locale, namespace: 'aboutPage'});
	return pageMetadata({
		locale: locale as Locale,
		path: '/about',
		title: tAbout('title'),
		description: tAbout('lead'),
		imageAlt: tMeta('ogAlt'),
		siteName: tMeta('siteName'),
	});
}

export default async function AboutPage({params}: AboutPageProps) {
	const {locale} = await params;
	setRequestLocale(locale);

	const tAbout = await getTranslations('aboutPage');
	const tFooter = await getTranslations('footer');
	const tHero = await getTranslations('hero');
	const missionParagraphs = tAbout.raw('missionParagraphs') as string[];

	return (
		<section className="section">
			<div className="container">
				<header className={styles.head}>
					<p className="eyebrow">{tAbout('eyebrow')}</p>
					<h1 className={styles.title}>{tAbout('title')}</h1>
					<p className={styles.lead}>{tAbout('lead')}</p>
				</header>

				<div className={styles.grid}>
					<article className={styles.panel}>
						<h2 className={styles.panelTitle}>{tAbout('missionHeading')}</h2>
						{missionParagraphs.map((paragraph) => (
							<p key={paragraph} className={styles.panelText}>
								{paragraph}
							</p>
						))}
						<div className={styles.linksRow}>
							<Link href="/map" className="btn btn-primary">
								{tHero('ctaMap')} →
							</Link>
							<Link href="/places" className="btn btn-secondary">
								{tHero('ctaPlaces')}
							</Link>
						</div>
					</article>

					<article className={styles.panel}>
						<h2 className={styles.panelTitle}>{tAbout('sourcesHeading')}</h2>
						<p className={styles.panelText}>{tAbout('sourcesBody')}</p>
						<div className={styles.linksRow}>
							<a
								href={site.tic.instagramUrl}
								target="_blank"
								rel="noopener noreferrer"
								className="btn btn-secondary"
							>
								{tFooter('ticInstagram')} ↗
							</a>
							<a
								href={site.tic.websiteUrl}
								target="_blank"
								rel="noopener noreferrer"
								className="btn btn-secondary"
							>
								{tFooter('ticPortal')} ↗
							</a>
						</div>
					</article>

					<article className={styles.panel}>
						<h2 className={styles.panelTitle}>{tAbout('studioHeading')}</h2>
						<p className={styles.panelText}>{tAbout('studioBody')}</p>
						<div className={styles.linksRow}>
							<a
								href={site.digitalBelarus}
								target="_blank"
								rel="noopener noreferrer"
								className="btn btn-secondary"
							>
								{tFooter('creditBrand')} ↗
							</a>
							<a
								href={site.personalAbout}
								target="_blank"
								rel="noopener noreferrer"
								className="btn btn-secondary"
							>
								{tFooter('creditAuthor')} ↗
							</a>
							<a
								href={site.github}
								target="_blank"
								rel="noopener noreferrer"
								className="btn btn-secondary"
							>
								{tFooter('creditSource')} ↗
							</a>
						</div>
					</article>
				</div>
			</div>
		</section>
	);
}

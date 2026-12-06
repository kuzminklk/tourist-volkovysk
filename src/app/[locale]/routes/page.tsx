import type {Metadata} from 'next';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import type {Locale} from '@/i18n/routing';
import {ROUTES} from '@/content/routes';
import {pageMetadata} from '@/lib/seo';
import styles from './RoutesPage.module.css';

type RoutesPageProps = {
	params: Promise<{locale: string}>;
};

export async function generateMetadata({params}: RoutesPageProps): Promise<Metadata> {
	const {locale} = await params;
	const tMeta = await getTranslations({locale, namespace: 'meta'});
	const tSec = await getTranslations({locale, namespace: 'routesSection'});
	return pageMetadata({
		locale: locale as Locale,
		path: '/routes',
		title: tSec('pageTitle'),
		description: tSec('pageLead'),
		imageAlt: tMeta('ogAlt'),
		siteName: tMeta('siteName'),
	});
}

export default async function RoutesPage({params}: RoutesPageProps) {
	const {locale} = await params;
	setRequestLocale(locale);

	const tSec = await getTranslations('routesSection');
	const tRoutes = await getTranslations('routes');
	const tPlaces = await getTranslations('places');

	return (
		<section className="section">
			<div className="container">
				<header className={styles.head}>
					<p className="eyebrow">{tSec('eyebrow')}</p>
					<h1 className={styles.title}>{tSec('pageTitle')}</h1>
					<p className={styles.lead}>{tSec('pageLead')}</p>
				</header>

				<div className={styles.stack}>
					{ROUTES.map((route) => {
						const stopNotes = tRoutes.raw(`${route.id}.stopNotes`) as string[];
						return (
							<article key={route.id} className={styles.routeCard}>
								<div className={styles.routeTop}>
									<div>
										<p className={styles.routeMeta}>
											<span>{tRoutes(`${route.id}.transport`)}</span>
											<span>·</span>
											<span>{tRoutes(`${route.id}.duration`)}</span>
											<span>·</span>
											<span>{route.distanceKm} km</span>
											<span>·</span>
											<span>
												{tSec('stopsCount', {
													count: String(route.stops.length),
												})}
											</span>
										</p>
										<h2 className={styles.routeTitle}>
											{tRoutes(`${route.id}.name`)}
										</h2>
										<p className={styles.routeTagline}>
											{tRoutes(`${route.id}.tagline`)}
										</p>
										<p className={styles.routeDesc}>
											{tRoutes(`${route.id}.description`)}
										</p>
									</div>

									<Link
										href={`/map?route=${route.id}`}
										className="btn btn-primary"
									>
										{tSec('openRouteOnMap')} →
									</Link>
								</div>

								<ol className={styles.stopsList}>
									{route.stops.map((slug, index) => (
										<li key={slug}>
											<Link
												href={`/places/${slug}`}
												className={styles.stopItem}
											>
												<span className={styles.stopBadge}>
													{index + 1}
												</span>
												<span>
													<span className={styles.stopLabel}>
														{tSec('stopNumber', {
															number: String(index + 1),
														})}{' '}
														· {tPlaces(`${slug}.settlement`)}
													</span>
													<span className={styles.stopName}>
														{tPlaces(`${slug}.name`)}
													</span>
													<span className={styles.stopNote}>
														{stopNotes[index] ?? ''}
													</span>
												</span>
											</Link>
										</li>
									))}
								</ol>
							</article>
						);
					})}
				</div>
			</div>
		</section>
	);
}

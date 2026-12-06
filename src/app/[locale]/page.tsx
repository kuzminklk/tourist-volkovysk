import type {Metadata} from 'next';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import type {Locale} from '@/i18n/routing';
import {PLACES} from '@/content/places';
import {ROUTES} from '@/content/routes';
import {pageMetadata} from '@/lib/seo';
import {site} from '@/lib/site';
import MapExplorer from '@/components/map/MapExplorer';
import PlaceCard from '@/components/ui/PlaceCard';
import styles from './Home.module.css';

type HomePageProps = {
	params: Promise<{locale: string}>;
};

type StatItem = {value: string; label: string};
type StoryItem = {tag: string; title: string; text: string};
type InfoCardItem = {title: string; body: string};

export async function generateMetadata({params}: HomePageProps): Promise<Metadata> {
	const {locale} = await params;
	const t = await getTranslations({locale, namespace: 'meta'});
	return pageMetadata({
		locale: locale as Locale,
		title: t('title'),
		description: t('description'),
		imageAlt: t('ogAlt'),
		siteName: t('siteName'),
	});
}

export default async function HomePage({params}: HomePageProps) {
	const {locale} = await params;
	setRequestLocale(locale);

	const tHero = await getTranslations('hero');
	const tMap = await getTranslations('mapSection');
	const tPlacesSec = await getTranslations('placesSection');
	const tPlaces = await getTranslations('places');
	const tRoutesSec = await getTranslations('routesSection');
	const tRoutes = await getTranslations('routes');
	const tStories = await getTranslations('storiesSection');
	const tInfo = await getTranslations('visitorInfo');
	const tFooter = await getTranslations('footer');

	const stats = tHero.raw('stats') as StatItem[];
	const stories = tStories.raw('items') as StoryItem[];
	const infoCards = tInfo.raw('cards') as InfoCardItem[];
	const featuredPlaces = PLACES.filter((p) => p.featured);

	return (
		<>
			<section className={styles.hero}>
				<div className="container">
					<div className={styles.heroGrid}>
						<div>
							<p className="eyebrow">{tHero('eyebrow')}</p>
							<h1 className={`display-title ${styles.heroTitle}`}>
								{tHero('title')}
							</h1>
							<p className={styles.heroLead}>{tHero('lead')}</p>
							<div className={styles.heroActions}>
								<Link href="/map" className="btn btn-primary">
									{tHero('ctaMap')} →
								</Link>
								<Link href="/places" className="btn btn-secondary">
									{tHero('ctaPlaces')}
								</Link>
							</div>
						</div>

						<figure className={styles.plateFrame}>
							<div className={styles.plateDual}>
								<div className={styles.plateMain}>
									<picture>
										<source
											type="image/webp"
											srcSet="/images/places/st-wenceslaus-church-640.webp 640w, /images/places/st-wenceslaus-church-1200.webp 1200w"
											sizes="(max-width: 920px) 100vw, 520px"
										/>
										<img
											src="/images/places/st-wenceslaus-church-1200.jpg"
											alt={tPlaces('st-wenceslaus-church.photoAlt')}
											width={1200}
											height={800}
											className={styles.plateImg}
										/>
									</picture>
								</div>
								<div className={styles.plateInset}>
									<picture>
										<source
											type="image/webp"
											srcSet="/images/places/krasnoselsky-quarries-640.webp 640w, /images/places/krasnoselsky-quarries-1200.webp 1200w"
											sizes="(max-width: 920px) 100vw, 520px"
										/>
										<img
											src="/images/places/krasnoselsky-quarries-1200.jpg"
											alt={tPlaces('krasnoselsky-quarries.photoAlt')}
											width={1200}
											height={800}
											className={styles.plateImg}
										/>
									</picture>
								</div>
							</div>
							<figcaption className={styles.plateCaption}>
								{tHero('plateCaption')}
							</figcaption>
						</figure>
					</div>

					<dl className={styles.statsBar}>
						{stats.map((item) => (
							<div key={item.value} className={styles.statItem}>
								<dt className={styles.statValue}>{item.value}</dt>
								<dd className={styles.statLabel}>{item.label}</dd>
							</div>
						))}
					</dl>
				</div>
			</section>

			<section className="section section-surface" id="map">
				<div className="container">
					<div className="section-head">
						<div className="section-head-copy">
							<p className="eyebrow">{tMap('eyebrow')}</p>
							<h2 className="section-title">{tMap('title')}</h2>
							<p className="section-lead">{tMap('lead')}</p>
						</div>
						<Link href="/map" className="btn btn-secondary">
							{tMap('fullMapLink')} →
						</Link>
					</div>

					<MapExplorer mode="embedded" />
				</div>
			</section>

			<section className="section">
				<div className="container">
					<div className="section-head">
						<div className="section-head-copy">
							<p className="eyebrow">{tPlacesSec('eyebrow')}</p>
							<h2 className="section-title">{tPlacesSec('title')}</h2>
							<p className="section-lead">{tPlacesSec('lead')}</p>
						</div>
						<Link href="/places" className="btn btn-secondary">
							{tPlacesSec('allPlacesLink')} →
						</Link>
					</div>

					<div className={styles.placesGrid}>
						{featuredPlaces.map((place) => (
							<PlaceCard key={place.slug} place={place} />
						))}
					</div>
				</div>
			</section>

			<section className="section section-deep">
				<div className="container">
					<div className="section-head">
						<div className="section-head-copy">
							<p className="eyebrow">{tRoutesSec('eyebrow')}</p>
							<h2 className="section-title">{tRoutesSec('title')}</h2>
							<p className="section-lead">{tRoutesSec('lead')}</p>
						</div>
						<Link href="/routes" className="btn btn-secondary">
							{tRoutesSec('allRoutesLink')} →
						</Link>
					</div>

					<div className={styles.routesGrid}>
						{ROUTES.map((route) => (
							<article key={route.id} className={styles.routeCard}>
								<div className={styles.routeMeta}>
									<span>{tRoutes(`${route.id}.transport`)}</span>
									<span>·</span>
									<span>{tRoutes(`${route.id}.duration`)}</span>
									<span>·</span>
									<span>{route.distanceKm} km</span>
								</div>
								<h3 className={styles.routeTitle}>{tRoutes(`${route.id}.name`)}</h3>
								<p className={styles.routeDesc}>
									{tRoutes(`${route.id}.description`)}
								</p>
								<p className={styles.routeStops}>
									{route.stops.map((slug) => tPlaces(`${slug}.name`)).join(' → ')}
								</p>
								<div>
									<Link
										href={`/map?route=${route.id}`}
										className="btn btn-primary"
									>
										{tRoutesSec('openRouteOnMap')} →
									</Link>
								</div>
							</article>
						))}
					</div>
				</div>
			</section>

			<section className="section">
				<div className="container">
					<div className="section-head">
						<div className="section-head-copy">
							<p className="eyebrow">{tStories('eyebrow')}</p>
							<h2 className="section-title">{tStories('title')}</h2>
							<p className="section-lead">{tStories('lead')}</p>
						</div>
					</div>

					<div className={styles.storiesGrid}>
						{stories.map((story) => (
							<article key={story.title} className={styles.storyCard}>
								<p className={styles.storyTag}>{story.tag}</p>
								<h3 className={styles.storyTitle}>{story.title}</h3>
								<p className={styles.storyText}>{story.text}</p>
							</article>
						))}
					</div>
				</div>
			</section>

			<section className="section section-surface">
				<div className="container">
					<div className="section-head">
						<div className="section-head-copy">
							<p className="eyebrow">{tInfo('eyebrow')}</p>
							<h2 className="section-title">{tInfo('title')}</h2>
							<p className="section-lead">{tInfo('lead')}</p>
						</div>
					</div>

					<div className={styles.infoGrid}>
						{infoCards.map((card) => (
							<article key={card.title} className={styles.infoCard}>
								<h3 className={styles.infoTitle}>{card.title}</h3>
								<p className={styles.infoBody}>{card.body}</p>
							</article>
						))}
					</div>

					<div className={styles.ticBanner}>
						<div>
							<h3 className={styles.ticTitle}>{tInfo('ticCardTitle')}</h3>
							<p className={styles.ticCopy}>{tInfo('ticCardBody')}</p>
						</div>
						<div className={styles.ticActions}>
							<a
								href={site.tic.instagramUrl}
								target="_blank"
								rel="noopener noreferrer"
								className="btn btn-primary"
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
					</div>
				</div>
			</section>
		</>
	);
}

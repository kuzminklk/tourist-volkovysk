import type {Metadata} from 'next';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import type {Locale} from '@/i18n/routing';
import {PLACES, getPlaceBySlug, type PlaceMeta} from '@/content/places';
import {ROUTES} from '@/content/routes';
import {googleMapsRouteUrl} from '@/lib/googleMaps';
import {pageMetadata} from '@/lib/seo';
import {site} from '@/lib/site';
import MapExplorer from '@/components/map/MapExplorer';
import PlaceCard from '@/components/ui/PlaceCard';
import SectionHeading from '@/components/ui/SectionHeading';
import styles from './Home.module.css';

type HomePageProps = {
	params: Promise<{locale: string}>;
};

type StatItem = {value: string; label: string};
type StoryItem = {tag: string; title: string; text: string};
type InfoCardItem = {title: string; body: string};

const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI'] as const;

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
	const tSections = await getTranslations('sections');
	const tMap = await getTranslations('mapSection');
	const tPlacesSec = await getTranslations('placesSection');
	const tPlaces = await getTranslations('places');
	const tRoutesSec = await getTranslations('routesSection');
	const tRoutes = await getTranslations('routes');
	const tStories = await getTranslations('storiesSection');
	const tInfo = await getTranslations('visitorInfo');
	const tFooter = await getTranslations('footer');

	const stats = tHero.raw('stats') as StatItem[];
	const indexStrip = tHero.raw('indexStrip') as string[];
	const stories = tStories.raw('items') as StoryItem[];
	const infoCards = tInfo.raw('cards') as InfoCardItem[];
	const featuredPlaces = PLACES.filter((p) => p.featured);
	const heroFeatured = featuredPlaces.slice(0, 2);
	const gridFeatured = featuredPlaces.slice(2, 8);

	return (
		<>
			<section className={styles.hero}>
				<div className="container">
					<div className={styles.heroTopBar}>
						<p className="eyebrow">{tHero('eyebrow')}</p>
						<span className={styles.folioStamp} aria-hidden="true">
							ATLAS · XX / IV
						</span>
					</div>

					<h1 className={`display-title ${styles.heroTitle}`}>
						<span className={styles.heroLine}>{tHero('titleLine1')}</span>
						<span className={styles.heroLine}>{tHero('titleLine2')}</span>
					</h1>

					<div className={styles.heroFoot}>
						<p className={styles.heroLead}>{tHero('lead')}</p>

						<div className={styles.heroCtaCluster}>
							<Link href="/places" className="link-arrow">
								{tHero('ctaPlaces')} →
							</Link>
							<Link href="/map" className="btn-circle">
								<span className={styles.circleArrow} aria-hidden="true">
									↗
								</span>
								<span>{tHero('circleCta')}</span>
							</Link>
						</div>
					</div>

					<figure className={styles.heroPlate}>
						<div className={styles.heroPlateMat}>
							<picture>
								<source
									type="image/webp"
									srcSet="/images/places/hero-volkovysk-640.webp 640w, /images/places/hero-volkovysk-1200.webp 1200w, /images/places/hero-volkovysk-1800.webp 1800w"
									sizes="(max-width: 768px) 100vw, 1240px"
								/>
								<img
									src="/images/places/hero-volkovysk-1800.jpg"
									alt={tHero('plateCaption')}
									width={1800}
									height={1000}
									fetchPriority="high"
									className={styles.heroPlateImg}
								/>
							</picture>
						</div>
						<figcaption className={styles.heroPlinth}>
							<span className={styles.plinthCode}>{tHero('plateNumber')}</span>
							<span className={styles.plinthText}>{tHero('plateCaption')}</span>
						</figcaption>
					</figure>

					<ul className={styles.indexStrip} aria-label={tMap('catalogueIndex')}>
						{indexStrip.map((entry) => (
							<li key={entry} className={styles.indexItem}>
								{entry}
							</li>
						))}
					</ul>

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
					<SectionHeading
						numeral={tSections('atlas.numeral')}
						label={tSections('atlas.label')}
						title={tSections('atlas.title')}
						italic={tSections('atlas.italic')}
						lead={tMap('lead')}
						action={
							<Link href="/map" className="link-arrow">
								{tMap('fullMapLink')} ↗
							</Link>
						}
					/>

					<MapExplorer mode="embedded" />
				</div>
			</section>

			<section className="section">
				<div className="container">
					<SectionHeading
						numeral={tSections('collection.numeral')}
						label={tSections('collection.label')}
						title={tSections('collection.title')}
						italic={tSections('collection.italic')}
						lead={tPlacesSec('lead')}
						action={
							<Link href="/places" className="link-arrow">
								{tPlacesSec('allPlacesLink')} →
							</Link>
						}
					/>

					<div className={styles.featuredHeroGrid}>
						{heroFeatured.map((place, index) => (
							<PlaceCard
								key={place.slug}
								place={place}
								indexNumber={index + 1}
								variant="featured"
							/>
						))}
					</div>

					<div className={styles.placesGrid}>
						{gridFeatured.map((place, index) => (
							<PlaceCard key={place.slug} place={place} indexNumber={index + 3} />
						))}
					</div>
				</div>
			</section>

			<section className="section section-deep">
				<div className="container">
					<SectionHeading
						numeral={tSections('routes.numeral')}
						label={tSections('routes.label')}
						title={tSections('routes.title')}
						italic={tSections('routes.italic')}
						lead={tRoutesSec('lead')}
						dark
						action={
							<Link href="/routes" className="link-arrow">
								{tRoutesSec('allRoutesLink')} →
							</Link>
						}
					/>

					<div className={styles.routesGrid}>
						{ROUTES.map((route, index) => {
							const stopPoints = route.stops
								.map((slug) => getPlaceBySlug(slug))
								.filter((p): p is PlaceMeta => Boolean(p));
							const gmapsUrl = googleMapsRouteUrl(
								stopPoints,
								route.id === 'volkovysk-walk' ? 'walking' : 'driving',
							);
							return (
								<article key={route.id} className={styles.routeCard}>
									<div className={styles.routeTopRow}>
										<span className={styles.routeRoman} aria-hidden="true">
											{ROMAN_NUMERALS[index] ?? String(index + 1)}
										</span>
										<div className={styles.routeMeta}>
											<span>{tRoutes(`${route.id}.transport`)}</span>
											<span>·</span>
											<span>{tRoutes(`${route.id}.duration`)}</span>
											<span>·</span>
											<span>{route.distanceKm} km</span>
										</div>
									</div>

									<h3 className={styles.routeTitle}>
										{tRoutes(`${route.id}.name`)}
									</h3>
									<p className={styles.routeDesc}>
										{tRoutes(`${route.id}.description`)}
									</p>
									<p className={styles.routeStops}>
										{route.stops
											.map((slug) => tPlaces(`${slug}.name`))
											.join(' → ')}
									</p>
									<div className={styles.routeActions}>
										<Link
											href={`/map?route=${route.id}`}
											className="btn btn-primary"
										>
											{tRoutesSec('openRouteOnMap')} →
										</Link>
										<a
											href={gmapsUrl}
											target="_blank"
											rel="noopener noreferrer"
											className="btn btn-secondary"
										>
											{tMap('openGoogleMaps')} ↗
										</a>
									</div>
								</article>
							);
						})}
					</div>
				</div>
			</section>

			<section className="section">
				<div className="container">
					<SectionHeading
						numeral={tSections('chronicles.numeral')}
						label={tSections('chronicles.label')}
						title={tSections('chronicles.title')}
						italic={tSections('chronicles.italic')}
						lead={tStories('lead')}
					/>

					<div className={styles.storiesGrid}>
						{stories.map((story, index) => (
							<article key={story.title} className={styles.storyCard}>
								<div className={styles.storyHead}>
									<span className={styles.storyNum} aria-hidden="true">
										{String(index + 1).padStart(2, '0')}
									</span>
									<p className={styles.storyTag}>{story.tag}</p>
								</div>
								<h3 className={styles.storyTitle}>{story.title}</h3>
								<p className={styles.storyText}>{story.text}</p>
							</article>
						))}
					</div>
				</div>
			</section>

			<section className="section section-surface">
				<div className="container">
					<SectionHeading
						numeral={tSections('visit.numeral')}
						label={tSections('visit.label')}
						title={tSections('visit.title')}
						italic={tSections('visit.italic')}
						lead={tInfo('lead')}
					/>

					<div className={styles.infoGrid}>
						{infoCards.map((card, index) => (
							<article key={card.title} className={styles.infoCard}>
								<span className={styles.infoIndex} aria-hidden="true">
									{String(index + 1).padStart(2, '0')}
								</span>
								<h3 className={styles.infoTitle}>{card.title}</h3>
								<p className={styles.infoBody}>{card.body}</p>
							</article>
						))}
					</div>

					<div className={styles.ticBanner}>
						<div className={styles.ticCopyBlock}>
							<p className="eyebrow">{tFooter('ticName')}</p>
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

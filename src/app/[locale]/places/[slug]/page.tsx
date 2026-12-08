import type {Metadata} from 'next';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {Link} from '@/i18n/navigation';
import {routing, type Locale} from '@/i18n/routing';
import {
	getNearbyPlaces,
	getPlaceBySlug,
	PLACE_SLUGS,
	PLACES,
	type PlaceCategory,
} from '@/content/places';
import {googleMapsPlaceUrl} from '@/lib/googleMaps';
import {pageMetadata} from '@/lib/seo';
import CopyCoordsButton from '@/components/ui/CopyCoordsButton';
import MiniLocationMap from '@/components/map/MiniLocationMap';
import PlaceCard from '@/components/ui/PlaceCard';
import styles from './PlaceDetail.module.css';

type PlaceDetailProps = {
	params: Promise<{locale: string; slug: string}>;
};

const CATEGORY_BADGE_CLASS: Record<PlaceCategory, string> = {
	archaeology: 'badge badge-amber',
	sacred: 'badge badge-brick',
	heritage: 'badge badge-ink',
	nature: 'badge badge-chalk',
	memory: 'badge badge-ink',
};

export function generateStaticParams() {
	return routing.locales.flatMap((locale) => PLACE_SLUGS.map((slug) => ({locale, slug})));
}

export async function generateMetadata({params}: PlaceDetailProps): Promise<Metadata> {
	const {locale, slug} = await params;
	const place = getPlaceBySlug(slug);
	if (!place) return {};

	const tMeta = await getTranslations({locale, namespace: 'meta'});
	const tPlaces = await getTranslations({locale, namespace: 'places'});
	return pageMetadata({
		locale: locale as Locale,
		path: `/places/${place.slug}`,
		title: tPlaces(`${place.slug}.name`),
		description: tPlaces(`${place.slug}.shortDescription`),
		imageAlt: tPlaces(`${place.slug}.photoAlt`),
		siteName: tMeta('siteName'),
	});
}

export default async function PlaceDetailPage({params}: PlaceDetailProps) {
	const {locale, slug} = await params;
	const place = getPlaceBySlug(slug);
	if (!place) {
		notFound();
	}

	setRequestLocale(locale);

	const tA11y = await getTranslations('a11y');
	const tNav = await getTranslations('nav');
	const tPlaces = await getTranslations('places');
	const tCat = await getTranslations('categories');
	const tMap = await getTranslations('mapSection');
	const tDetail = await getTranslations('placeDetail');

	const name = tPlaces(`${place.slug}.name`);
	const settlement = tPlaces(`${place.slug}.settlement`);
	const highlights = tPlaces.raw(`${place.slug}.highlights`) as string[];
	const safetyWarning = tPlaces(`${place.slug}.safetyWarning`);
	const nearby = getNearbyPlaces(place, 3);
	const coordsFormatted = `${place.lat.toFixed(4)}° N, ${place.lng.toFixed(4)}° E`;
	const catalogueNumber = String(PLACES.findIndex((p) => p.slug === place.slug) + 1).padStart(
		2,
		'0',
	);

	return (
		<>
			<section className="section">
				<div className="container">
					<nav className={styles.breadcrumbs} aria-label={tA11y('breadcrumb')}>
						<Link href="/" className={styles.crumbLink}>
							{tNav('brand')}
						</Link>
						<span aria-hidden="true">/</span>
						<Link href="/places" className={styles.crumbLink}>
							{tDetail('backToPlaces')}
						</Link>
						<span aria-hidden="true">/</span>
						<span>{name}</span>
					</nav>

					<div className={styles.heroGrid}>
						<div>
							<div className={styles.badgeRow}>
								<span className={styles.catNumber} aria-hidden="true">
									№ {catalogueNumber}
								</span>
								<span className={CATEGORY_BADGE_CLASS[place.category]}>
									{tCat(place.category)}
								</span>
							</div>
							<h1 className={styles.title}>{name}</h1>
							<p className={styles.summary}>{tPlaces(`${place.slug}.summary`)}</p>

							<dl className={styles.factsGrid}>
								<div className={styles.factCell}>
									<dt className={styles.factLabel}>{tDetail('eraLabel')}</dt>
									<dd className={styles.factValue}>
										{tPlaces(`${place.slug}.eraLabel`)}
									</dd>
								</div>
								<div className={styles.factCell}>
									<dt className={styles.factLabel}>
										{tDetail('settlementLabel')}
									</dt>
									<dd className={styles.factValue}>{settlement}</dd>
								</div>
								<div className={styles.factCell}>
									<dt className={styles.factLabel}>{tDetail('distanceLabel')}</dt>
									<dd className={styles.factValue}>
										{place.distanceKm === 0
											? tMap('inTown')
											: tMap('distanceFromTown', {
													km: String(place.distanceKm),
												})}
									</dd>
								</div>
								<div className={styles.factCell}>
									<dt className={styles.factLabel}>{tDetail('coordsLabel')}</dt>
									<dd className={`mono ${styles.factValue}`}>
										{coordsFormatted}
									</dd>
								</div>
							</dl>

							<div className={styles.actions}>
								<Link href={`/map?place=${place.slug}`} className="btn btn-primary">
									{tDetail('showOnMap')} →
								</Link>
								<CopyCoordsButton
									lat={place.lat}
									lng={place.lng}
									label={tMap('copyCoords')}
								/>
							</div>
						</div>

						<figure className={styles.figure}>
							<div className={styles.heroImgWrap}>
								<picture>
									<source
										type="image/webp"
										srcSet={`${place.imageBase}-640.webp 640w, ${place.imageBase}-1200.webp 1200w`}
										sizes="(max-width: 920px) 100vw, 600px"
									/>
									<img
										src={`${place.imageBase}-1200.jpg`}
										alt={tPlaces(`${place.slug}.photoAlt`)}
										width={1200}
										height={800}
										className={styles.heroImg}
									/>
								</picture>
							</div>
							<figcaption className={styles.figcaption}>
								<span className={styles.captionText}>
									{tPlaces(`${place.slug}.photoCaption`)}
								</span>
								<a
									href={place.creditUrl}
									target="_blank"
									rel="noopener noreferrer"
									className={styles.creditLink}
								>
									{tDetail('photoCredit', {
										author: place.creditAuthor,
										license: place.creditLicense,
									})}
								</a>
							</figcaption>
						</figure>
					</div>

					{safetyWarning ? (
						<aside className={styles.safetyBanner} role="note">
							<p className={styles.safetyTitle}>{tDetail('safetyTitle')}</p>
							<p>{safetyWarning}</p>
						</aside>
					) : null}
				</div>
			</section>

			<section className="section section-surface">
				<div className="container">
					<div className={styles.contentGrid}>
						<div>
							<h2 className={styles.blockTitle}>{tDetail('historyHeading')}</h2>
							<p className={styles.prose}>{tPlaces(`${place.slug}.history`)}</p>

							<h3 className={styles.blockTitle} style={{marginTop: '2.25rem'}}>
								{tDetail('highlightsHeading')}
							</h3>
							<ul className={styles.highlights}>
								{highlights.map((item) => (
									<li key={item}>{item}</li>
								))}
							</ul>

							<div className={styles.tipsBox}>
								<p className={styles.tipsHeading}>{tDetail('tipsHeading')}</p>
								<p>{tPlaces(`${place.slug}.visitingTips`)}</p>
							</div>
						</div>

						<div className={styles.accessPanel}>
							<h2 className={styles.blockTitle}>{tDetail('locationHeading')}</h2>
							<MiniLocationMap place={place} name={name} settlement={settlement} />
							<div className={styles.extLinks}>
								<a
									href={googleMapsPlaceUrl(place.lat, place.lng)}
									target="_blank"
									rel="noopener noreferrer"
									className="btn btn-primary"
								>
									{tMap('openGoogleMaps')} ↗
								</a>
								<a
									href={`https://www.openstreetmap.org/?mlat=${place.lat}&mlon=${place.lng}#map=15/${place.lat}/${place.lng}`}
									target="_blank"
									rel="noopener noreferrer"
									className="btn btn-secondary"
								>
									{tMap('openOsm')} ↗
								</a>
							</div>
						</div>
					</div>
				</div>
			</section>

			<section className="section">
				<div className="container">
					<h2 className={styles.blockTitle}>{tDetail('nearbyHeading')}</h2>
					<div className={styles.nearbyGrid}>
						{nearby.map(({place: neighbor, distanceKm}, idx) => (
							<div key={neighbor.slug} className={styles.nearbyWrap}>
								<span className={styles.nearbyDist}>
									{tDetail('nearbyDistance', {km: String(distanceKm)})}
								</span>
								<PlaceCard place={neighbor} indexNumber={idx + 1} />
							</div>
						))}
					</div>
				</div>
			</section>
		</>
	);
}

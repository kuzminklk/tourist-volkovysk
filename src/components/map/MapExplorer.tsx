'use client';

import {useMemo, useState} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {Link} from '@/i18n/navigation';
import {PLACE_CATEGORIES, PLACES, type PlaceCategory, type PlaceMeta} from '@/content/places';
import {getRouteById, ROUTES, type RouteId} from '@/content/routes';
import {googleMapsPlaceUrl, googleMapsRouteUrl} from '@/lib/googleMaps';
import CopyCoordsButton from '@/components/ui/CopyCoordsButton';
import AdaptiveMapCanvas from './AdaptiveMapCanvas';
import type {MapEngine, MapPinItem} from './types';
import styles from './MapExplorer.module.css';

type MapExplorerProps = {
	initialPlaceSlug?: string | null;
	initialCategory?: PlaceCategory | 'all';
	initialRouteId?: RouteId | null;
	mode?: 'embedded' | 'full';
};

export default function MapExplorer({
	initialPlaceSlug = null,
	initialCategory = 'all',
	initialRouteId = null,
	mode = 'embedded',
}: MapExplorerProps) {
	const locale = useLocale();
	const tMap = useTranslations('mapSection');
	const tCat = useTranslations('categories');
	const tPlaces = useTranslations('places');
	const tRoutes = useTranslations('routes');

	const [category, setCategory] = useState<PlaceCategory | 'all'>(initialCategory);
	const [activeRouteId, setActiveRouteId] = useState<RouteId | null>(initialRouteId);
	const [mobilePane, setMobilePane] = useState<'map' | 'list'>('map');
	const [mapEngine, setMapEngine] = useState<MapEngine>('osm');
	const [selectedSlug, setSelectedSlug] = useState<string>(() => {
		if (initialPlaceSlug && PLACES.some((p) => p.slug === initialPlaceSlug)) {
			return initialPlaceSlug;
		}
		if (initialRouteId) {
			const route = getRouteById(initialRouteId);
			if (route && route.stops.length > 0) return route.stops[0];
		}
		return PLACES[0].slug;
	});

	const activeRoute = useMemo(() => getRouteById(activeRouteId), [activeRouteId]);

	const visiblePlaces = useMemo<PlaceMeta[]>(() => {
		if (activeRoute) {
			return activeRoute.stops
				.map((slug) => PLACES.find((p) => p.slug === slug))
				.filter((p): p is PlaceMeta => Boolean(p));
		}
		if (category === 'all') return [...PLACES];
		return PLACES.filter((p) => p.category === category);
	}, [activeRoute, category]);

	const resolvedSelected = useMemo(() => {
		return visiblePlaces.find((p) => p.slug === selectedSlug) ?? visiblePlaces[0] ?? null;
	}, [visiblePlaces, selectedSlug]);

	const pinItems = useMemo<MapPinItem[]>(
		() =>
			visiblePlaces.map((place, index) => ({
				place,
				name: tPlaces(`${place.slug}.name`),
				settlement: tPlaces(`${place.slug}.settlement`),
				orderNumber: index + 1,
			})),
		[visiblePlaces, tPlaces],
	);

	const routePath = useMemo<[number, number][] | undefined>(() => {
		if (!activeRoute) return undefined;
		return visiblePlaces.map((place) => [place.lat, place.lng]);
	}, [activeRoute, visiblePlaces]);

	const activeRouteGoogleUrl = useMemo(() => {
		if (!activeRoute || visiblePlaces.length < 2) return null;
		const travelMode = activeRoute.id === 'volkovysk-walk' ? 'walking' : 'driving';
		return googleMapsRouteUrl(visiblePlaces, travelMode);
	}, [activeRoute, visiblePlaces]);

	function handleCategoryClick(nextCat: PlaceCategory | 'all') {
		setActiveRouteId(null);
		setCategory(nextCat);
		const first =
			nextCat === 'all' ? PLACES[0] : PLACES.find((place) => place.category === nextCat);
		if (first) setSelectedSlug(first.slug);
	}

	function handleRouteClick(routeId: RouteId | null) {
		setActiveRouteId(routeId);
		if (routeId) {
			setCategory('all');
			const route = getRouteById(routeId);
			if (route && route.stops.length > 0) setSelectedSlug(route.stops[0]);
		}
	}

	const safetyWarning = resolvedSelected ? tPlaces(`${resolvedSelected.slug}.safetyWarning`) : '';

	return (
		<div className={`${styles.explorer} ${mode === 'full' ? styles.full : ''}`}>
			<div className={styles.toolbar}>
				<div className={styles.filterGroup} role="group" aria-label={tMap('filterLabel')}>
					<span className={styles.groupLabel}>{tMap('filterLabel')}</span>
					<button
						type="button"
						onClick={() => handleCategoryClick('all')}
						className={`${styles.chip} ${
							!activeRouteId && category === 'all' ? styles.chipActive : ''
						}`}
					>
						{tCat('all')} ({PLACES.length})
					</button>
					{PLACE_CATEGORIES.map((cat) => {
						const count = PLACES.filter((p) => p.category === cat).length;
						const active = !activeRouteId && category === cat;
						return (
							<button
								key={cat}
								type="button"
								onClick={() => handleCategoryClick(cat)}
								className={`${styles.chip} ${active ? styles.chipActive : ''}`}
							>
								{tCat(cat)} ({count})
							</button>
						);
					})}
				</div>

				<div className={styles.filterGroup} role="group" aria-label={tMap('routeLabel')}>
					<span className={styles.groupLabel}>{tMap('routeLabel')}</span>
					<button
						type="button"
						onClick={() => handleRouteClick(null)}
						className={`${styles.chip} ${activeRouteId === null ? styles.chipActive : ''}`}
					>
						{tMap('routeNone')}
					</button>
					{ROUTES.map((route) => {
						const active = activeRouteId === route.id;
						return (
							<button
								key={route.id}
								type="button"
								onClick={() => handleRouteClick(route.id)}
								className={`${styles.chip} ${active ? styles.chipRouteActive : ''}`}
							>
								{tRoutes(`${route.id}.name`)}
							</button>
						);
					})}
					{activeRouteGoogleUrl ? (
						<a
							href={activeRouteGoogleUrl}
							target="_blank"
							rel="noopener noreferrer"
							className={styles.routeGmapsLink}
						>
							{tMap('googleMapsRoute')} ↗
						</a>
					) : null}
				</div>
			</div>

			<div className={styles.mobileBar}>
				<div className={styles.mobileToggle} role="tablist">
					<button
						type="button"
						role="tab"
						aria-selected={mobilePane === 'map'}
						onClick={() => setMobilePane('map')}
						className={`${styles.toggleBtn} ${
							mobilePane === 'map' ? styles.toggleBtnActive : ''
						}`}
					>
						{tMap('viewMap')}
					</button>
					<button
						type="button"
						role="tab"
						aria-selected={mobilePane === 'list'}
						onClick={() => setMobilePane('list')}
						className={`${styles.toggleBtn} ${
							mobilePane === 'list' ? styles.toggleBtnActive : ''
						}`}
					>
						{tMap('viewList', {count: String(visiblePlaces.length)})}
					</button>
				</div>
				<span className={styles.enginePill}>
					{mapEngine === 'google' ? tMap('engineGoogle') : tMap('engineOsm')}
				</span>
			</div>

			<div className={styles.workspace}>
				<div
					className={`${styles.mapPane} ${mobilePane !== 'map' ? styles.hiddenMobile : ''}`}
				>
					<AdaptiveMapCanvas
						items={pinItems}
						selectedSlug={resolvedSelected?.slug ?? ''}
						onSelect={(slug) => setSelectedSlug(slug)}
						routePath={routePath}
						scrollWheelZoom={mode === 'full'}
						minHeight={mode === 'full' ? 600 : 490}
						fitOnRouteChange={activeRouteId ?? category}
						locale={locale}
						onEngineChange={setMapEngine}
					/>
					<span className={styles.engineBadge} aria-hidden="true">
						{mapEngine === 'google' ? tMap('engineGoogle') : tMap('engineOsm')}
					</span>
				</div>

				<div className={styles.sidebar}>
					{resolvedSelected ? (
						<article className={styles.previewCard} aria-label={tMap('selectedLabel')}>
							<div className={styles.previewMedia}>
								<picture>
									<source
										type="image/webp"
										srcSet={`${resolvedSelected.imageBase}-640.webp 640w, ${resolvedSelected.imageBase}-1200.webp 1200w`}
										sizes="(max-width: 960px) 100vw, 440px"
									/>
									<img
										src={`${resolvedSelected.imageBase}-1200.jpg`}
										alt={tPlaces(`${resolvedSelected.slug}.photoAlt`)}
										width={640}
										height={427}
										className={styles.previewImg}
									/>
								</picture>
								<span className={styles.previewBadge}>
									{tCat(resolvedSelected.category)} · {resolvedSelected.year}
								</span>
							</div>

							<div className={styles.previewBody}>
								<p className={styles.previewMeta}>
									{tPlaces(`${resolvedSelected.slug}.settlement`)} ·{' '}
									{resolvedSelected.distanceKm === 0
										? tMap('inTown')
										: tMap('distanceFromTown', {
												km: String(resolvedSelected.distanceKm),
											})}
								</p>
								<h3 className={styles.previewTitle}>
									{tPlaces(`${resolvedSelected.slug}.name`)}
								</h3>
								<p className={styles.previewDesc}>
									{tPlaces(`${resolvedSelected.slug}.shortDescription`)}
								</p>

								{safetyWarning ? (
									<p className={styles.safetyNote}>{safetyWarning}</p>
								) : null}

								<div className={styles.previewActions}>
									<Link
										href={`/places/${resolvedSelected.slug}`}
										className="btn btn-primary"
									>
										{tMap('openPlace')} →
									</Link>
									<CopyCoordsButton
										lat={resolvedSelected.lat}
										lng={resolvedSelected.lng}
										label={tMap('copyCoords')}
									/>
									<a
										href={googleMapsPlaceUrl(
											resolvedSelected.lat,
											resolvedSelected.lng,
										)}
										target="_blank"
										rel="noopener noreferrer"
										className={styles.extLink}
									>
										{tMap('openGoogleMaps')} ↗
									</a>
									<a
										href={`https://www.openstreetmap.org/?mlat=${resolvedSelected.lat}&mlon=${resolvedSelected.lng}#map=15/${resolvedSelected.lat}/${resolvedSelected.lng}`}
										target="_blank"
										rel="noopener noreferrer"
										className={styles.extLink}
									>
										{tMap('openOsm')} ↗
									</a>
								</div>
							</div>
						</article>
					) : (
						<div className={styles.emptyState}>
							<p>{tMap('emptyFilter')}</p>
							<button
								type="button"
								className="btn btn-secondary"
								onClick={() => handleCategoryClick('all')}
							>
								{tMap('resetFilter')}
							</button>
						</div>
					)}

					<div
						className={`${styles.listPanel} ${mobilePane !== 'list' ? styles.hiddenMobile : ''}`}
					>
						{pinItems.map((item) => {
							const active = item.place.slug === resolvedSelected?.slug;
							return (
								<button
									key={item.place.slug}
									type="button"
									onClick={() => {
										setSelectedSlug(item.place.slug);
										setMobilePane('map');
									}}
									className={`${styles.listItem} ${
										active ? styles.listItemActive : ''
									}`}
								>
									<span className={styles.listIndex}>
										{String(item.orderNumber).padStart(2, '0')}
									</span>
									<span className={styles.listInfo}>
										<span className={styles.listName}>{item.name}</span>
										<span className={styles.listSub}>
											{item.settlement} · {item.place.year}
										</span>
									</span>
								</button>
							);
						})}
					</div>
				</div>
			</div>
		</div>
	);
}

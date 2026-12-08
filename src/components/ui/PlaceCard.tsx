import {useTranslations} from 'next-intl';
import {Link} from '@/i18n/navigation';
import type {PlaceCategory, PlaceMeta} from '@/content/places';
import styles from './PlaceCard.module.css';

const CATEGORY_BADGE_CLASS: Record<PlaceCategory, string> = {
	archaeology: 'badge badge-amber',
	sacred: 'badge badge-brick',
	heritage: 'badge badge-ink',
	nature: 'badge badge-chalk',
	memory: 'badge badge-ink',
};

type PlaceCardProps = {
	place: PlaceMeta;
	indexNumber?: number;
	variant?: 'default' | 'featured';
};

export default function PlaceCard({place, indexNumber, variant = 'default'}: PlaceCardProps) {
	const tPlaces = useTranslations('places');
	const tCat = useTranslations('categories');
	const tMap = useTranslations('mapSection');

	const distanceLabel =
		place.distanceKm === 0
			? tMap('inTown')
			: tMap('distanceFromTown', {km: String(place.distanceKm)});

	const formattedIndex =
		typeof indexNumber === 'number' ? String(indexNumber).padStart(2, '0') : null;

	return (
		<Link
			href={`/places/${place.slug}`}
			className={`${styles.card} ${variant === 'featured' ? styles.featured : ''}`}
		>
			<div className={styles.plateFrame}>
				<div className={styles.media}>
					<picture>
						<source
							type="image/webp"
							srcSet={`${place.imageBase}-640.webp 640w, ${place.imageBase}-1200.webp 1200w`}
							sizes={
								variant === 'featured'
									? '(max-width: 820px) 100vw, 620px'
									: '(max-width: 720px) 100vw, 420px'
							}
						/>
						<img
							src={`${place.imageBase}-1200.jpg`}
							alt={tPlaces(`${place.slug}.photoAlt`)}
							width={640}
							height={427}
							loading="lazy"
							decoding="async"
							className={styles.image}
						/>
					</picture>
					<span className={styles.eraTag}>{place.year}</span>
				</div>
			</div>

			<div className={styles.body}>
				<div className={styles.metaRow}>
					<div className={styles.metaLeft}>
						{formattedIndex ? (
							<span className={styles.indexNum} aria-hidden="true">
								{formattedIndex}
							</span>
						) : null}
						<span className={CATEGORY_BADGE_CLASS[place.category]}>
							{tCat(place.category)}
						</span>
					</div>
					<span className={styles.settlement}>{tPlaces(`${place.slug}.settlement`)}</span>
				</div>

				<h3 className={styles.title}>{tPlaces(`${place.slug}.name`)}</h3>
				<p className={styles.desc}>{tPlaces(`${place.slug}.shortDescription`)}</p>

				<div className={styles.footerRow}>
					<span>{distanceLabel}</span>
					<span className={styles.readMore}>{tMap('openPlace')} →</span>
				</div>
			</div>
		</Link>
	);
}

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
};

export default function PlaceCard({place}: PlaceCardProps) {
	const tPlaces = useTranslations('places');
	const tCat = useTranslations('categories');
	const tMap = useTranslations('mapSection');

	const distanceLabel =
		place.distanceKm === 0
			? tMap('inTown')
			: tMap('distanceFromTown', {km: String(place.distanceKm)});

	return (
		<Link href={`/places/${place.slug}`} className={styles.card}>
			<div className={styles.media}>
				<picture>
					<source
						type="image/webp"
						srcSet={`${place.imageBase}-640.webp 640w, ${place.imageBase}-1200.webp 1200w`}
						sizes="(max-width: 720px) 100vw, 400px"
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

			<div className={styles.body}>
				<div className={styles.metaRow}>
					<span className={CATEGORY_BADGE_CLASS[place.category]}>
						{tCat(place.category)}
					</span>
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

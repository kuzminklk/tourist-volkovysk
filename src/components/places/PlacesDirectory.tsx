'use client';

import {useMemo, useState} from 'react';
import {useTranslations} from 'next-intl';
import {filterPlaces, PLACE_CATEGORIES, PLACES, type PlaceCategory} from '@/content/places';
import PlaceCard from '@/components/ui/PlaceCard';
import styles from './PlacesDirectory.module.css';

export default function PlacesDirectory() {
	const tCat = useTranslations('categories');
	const tSec = useTranslations('placesSection');
	const tPlaces = useTranslations('places');

	const [category, setCategory] = useState<PlaceCategory | 'all'>('all');
	const [query, setQuery] = useState('');

	const filtered = useMemo(
		() =>
			filterPlaces(PLACES, category, query, (place) =>
				[
					tPlaces(`${place.slug}.name`),
					tPlaces(`${place.slug}.settlement`),
					tPlaces(`${place.slug}.eraLabel`),
					tPlaces(`${place.slug}.shortDescription`),
				].join(' '),
			),
		[category, query, tPlaces],
	);

	return (
		<div>
			<div className={styles.controls}>
				<div className={styles.chips} role="group" aria-label={tSec('catalogTitle')}>
					<button
						type="button"
						onClick={() => setCategory('all')}
						className={`${styles.chip} ${category === 'all' ? styles.chipActive : ''}`}
					>
						{tCat('all')} ({PLACES.length})
					</button>
					{PLACE_CATEGORIES.map((cat) => {
						const count = PLACES.filter((p) => p.category === cat).length;
						return (
							<button
								key={cat}
								type="button"
								onClick={() => setCategory(cat)}
								className={`${styles.chip} ${category === cat ? styles.chipActive : ''}`}
							>
								{tCat(cat)} ({count})
							</button>
						);
					})}
				</div>

				<div className={styles.searchWrap}>
					<label htmlFor="places-search" className="sr-only">
						{tSec('searchLabel')}
					</label>
					<input
						id="places-search"
						type="search"
						value={query}
						onChange={(e) => setQuery(e.target.value)}
						placeholder={tSec('searchPlaceholder')}
						className={styles.searchInput}
					/>
				</div>
			</div>

			<p className={styles.countLine}>
				{tSec('countResults', {count: String(filtered.length)})}
			</p>

			{filtered.length > 0 ? (
				<div className={styles.grid}>
					{filtered.map((place, index) => (
						<PlaceCard key={place.slug} place={place} indexNumber={index + 1} />
					))}
				</div>
			) : (
				<div className={styles.empty}>
					<p>{tSec('emptySearch')}</p>
					<button
						type="button"
						className="btn btn-secondary"
						onClick={() => {
							setCategory('all');
							setQuery('');
						}}
					>
						{tSec('clearSearch')}
					</button>
				</div>
			)}
		</div>
	);
}

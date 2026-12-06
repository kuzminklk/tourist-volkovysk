'use client';

import {useState} from 'react';
import {useTranslations} from 'next-intl';
import styles from './CopyCoordsButton.module.css';

type CopyCoordsButtonProps = {
	lat: number;
	lng: number;
	label: string;
};

export default function CopyCoordsButton({lat, lng, label}: CopyCoordsButtonProps) {
	const tA11y = useTranslations('a11y');
	const [copied, setCopied] = useState(false);
	const coordsText = `${lat.toFixed(4)}, ${lng.toFixed(4)}`;

	async function handleCopy() {
		try {
			await navigator.clipboard.writeText(coordsText);
			setCopied(true);
			window.setTimeout(() => setCopied(false), 2200);
		} catch {
			setCopied(false);
		}
	}

	return (
		<>
			<button
				type="button"
				onClick={handleCopy}
				className={`${styles.btn} ${copied ? styles.copied : ''}`}
			>
				<span aria-hidden="true">{copied ? '✓' : '⌖'}</span>
				<span>{copied ? coordsText : label}</span>
			</button>
			<span className="sr-only" aria-live="polite">
				{copied ? tA11y('copiedCoords', {coords: coordsText}) : ''}
			</span>
		</>
	);
}

import type {ReactNode} from 'react';
import styles from './SectionHeading.module.css';

type SectionHeadingProps = {
	numeral: string;
	label: string;
	title: string;
	italic?: string;
	lead?: string;
	action?: ReactNode;
	dark?: boolean;
};

export default function SectionHeading({
	numeral,
	label,
	title,
	italic,
	lead,
	action,
	dark = false,
}: SectionHeadingProps) {
	return (
		<header className={`${styles.heading} ${dark ? styles.dark : ''}`}>
			<div className={styles.metaCol}>
				<span className={styles.numeral} aria-hidden="true">
					{numeral}
				</span>
				<span className={styles.rule} aria-hidden="true" />
				<span className={styles.label}>{label}</span>
			</div>

			<div className={styles.mainCol}>
				<div className={styles.titleRow}>
					<h2 className={styles.title}>
						<span>{title}</span>
						{italic ? <em className={styles.italic}> {italic}</em> : null}
					</h2>
					{action ? <div className={styles.action}>{action}</div> : null}
				</div>
				{lead ? <p className={styles.lead}>{lead}</p> : null}
			</div>
		</header>
	);
}

'use client';

import {useState} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {Link, usePathname} from '@/i18n/navigation';
import {localeNames, locales, type Locale} from '@/i18n/routing';
import {mainNav} from '@/lib/site';
import {WolfCompassMark} from '@/components/brand/WolfCompassMark';
import styles from './Header.module.css';

export default function Header() {
	const t = useTranslations('nav');
	const tA11y = useTranslations('a11y');
	const locale = useLocale() as Locale;
	const pathname = usePathname();
	const [menuOpen, setMenuOpen] = useState(false);

	const isActive = (href: string) =>
		pathname === href || (href !== '/' && pathname.startsWith(`${href}/`));

	return (
		<header className={styles.header}>
			<div className={`container ${styles.inner}`}>
				<Link href="/" className={styles.brand} onClick={() => setMenuOpen(false)}>
					<WolfCompassMark className={styles.brandMark} />
					<span className={styles.brandText}>
						<span className={styles.brandTitle}>{t('brand')}</span>
						<span className={styles.brandTagline}>{t('tagline')}</span>
					</span>
				</Link>

				<nav className={styles.navDesktop} aria-label={tA11y('primaryNav')}>
					{mainNav.map((item) => {
						const active = isActive(item.href);
						return (
							<Link
								key={item.key}
								href={item.href}
								aria-current={active ? 'page' : undefined}
								className={`${styles.navLink} ${active ? styles.navLinkActive : ''}`}
							>
								{t(item.key)}
							</Link>
						);
					})}
				</nav>

				<div className={styles.controls}>
					<div
						className={styles.locales}
						role="group"
						aria-label={tA11y('languageSwitcher')}
					>
						{locales.map((targetLocale) => {
							const active = targetLocale === locale;
							return (
								<Link
									key={targetLocale}
									href={pathname || '/'}
									locale={targetLocale}
									lang={targetLocale}
									aria-current={active ? 'true' : undefined}
									title={localeNames[targetLocale].native}
									className={`${styles.localeLink} ${active ? styles.localeActive : ''}`}
								>
									{localeNames[targetLocale].short}
								</Link>
							);
						})}
					</div>

					<button
						type="button"
						className={styles.menuButton}
						aria-expanded={menuOpen}
						aria-label={menuOpen ? tA11y('mobileMenuClose') : tA11y('mobileMenuOpen')}
						onClick={() => setMenuOpen((prev) => !prev)}
					>
						<svg
							width="20"
							height="20"
							viewBox="0 0 24 24"
							fill="none"
							aria-hidden="true"
						>
							{menuOpen ? (
								<path
									d="M6 6L18 18M18 6L6 18"
									stroke="currentColor"
									strokeWidth="2"
									strokeLinecap="round"
								/>
							) : (
								<path
									d="M4 7H20M4 12H20M4 17H20"
									stroke="currentColor"
									strokeWidth="2"
									strokeLinecap="round"
								/>
							)}
						</svg>
					</button>
				</div>
			</div>

			{menuOpen ? (
				<nav className={styles.mobileDrawer} aria-label={tA11y('primaryNav')}>
					{mainNav.map((item) => {
						const active = isActive(item.href);
						return (
							<Link
								key={item.key}
								href={item.href}
								aria-current={active ? 'page' : undefined}
								className={`${styles.mobileLink} ${active ? styles.mobileLinkActive : ''}`}
								onClick={() => setMenuOpen(false)}
							>
								{t(item.key)}
							</Link>
						);
					})}
				</nav>
			) : null}
		</header>
	);
}

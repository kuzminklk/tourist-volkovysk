'use client';

import {useEffect, useRef, useState} from 'react';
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
	const [langMenuOpen, setLangMenuOpen] = useState(false);
	const langMenuRef = useRef<HTMLDivElement | null>(null);

	useEffect(() => {
		if (!langMenuOpen) return;

		function handlePointerDown(event: PointerEvent) {
			if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
				setLangMenuOpen(false);
			}
		}

		function handleKeyDown(event: KeyboardEvent) {
			if (event.key === 'Escape') {
				setLangMenuOpen(false);
			}
		}

		document.addEventListener('pointerdown', handlePointerDown);
		document.addEventListener('keydown', handleKeyDown);
		return () => {
			document.removeEventListener('pointerdown', handlePointerDown);
			document.removeEventListener('keydown', handleKeyDown);
		};
	}, [langMenuOpen]);

	const isActive = (href: string) =>
		pathname === href || (href !== '/' && pathname.startsWith(`${href}/`));

	return (
		<header className={styles.header}>
			<div className={`container ${styles.inner}`}>
				<Link
					href="/"
					className={styles.brand}
					onClick={() => {
						setMenuOpen(false);
						setLangMenuOpen(false);
					}}
				>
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
					<div className={styles.langDropdown} ref={langMenuRef}>
						<button
							type="button"
							className={styles.langTrigger}
							aria-haspopup="true"
							aria-expanded={langMenuOpen}
							aria-label={tA11y('languageSwitcher')}
							onClick={() => setLangMenuOpen((prev) => !prev)}
						>
							<svg
								width="16"
								height="16"
								viewBox="0 0 24 24"
								fill="none"
								aria-hidden="true"
								className={styles.langIcon}
							>
								<circle
									cx="12"
									cy="12"
									r="9"
									stroke="currentColor"
									strokeWidth="1.7"
								/>
								<path
									d="M3.6 9H20.4M3.6 15H20.4M12 3C14.5 5.6 15.8 8.7 15.8 12C15.8 15.3 14.5 18.4 12 21C9.5 18.4 8.2 15.3 8.2 12C8.2 8.7 9.5 5.6 12 3Z"
									stroke="currentColor"
									strokeWidth="1.7"
								/>
							</svg>
							<span>{localeNames[locale].native}</span>
							<svg
								width="14"
								height="14"
								viewBox="0 0 24 24"
								fill="none"
								aria-hidden="true"
								className={`${styles.langChevron} ${langMenuOpen ? styles.langChevronOpen : ''}`}
							>
								<path
									d="M6 9L12 15L18 9"
									stroke="currentColor"
									strokeWidth="2"
									strokeLinecap="round"
									strokeLinejoin="round"
								/>
							</svg>
						</button>

						{langMenuOpen ? (
							<div
								className={styles.langMenu}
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
											className={`${styles.langOption} ${active ? styles.langOptionActive : ''}`}
											onClick={() => setLangMenuOpen(false)}
										>
											<span>{localeNames[targetLocale].native}</span>
											{active ? <span aria-hidden="true">✓</span> : null}
										</Link>
									);
								})}
							</div>
						) : null}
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

					<div
						className={styles.mobileLangSection}
						role="group"
						aria-label={tA11y('languageSwitcher')}
					>
						<p className={styles.mobileLangHeading}>{t('languageLabel')}</p>
						<div className={styles.mobileLangList}>
							{locales.map((targetLocale) => {
								const active = targetLocale === locale;
								return (
									<Link
										key={targetLocale}
										href={pathname || '/'}
										locale={targetLocale}
										lang={targetLocale}
										aria-current={active ? 'true' : undefined}
										className={`${styles.mobileLangLink} ${active ? styles.mobileLangActive : ''}`}
										onClick={() => setMenuOpen(false)}
									>
										<span>{localeNames[targetLocale].native}</span>
										{active ? <span aria-hidden="true">✓</span> : null}
									</Link>
								);
							})}
						</div>
					</div>
				</nav>
			) : null}
		</header>
	);
}

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiMenu, FiX, FiPhone } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/site-config';
import styles from './Navbar.module.css';

const navLinks = [
  { label: 'Flats', href: '/flats' },
  { label: 'Areas', href: '/areas' },
  { label: 'Services', href: '/services' },
  { label: 'Tools', href: '/tools' },
  { label: 'Guides', href: '/guides' },
  { label: 'About', href: '/about' },
];

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const solidHeader = scrolled || !isHome;

  const handleConsultClick = (e) => {
    setMenuOpen(false);
    if (isHome) {
      e.preventDefault();
      document.querySelector('#lead-form')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`${styles.navbar} ${solidHeader ? styles.scrolled : ''}`} aria-label="Primary navigation">
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoIcon} aria-hidden="true">⬡</span>
          <span className={styles.logoText}>
            MM<span className={styles.logoAccent}> Properties</span>
          </span>
        </Link>

        <div id="primary-navigation" className={`${styles.navLinks} ${menuOpen ? styles.navLinksOpen : ''}`}>
          {navLinks.map((link) => {
            const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={styles.navLink}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            );
          })}
          <div className={styles.mobileActions}>
            <a
              href={getWhatsAppUrl()}
              className={styles.whatsappBtn}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp /> Chat on WhatsApp
            </a>
            <Link
              href={isHome ? '#lead-form' : '/contact'}
              className={`btn-primary ${styles.mobileCta}`}
              onClick={handleConsultClick}
            >
              Book Free Consultation
            </Link>
          </div>
        </div>

        <div className={styles.actions}>
          <a href={SITE_CONFIG.phoneHref} className={styles.phoneBtn} aria-label={`Call ${SITE_CONFIG.brandName}`}>
            <FiPhone />
          </a>
          <Link
            href={isHome ? '#lead-form' : '/contact'}
            className={styles.ctaBtn}
            onClick={handleConsultClick}
          >
            Free Consultation
          </Link>
          <button
            className={styles.menuBtn}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            type="button"
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
      {menuOpen && <div className={styles.overlay} onClick={() => setMenuOpen(false)} />}
    </nav>
  );
}

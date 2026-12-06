'use client';

import { useState, useEffect } from 'react';
import { FiMenu, FiX, FiPhone } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import styles from './Navbar.module.css';

const navLinks = [
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Services', href: '#services' },
    { label: 'Areas', href: '#areas' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'FAQ', href: '#faq' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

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

    const handleNavClick = (e, href) => {
        e.preventDefault();
        setMenuOpen(false);
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
            <div className={styles.container}>
                <a href="/" className={styles.logo}>
                    <span className={styles.logoIcon}>⬡</span>
                    <span className={styles.logoText}>MM<span className={styles.logoAccent}> Properties</span></span>
                </a>

                <div id="primary-navigation" className={`${styles.navLinks} ${menuOpen ? styles.navLinksOpen : ''}`}>
                    {navLinks.map(link => (
                        <a
                            key={link.href}
                            href={link.href}
                            className={styles.navLink}
                            onClick={(e) => handleNavClick(e, link.href)}
                        >
                            {link.label}
                        </a>
                    ))}
                    <div className={styles.mobileActions}>
                        <a href="https://wa.me/91XXXXXXXXXX?text=Hi%20MM%20Properties!%20I'm%20looking%20for%20property%20in%20Mumbai." className={styles.whatsappBtn}>
                            <FaWhatsapp /> Chat on WhatsApp
                        </a>
                        <a href="#lead-form" className={`btn-primary ${styles.mobileCta}`} onClick={(e) => handleNavClick(e, '#lead-form')}>
                            Book Free Consultation
                        </a>
                    </div>
                </div>

                <div className={styles.actions}>
                    <a href="tel:+91XXXXXXXXXX" className={styles.phoneBtn}>
                        <FiPhone />
                    </a>
                    <a
                        href="#lead-form"
                        className={styles.ctaBtn}
                        onClick={(e) => handleNavClick(e, '#lead-form')}
                    >
                        Free Consultation
                    </a>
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

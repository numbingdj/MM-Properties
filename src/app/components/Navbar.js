'use client';

import { useState, useEffect } from 'react';
import { FiSearch, FiMenu, FiX, FiPhone } from 'react-icons/fi';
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
                    <span className={styles.logoText}>PropSmart<span className={styles.logoAccent}> Mumbai</span></span>
                </a>

                <div className={`${styles.navLinks} ${menuOpen ? styles.navLinksOpen : ''}`}>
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
                        <a href="https://wa.me/91XXXXXXXXXX?text=Hi%20PropSmart!%20I'm%20looking%20for%20property%20in%20Mumbai." className={styles.whatsappBtn}>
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
                        aria-label="Toggle menu"
                    >
                        {menuOpen ? <FiX /> : <FiMenu />}
                    </button>
                </div>
            </div>
            {menuOpen && <div className={styles.overlay} onClick={() => setMenuOpen(false)} />}
        </nav>
    );
}

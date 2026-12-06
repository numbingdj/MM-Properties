'use client';

import { useState, useEffect } from 'react';
import { FiPhone } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import styles from './MobileStickyBar.module.css';

export default function MobileStickyBar() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setVisible(window.scrollY > 600);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    if (!visible) return null;

    return (
        <div className={styles.bar}>
            <a href="tel:+919969401763" className={styles.callBtn}>
                <FiPhone /> Call Now
            </a>
            <a href="#lead-form" className={styles.consultBtn} onClick={(e) => {
                e.preventDefault();
                document.querySelector('#lead-form')?.scrollIntoView({ behavior: 'smooth' });
            }}>
                Book Free Consultation
            </a>
        </div>
    );
}

'use client';

import { FiArrowRight } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import styles from './InlineCTA.module.css';

export default function InlineCTA({
    headline = "Still exploring? Talk to an expert — it's free",
    variant = 'default'
}) {
    return (
        <div className={`${styles.cta} ${variant === 'dark' ? styles.dark : ''}`}>
            <div className="container">
                <div className={styles.inner}>
                    <p className={styles.headline}>{headline}</p>
                    <div className={styles.actions}>
                        <a href="#lead-form" className={styles.primaryBtn} onClick={(e) => {
                            e.preventDefault();
                            document.querySelector('#lead-form')?.scrollIntoView({ behavior: 'smooth' });
                        }}>
                            Book Free Call <FiArrowRight />
                        </a>
                        <a href="https://wa.me/919969401763?text=Hi%20MM%20Properties!%20I'm%20looking%20for%20property%20in%20Mumbai." className={styles.whatsappBtn} target="_blank" rel="noopener noreferrer">
                            <FaWhatsapp /> WhatsApp Us
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}

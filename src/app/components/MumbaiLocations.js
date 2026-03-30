'use client';

import { motion } from 'framer-motion';
import { FiArrowRight, FiTrendingUp } from 'react-icons/fi';
import styles from './MumbaiLocations.module.css';

const areas = [
    { name: 'Dahisar', type: 'Core', priceRange: '₹70L – ₹1.8 Cr', growth: '+18%', highlights: 'Metro 2A, AAI land unlocking', emoji: '🏗️' },
    { name: 'Borivali', type: 'Core', priceRange: '₹90L – ₹2.5 Cr', growth: '+22%', highlights: 'National Park, Thane tunnel', emoji: '🌳' },
    { name: 'Kandivali', type: 'Core', priceRange: '₹80L – ₹2.2 Cr', growth: '+20%', highlights: '53 societies redeveloping', emoji: '🏢' },
    { name: 'Malad', type: 'Core', priceRange: '₹1 Cr – ₹3 Cr', growth: '+16%', highlights: 'Mindspace IT hub, Metro connected', emoji: '💼' },
    { name: 'Goregaon', type: 'Expansion', priceRange: '₹1.2 Cr – ₹4 Cr', growth: '+24%', highlights: 'Film City, Oberoi Garden City', emoji: '🎬' },
    { name: 'Mira Road', type: 'Expansion', priceRange: '₹50L – ₹1.5 Cr', growth: '+30%', highlights: 'Metro Line 9 coming, affordable', emoji: '🚇' },
    { name: 'Bhayander', type: 'Expansion', priceRange: '₹45L – ₹1.2 Cr', growth: '+25%', highlights: 'Coastal road, rapid growth', emoji: '🌊' },
    { name: 'Andheri West', type: 'Premium', priceRange: '₹1.5 Cr – ₹5 Cr', growth: '+15%', highlights: 'Versova beach, premium lifestyle', emoji: '✨' },
];

export default function MumbaiLocations() {
    return (
        <section className={`section ${styles.section}`} id="areas">
            <div className="container">
                <div className="section-header">
                    <span className="section-badge">Mumbai Micro-Markets</span>
                    <h2 className="section-title">Areas We Specialize In</h2>
                    <p className="section-subtitle">
                        Deep on-ground knowledge of every lane, builder & project in Mumbai&apos;s Western Suburbs.
                    </p>
                </div>

                <div className={styles.grid}>
                    {areas.map((area, i) => (
                        <motion.div
                            key={i}
                            className={styles.card}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-30px' }}
                            transition={{ duration: 0.4, delay: i * 0.05 }}
                        >
                            <div className={styles.cardTop}>
                                <span className={styles.emoji}>{area.emoji}</span>
                                <span className={`${styles.badge} ${styles[area.type.toLowerCase()]}`}>{area.type}</span>
                            </div>
                            <h3 className={styles.areaName}>{area.name}</h3>
                            <p className={styles.priceRange}>{area.priceRange}</p>
                            <p className={styles.highlights}>{area.highlights}</p>
                            <div className={styles.growth}>
                                <FiTrendingUp />
                                <span>{area.growth} YoY growth</span>
                            </div>
                            <a href="#lead-form" className={styles.cardLink}>
                                Explore {area.name} <FiArrowRight />
                            </a>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

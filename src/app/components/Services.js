'use client';

import { motion } from 'framer-motion';
import { FiHome, FiFileText, FiTrendingUp, FiUsers, FiArrowRight } from 'react-icons/fi';
import styles from './Services.module.css';

const services = [
    {
        icon: <FiHome />,
        title: 'Guided Home Buying',
        desc: 'End-to-end property search & purchase guidance. From shortlisting to registration, we handle everything.',
        features: ['Personalised shortlisting', 'Site visit coordination', 'Builder verification', 'Documentation support'],
        color: '#ff6b35',
    },
    {
        icon: <FiFileText />,
        title: 'Property Reports',
        desc: 'Comprehensive 80+ data point analysis on any property you\'re considering. Know before you commit.',
        features: ['Floor plan analysis', 'Legal due diligence', 'Construction quality', 'Location assessment'],
        color: '#3b82f6',
    },
    {
        icon: <FiTrendingUp />,
        title: 'Fair Price Analysis',
        desc: 'Data-driven pricing assessment so you never overpay. Compare with similar projects in the micro-market.',
        features: ['Market rate comparison', 'Hidden cost breakdown', 'Appreciation forecast', 'Negotiation report'],
        color: '#10b981',
    },
    {
        icon: <FiUsers />,
        title: 'Smart Negotiation',
        desc: 'Our experts negotiate on your behalf using market intelligence. Average savings: ₹4.8 Lakhs.',
        features: ['Price benchmarking', 'Offer structuring', 'Builder negotiation', 'Best deal guarantee'],
        color: '#8b5cf6',
    },
];

export default function Services() {
    return (
        <section className="section" id="services">
            <div className="container">
                <div className="section-header">
                    <span className="section-badge">Our Services</span>
                    <h2 className="section-title">Everything You Need to Buy Smart</h2>
                    <p className="section-subtitle">
                        From the first search to your housewarming party — we&apos;ve got every step covered.
                    </p>
                </div>

                <div className={styles.grid}>
                    {services.map((service, i) => (
                        <motion.div
                            key={i}
                            className={styles.card}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-50px' }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                        >
                            <div className={styles.iconBox} style={{ background: `${service.color}12`, color: service.color }}>
                                {service.icon}
                            </div>
                            <h3 className={styles.cardTitle}>{service.title}</h3>
                            <p className={styles.cardDesc}>{service.desc}</p>
                            <ul className={styles.features}>
                                {service.features.map((f, j) => (
                                    <li key={j}><span className={styles.checkmark}>✓</span> {f}</li>
                                ))}
                            </ul>
                            <a href="#lead-form" className={styles.cardLink}>
                                Learn More <FiArrowRight />
                            </a>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

'use client';

import { motion } from 'framer-motion';
import { FiMessageSquare, FiSearch, FiEye, FiShield, FiDollarSign, FiCheckCircle } from 'react-icons/fi';
import styles from './HowItWorks.module.css';

const steps = [
    {
        icon: <FiMessageSquare />,
        title: 'Tell Us Your Dream',
        desc: 'Share your budget, preferred location & family needs. We\'ll tailor the search to your priorities.',
        color: '#ff6b35'
    },
    {
        icon: <FiSearch />,
        title: 'Curated Shortlist',
        desc: 'Get handpicked options sorted by budget, builder reputation & neighbourhood quality.',
        color: '#3b82f6'
    },
    {
        icon: <FiEye />,
        title: 'Expert Site Visits',
        desc: 'Visit properties with our market experts who assess construction quality, ventilation & more.',
        color: '#10b981'
    },
    {
        icon: <FiShield />,
        title: 'Risk Analysis',
        desc: 'Get legal verification, RERA checks, builder history & hidden cost analysis for your shortlisted properties.',
        color: '#8b5cf6'
    },
    {
        icon: <FiDollarSign />,
        title: 'Smart Negotiation',
        desc: 'We benchmark comparable registered transactions and negotiate on your behalf to secure transparent, fair terms.',
        color: '#f59e0b'
    },
    {
        icon: <FiCheckCircle />,
        title: 'Confident Booking',
        desc: 'Complete legal paperwork, home loan processing & registry with zero stress.',
        color: '#ef4444'
    },
];

export default function HowItWorks() {
    return (
        <section className={`section ${styles.section}`} id="how-it-works">
            <div className="container">
                <div className="section-header">
                    <span className="section-badge">Your Journey</span>
                    <h2 className="section-title">How MM Properties Works</h2>
                    <p className="section-subtitle">
                        6 simple steps from your first call to housewarming. We handle the complexity so you don&apos;t have to.
                    </p>
                </div>

                <div className={styles.grid}>
                    {steps.map((step, i) => (
                        <motion.div
                            key={i}
                            className={styles.card}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-50px' }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                        >
                            <div className={styles.stepNumber}>0{i + 1}</div>
                            <div className={styles.iconBox} style={{ background: `${step.color}15`, color: step.color }}>
                                {step.icon}
                            </div>
                            <h3 className={styles.cardTitle}>{step.title}</h3>
                            <p className={styles.cardDesc}>{step.desc}</p>
                            {i < steps.length - 1 && <div className={styles.connector} />}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

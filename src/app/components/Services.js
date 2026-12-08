'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiHome, FiFileText, FiTrendingUp, FiUsers, FiArrowRight } from 'react-icons/fi';
import styles from './Services.module.css';

const services = [
  {
    slug: 'guided-home-buying',
    icon: <FiHome />,
    title: 'Guided Home Buying',
    desc: 'End-to-end property search & purchase guidance. From filtered shortlisting to registration, we coordinate every step.',
    features: ['Personalised shortlisting', 'Site visit coordination', 'Builder verification', 'Documentation support'],
    color: '#ff6b35',
  },
  {
    slug: 'property-reports',
    icon: <FiFileText />,
    title: 'Property Reports',
    desc: 'Structured 80-point evaluation across 8 categories on any property you are considering—know the facts before committing.',
    features: ['Floor plan & carpet analysis', 'RERA & legal due diligence', 'Construction checklist', 'All-inclusive cost audit'],
    color: '#3b82f6',
  },
  {
    slug: 'fair-price-analysis',
    icon: <FiTrendingUp />,
    title: 'Fair Price Analysis',
    desc: 'Comparable-transaction pricing assessment so you never overpay. Benchmark similar projects in the micro-market.',
    features: ['Market rate comparison', 'Hidden cost breakdown', 'Carpet efficiency check', 'Target offer range'],
    color: '#10b981',
  },
  {
    slug: 'smart-negotiation',
    icon: <FiUsers />,
    title: 'Smart Negotiation',
    desc: 'Our advisors negotiate on your behalf using local market intelligence. Every offer is structured around verified comps.',
    features: ['Price benchmarking', 'Offer structuring', 'Builder & seller negotiation', 'Written cost-sheet lock-in'],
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
            From your initial shortlist to legal verification and registration — explore each advisory service in detail.
          </p>
        </div>

        <div className={styles.grid}>
          {services.map((service, i) => (
            <motion.div
              key={service.slug}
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
                {service.features.map((f) => (
                  <li key={f}>
                    <span className={styles.checkmark}>✓</span> {f}
                  </li>
                ))}
              </ul>
              <Link href={`/services/${service.slug}`} className={styles.cardLink}>
                Explore {service.title} <FiArrowRight />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

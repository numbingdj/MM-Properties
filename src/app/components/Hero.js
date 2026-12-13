'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { HiOutlineShieldCheck } from 'react-icons/hi';
import ConsultationForm from './ConsultationForm';
import styles from './Hero.module.css';

const stats = [
  { value: 'RERA', label: 'A51800020919' },
  { value: 'One', label: 'Dedicated Advisor' },
  { value: '8', label: 'Western Suburbs' },
  { value: '80-Pt', label: 'Property Audit' },
];

export default function Hero() {
  return (
    <section className={styles.hero} id="lead-form">
      <div className={styles.bgPattern} />
      <div className={styles.bgGlow} />

      <div className={`container ${styles.container}`}>
        <div className={styles.content}>
          <div>
            <div className={styles.trustBadge}>
              <HiOutlineShieldCheck />
              <span>MahaRERA Verified Consultant &bull; A51800020919</span>
            </div>
          </div>

          <h1 className={styles.title}>
            Find the right home in
            <span className={styles.highlight}> Mumbai&rsquo;s Western Suburbs.</span>
          </h1>

          <p className={styles.subtitle}>
            Independent real estate guidance across Dahisar, Borivali, Kandivali, Malad, Goregaon, and Andheri West. Compare, verify, and negotiate with a specialist beside you.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '28px' }}>
            <Link
              href="/flats"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '12px 20px',
                borderRadius: '8px',
                background: 'rgba(255, 255, 255, 0.12)',
                border: '1px solid rgba(255, 255, 255, 0.28)',
                color: '#fff',
                fontSize: '14px',
                fontWeight: 700,
              }}
            >
              Browse Verified Flats <FiArrowRight />
            </Link>
            <Link
              href="/tools/stamp-duty-calculator"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '12px 18px',
                borderRadius: '8px',
                color: '#caa66a',
                fontSize: '14px',
                fontWeight: 600,
              }}
            >
              Stamp Duty Calculator <FiArrowRight />
            </Link>
          </div>

          <div className={styles.statsGrid}>
            {stats.map((stat) => (
              <div key={stat.label} className={styles.statItem}>
                <div className={styles.statValue}>{stat.value}</div>
                <div className={styles.statLabel}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          className={styles.formWrapper}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <ConsultationForm leadSource="homepage_hero_form" />
        </motion.div>
      </div>
    </section>
  );
}

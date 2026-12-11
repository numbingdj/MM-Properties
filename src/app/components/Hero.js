'use client';

import { motion } from 'framer-motion';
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

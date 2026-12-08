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
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className={styles.trustBadge}>
              <HiOutlineShieldCheck />
              <span>MahaRERA Verified Consultant &bull; A51800020919</span>
            </div>
          </motion.div>

          <motion.h1
            className={styles.title}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Find the right home,
            <span className={styles.highlight}> with less guesswork.</span>
          </motion.h1>

          <motion.p
            className={styles.subtitle}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Independent property guidance across Mumbai&apos;s Western Suburbs—from Dahisar and Borivali to Kandivali, Malad, and Andheri West. Compare, verify, and negotiate with a specialist beside you.
          </motion.p>

          <motion.div
            className={styles.statsGrid}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {stats.map((stat) => (
              <div key={stat.label} className={styles.statItem}>
                <div className={styles.statValue}>{stat.value}</div>
                <div className={styles.statLabel}>{stat.label}</div>
              </div>
            ))}
          </motion.div>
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

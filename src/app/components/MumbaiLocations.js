'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiArrowRight, FiMapPin } from 'react-icons/fi';
import { AREAS } from '@/data/areas';
import styles from './MumbaiLocations.module.css';

export default function MumbaiLocations() {
  return (
    <section className={`section ${styles.section}`} id="areas">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Mumbai Micro-Markets</span>
          <h2 className="section-title">Areas We Specialize In</h2>
          <p className="section-subtitle">
            On-ground guidance across every major Western Suburbs micro-market—compare East vs. West connectivity, carpet efficiency, and RERA checks.
          </p>
        </div>

        <div className={styles.grid}>
          {AREAS.map((area, i) => {
            const badgeClass = area.corridor.includes('Core')
              ? styles.core
              : area.corridor.includes('Premium')
                ? styles.premium
                : styles.expansion;
            return (
              <motion.div
                key={area.slug}
                className={styles.card}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <div className={styles.cardTop}>
                  <span className={styles.emoji} aria-hidden="true">
                    <FiMapPin />
                  </span>
                  <span className={`${styles.badge} ${badgeClass}`}>{area.corridor.replace(' Corridor', '')}</span>
                </div>
                <h3 className={styles.areaName}>{area.name}</h3>
                <p className={styles.highlights}>{area.tagline}</p>
                <div className={styles.growth}>
                  <span>{area.formats[0]} &middot; {area.formats[1]}</span>
                </div>
                <Link href={`/areas/${area.slug}`} className={styles.cardLink}>
                  Explore {area.name} Guide <FiArrowRight />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

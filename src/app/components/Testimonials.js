'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import styles from './Testimonials.module.css';

const pillars = [
  {
    id: 1,
    name: 'Clear Shortlisting',
    location: 'Options matched to budget, commute & carpet area',
    quote:
      'Your shortlist prioritises projects that genuinely fit your requirements instead of pushing the largest available builder inventory.',
  },
  {
    id: 2,
    name: 'Document-Led Decisions',
    location: 'MahaRERA, legal & all-inclusive cost checks',
    quote:
      'You receive a structured 80-point view of approvals, carpet efficiency, hidden charges, and open questions before committing a token.',
  },
  {
    id: 3,
    name: 'One Dedicated Advisor',
    location: 'Consistent point of contact from search to registration',
    quote:
      'Shortlisting, site visits, fair price benchmarking, negotiation, and legal coordination happen through one advisor with zero spam calls.',
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % pillars.length);
  }, []);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + pillars.length) % pillars.length);
  };

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [paused, nextSlide]);

  return (
    <section className={`section ${styles.section}`} id="testimonials">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Advisory Standard</span>
          <h2 className="section-title">What Working With Us Looks Like</h2>
          <p className="section-subtitle">
            A clear, document-led process at every stage of your Mumbai property search.
          </p>
        </div>

        <div
          className={styles.sliderContainer}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <button onClick={prevSlide} className={styles.navBtn} aria-label="Previous advisory standard" type="button">
            <FiChevronLeft />
          </button>

          <div className={styles.testimonialWrapper}>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className={styles.testimonialCard}
              >
                <p className={styles.quote}>&ldquo;{pillars[currentIndex].quote}&rdquo;</p>
                <div className={styles.authorInfo}>
                  <div className={styles.authorAvatar} aria-hidden="true">
                    {pillars[currentIndex].name.charAt(0)}
                  </div>
                  <div>
                    <h3 className={styles.authorName}>{pillars[currentIndex].name}</h3>
                    <p className={styles.authorRole}>{pillars[currentIndex].location}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <button onClick={nextSlide} className={styles.navBtn} aria-label="Next advisory standard" type="button">
            <FiChevronRight />
          </button>
        </div>

        <div className={styles.dots}>
          {pillars.map((item, i) => (
            <button
              key={item.id}
              type="button"
              className={`${styles.dot} ${i === currentIndex ? styles.activeDot : ''}`}
              onClick={() => setCurrentIndex(i)}
              aria-label={`View ${item.name}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

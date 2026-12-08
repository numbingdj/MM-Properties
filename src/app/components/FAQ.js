'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronDown } from 'react-icons/fi';
import { HOME_FAQS } from '@/data/areas';
import styles from './FAQ.module.css';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="section" id="faq">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">FAQs</span>
          <h2 className="section-title">Common Questions</h2>
          <p className="section-subtitle">
            Clear answers about working with MM Properties across Mumbai’s Western Suburbs.
          </p>
        </div>

        <div className={styles.faqWrapper}>
          {HOME_FAQS.map((faq, i) => (
            <div key={faq.question} className={`${styles.faqItem} ${openIndex === i ? styles.open : ''}`}>
              <button
                id={`faq-question-${i}`}
                className={styles.questionBtn}
                onClick={() => toggleFAQ(i)}
                aria-expanded={openIndex === i}
                aria-controls={`faq-answer-${i}`}
                type="button"
              >
                <span>{faq.question}</span>
                <FiChevronDown className={`${styles.chevron} ${openIndex === i ? styles.rotate : ''}`} />
              </button>

              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    id={`faq-answer-${i}`}
                    role="region"
                    aria-labelledby={`faq-question-${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className={styles.answerWrapper}
                  >
                    <div className={styles.answer}>{faq.answer}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

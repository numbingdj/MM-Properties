'use client';

import { useState } from 'react';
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
          {HOME_FAQS.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={faq.question} className={`${styles.faqItem} ${isOpen ? styles.open : ''}`}>
                <button
                  id={`faq-question-${i}`}
                  className={styles.questionBtn}
                  onClick={() => toggleFAQ(i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${i}`}
                  type="button"
                >
                  <span>{faq.question}</span>
                  <FiChevronDown className={`${styles.chevron} ${isOpen ? styles.rotate : ''}`} />
                </button>

                <div
                  id={`faq-answer-${i}`}
                  role="region"
                  aria-labelledby={`faq-question-${i}`}
                  aria-hidden={!isOpen}
                  className={`${styles.answerWrapper} ${isOpen ? styles.answerOpen : ''}`}
                >
                  <div className={styles.answerInner}>
                    <div className={styles.answer}>{faq.answer}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

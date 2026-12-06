'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronDown } from 'react-icons/fi';
import styles from './FAQ.module.css';

const faqs = [
    {
        question: "Do you charge brokerage from buyers?",
        answer: "No. In primary market (new projects), our fees are paid by the developer, just like any other channel partner. However, unlike regular brokers, we work entirely for YOUR interests and help you save money through negotiation. For resale properties, standard market brokerage applies but with added legal due diligence."
    },
    {
        question: "Why shouldn't I just go directly to the builder's sales office?",
        answer: "A builder's sales team's job is to sell you their project at the highest possible price. They won't tell you about construction delays, legal issues, or better projects next door. MM Properties consultants represent YOU. We compare multiple projects objectively, highlight the red flags, and negotiate a better deal using bulk-buying power."
    },
    {
        question: "Which areas in the Western Suburbs do you cover?",
        answer: "Our core expertise lies in the Dahisar to Malad corridor (Dahisar, Borivali, Kandivali, Malad). We also assist clients looking to expand their search to Goregaon, Mira Road, Bhayander, and Andheri."
    },
    {
        question: "How does your 'Fair Price Analysis' work?",
        answer: "Before you make an offer, we pull data on recent actual transactions (not just quoted prices) in that specific building and micro-market. We analyze carpet area efficiency, floor premiums, and hidden charges (like legal fees, advance maintenance) to tell you exactly what the property is worth."
    },
    {
        question: "Do you help with home loans and legal verification?",
        answer: "Yes, absolutely. We have an empanelled team of RERA-registered lawyers who check the title search report, encumbrance certificate, and builder-buyer agreement. We also help you secure the lowest home loan interest rates through our banking partners."
    }
];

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
                        Everything you need to know about working with MM Properties.
                    </p>
                </div>

                <div className={styles.faqWrapper}>
                    {faqs.map((faq, i) => (
                        <div key={i} className={`${styles.faqItem} ${openIndex === i ? styles.open : ''}`}>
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
                                        <div className={styles.answer}>
                                            {faq.answer}
                                        </div>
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

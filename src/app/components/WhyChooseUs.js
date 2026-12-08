'use client';

import { motion } from 'framer-motion';
import { FiCheck, FiX } from 'react-icons/fi';
import styles from './WhyChooseUs.module.css';

export default function WhyChooseUs() {
    return (
        <section className="section" id="why-us">
            <div className="container">
                <div className="section-header">
                    <span className="section-badge">The MM Properties Advantage</span>
                    <h2 className="section-title">Why We Are Different</h2>
                    <p className="section-subtitle">
                        Most platforms just list properties. We give you the intelligence and on-ground support to make the right choice.
                    </p>
                </div>

                <div className={styles.tableWrapper}>
                    <motion.table
                        className={styles.comparisonTable}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ duration: 0.6 }}
                    >
                        <thead>
                            <tr>
                                <th>Features</th>
                                <th className={styles.highlightCol}>
                                    <div className={styles.recommendedBadge}>★ RECOMMENDED</div>
                                    MM Properties
                                </th>
                                <th>Online Portals (99acres, etc.)</th>
                                <th>Local Brokers</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td className={styles.featureTitle}>Unbiased Property Advice</td>
                                <td className={styles.highlightCell}><FiCheck className={styles.checkIcon} /> Yes, 100% data-backed</td>
                                <td><FiX className={styles.crossIcon} /> Algorithms push paid ads</td>
                                <td><FiX className={styles.crossIcon} /> Push inventory they hold</td>
                            </tr>
                            <tr>
                                <td className={styles.featureTitle}>Detailed Property Reports</td>
                                <td className={styles.highlightCell}><FiCheck className={styles.checkIcon} /> 80-point structured audit</td>
                                <td><FiX className={styles.crossIcon} /> Basic amenities list</td>
                                <td><FiX className={styles.crossIcon} /> Verbal promises only</td>
                            </tr>
                            <tr>
                                <td className={styles.featureTitle}>Expert Negotiation</td>
                                <td className={styles.highlightCell}><FiCheck className={styles.checkIcon} /> Data-led negotiation support</td>
                                <td><FiX className={styles.crossIcon} /> DIY negotiation</td>
                                <td><FiX className={styles.crossIcon} /> Often works for builder</td>
                            </tr>
                            <tr>
                                <td className={styles.featureTitle}>Legal & RERA Checks</td>
                                <td className={styles.highlightCell}><FiCheck className={styles.checkIcon} /> Handled by legal experts</td>
                                <td><FiX className={styles.crossIcon} /> Buyer&apos;s responsibility</td>
                                <td><FiX className={styles.crossIcon} /> Rare</td>
                            </tr>
                            <tr>
                                <td className={styles.featureTitle}>Zero Spam Guarantee</td>
                                <td className={styles.highlightCell}><FiCheck className={styles.checkIcon} /> Strictly 1 dedicated advisor</td>
                                <td><FiX className={styles.crossIcon} /> 20+ calls from different agents</td>
                                <td><FiX className={styles.crossIcon} /> Endless cold calls</td>
                            </tr>
                        </tbody>
                    </motion.table>
                </div>
            </div>
        </section>
    );
}

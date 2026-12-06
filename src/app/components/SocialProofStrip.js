'use client';

import { motion } from 'framer-motion';
import styles from './SocialProofStrip.module.css';

const proofs = [
    { text: '"MM Properties saved us ₹5 Lakhs on our Borivali flat!"', author: 'Rahul D., Borivali' },
    { text: '"Best property advisor in Western suburbs"', author: 'Priya S., Malad' },
    { text: '"They found us a hidden gem we never would have discovered"', author: 'Amit P., Kandivali' },
    { text: '"Transparent, honest, and genuinely caring"', author: 'Sneha M., Dahisar' },
    { text: '"Saved us from a bad builder with legal issues"', author: 'Vikram T., Borivali' },
];

export default function SocialProofStrip() {
    return (
        <div className={styles.strip}>
            <div className={styles.marquee}>
                <div className={styles.track}>
                    {[...proofs, ...proofs].map((p, i) => (
                        <div key={i} className={styles.item}>
                            <span className={styles.stars}>★★★★★</span>
                            <span className={styles.text}>{p.text}</span>
                            <span className={styles.author}>— {p.author}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

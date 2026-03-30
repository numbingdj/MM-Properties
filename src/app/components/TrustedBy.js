'use client';

import styles from './TrustedBy.module.css';

const partners = [
    { name: 'RERA Maharashtra', display: 'RERA' },
    { name: 'SBI Home Loans', display: 'SBI' },
    { name: 'HDFC Bank', display: 'HDFC' },
    { name: 'ICICI Bank', display: 'ICICI' },
    { name: 'Axis Bank', display: 'AXIS' },
    { name: 'Bank of Baroda', display: 'BOB' },
];

export default function TrustedBy() {
    return (
        <div className={styles.strip}>
            <div className="container">
                <div className={styles.inner}>
                    <span className={styles.label}>Trusted & Associated With</span>
                    <div className={styles.logos}>
                        {partners.map((p, i) => (
                            <div key={i} className={styles.logo}>
                                <span className={styles.logoText}>{p.display}</span>
                                <span className={styles.logoSub}>{p.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

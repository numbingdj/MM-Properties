'use client';

import styles from './TrustedBy.module.css';

const partners = [
    { name: 'Property Search', display: 'SEARCH' },
    { name: 'Fair Price Review', display: 'VALUE' },
    { name: 'RERA Checks', display: 'RERA' },
    { name: 'Legal Due Diligence', display: 'LEGAL' },
    { name: 'Home Loan Guidance', display: 'LOANS' },
    { name: 'Negotiation Support', display: 'DEAL' },
];

export default function TrustedBy() {
    return (
        <div className={styles.strip}>
            <div className="container">
                <div className={styles.inner}>
                    <span className={styles.label}>Our Advisory Coverage</span>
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

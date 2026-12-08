'use client';

import styles from './SocialProofStrip.module.css';

const proofs = [
  { text: 'Personalised property shortlisting', author: 'Location-first search' },
  { text: 'Independent project comparison', author: '80-point due diligence' },
  { text: 'MahaRERA A51800020919', author: 'Verified registration' },
  { text: 'Legal & home-loan guidance', author: 'One dedicated advisor' },
  { text: 'Western Suburbs coverage', author: 'Dahisar to Andheri West' },
];

export default function SocialProofStrip() {
  return (
    <div className={styles.strip}>
      <div className={styles.marquee}>
        <div className={styles.track}>
          {[...proofs, ...proofs].map((p, i) => (
            <div key={i} className={styles.item}>
              <span className={styles.stars} aria-hidden="true">✓</span>
              <span className={styles.text}>{p.text}</span>
              <span className={styles.author}>&mdash; {p.author}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

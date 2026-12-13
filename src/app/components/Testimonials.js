import { FiExternalLink, FiShield, FiFileText, FiUserCheck } from 'react-icons/fi';
import { SITE_CONFIG } from '@/lib/site-config';
import styles from './Testimonials.module.css';

const pillars = [
  {
    id: 1,
    icon: FiShield,
    name: 'Clear Shortlisting',
    location: 'Options matched to budget, commute & carpet area',
    quote:
      'Your shortlist prioritises projects that genuinely fit your requirements instead of pushing the largest available builder inventory.',
  },
  {
    id: 2,
    icon: FiFileText,
    name: 'Document-Led Decisions',
    location: 'MahaRERA, legal & all-inclusive cost checks',
    quote:
      'You receive a structured 80-point view of approvals, carpet efficiency, hidden charges, and open questions before committing a token.',
  },
  {
    id: 3,
    icon: FiUserCheck,
    name: 'One Dedicated Advisor',
    location: 'Consistent point of contact from search to registration',
    quote:
      'Shortlisting, site visits, fair price benchmarking, negotiation, and legal coordination happen through one advisor with zero spam calls.',
  },
];

export default function Testimonials() {
  return (
    <section className={`section ${styles.section}`} id="testimonials">
      <div className="container">
        <div
          className="section-header"
          style={{
            maxWidth: '100%',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '20px',
            flexWrap: 'wrap',
          }}
        >
          <div>
            <span className="section-badge">Advisory Standard</span>
            <h2 className="section-title">What Working With Us Looks Like</h2>
            <p className="section-subtitle">
              A clear, document-led process at every stage of your Mumbai property search.
            </p>
          </div>
          <a
            href={SITE_CONFIG.googleProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
            style={{ whiteSpace: 'nowrap' }}
          >
            Verified Google Profile <FiExternalLink />
          </a>
        </div>

        <div className="content-grid-3">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article key={pillar.id} className="content-card">
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '10px',
                    background: 'var(--gold-light)',
                    color: 'var(--primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon size={20} />
                </div>
                <h3 style={{ fontSize: '21px', color: 'var(--primary)' }}>{pillar.name}</h3>
                <p style={{ fontSize: '13px', fontWeight: 600, color: 'var(--secondary)' }}>
                  {pillar.location}
                </p>
                <p style={{ fontSize: '15px', lineHeight: 1.7, color: 'var(--text)' }}>
                  &ldquo;{pillar.quote}&rdquo;
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

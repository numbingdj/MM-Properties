import Link from 'next/link';
import { FiMapPin, FiPhone, FiMail } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/site-config';
import { AREAS } from '@/data/areas';
import { SERVICES } from '@/data/services';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.container}`}>
        <div className={styles.top}>
          <div className={styles.brandCol}>
            <Link href="/" className={styles.logo}>
              <span className={styles.logoIcon} aria-hidden="true">⬡</span>
              <span className={styles.logoText}>
                MM<span className={styles.logoAccent}> Properties</span>
              </span>
            </Link>
            <p className={styles.brandDesc}>
              Independent property consulting for homebuyers in Mumbai’s Western Suburbs. We help you shortlist, verify, benchmark pricing, and negotiate with confidence.
            </p>
            <div className={styles.contactInfo}>
              <div className={styles.contactItem}>
                <FiPhone /> <a href={SITE_CONFIG.phoneHref}>{SITE_CONFIG.phoneDisplay}</a>
              </div>
              <div className={styles.contactItem}>
                <FiMail /> <a href={SITE_CONFIG.emailHref}>{SITE_CONFIG.email}</a>
              </div>
              <div className={styles.contactItem}>
                <FiMapPin />{' '}
                <a href={SITE_CONFIG.googleProfileUrl} target="_blank" rel="noopener noreferrer">
                  {SITE_CONFIG.address.display}
                </a>
              </div>
            </div>
          </div>

          <div className={styles.linksCol}>
            <h3 className={styles.linksTitle}>Micro-Markets</h3>
            <ul className={styles.linksList}>
              {AREAS.map((area) => (
                <li key={area.slug}>
                  <Link href={`/areas/${area.slug}`}>Flats in {area.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.linksCol}>
            <h3 className={styles.linksTitle}>Advisory &amp; Tools</h3>
            <ul className={styles.linksList}>
              <li>
                <Link href="/flats">Curated Flats</Link>
              </li>
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`}>{service.title}</Link>
                </li>
              ))}
              <li>
                <Link href="/tools">Buyer Calculators</Link>
              </li>
              <li>
                <Link href="/guides">Mumbai Buyer Guides</Link>
              </li>
              <li>
                <Link href="/about">About &amp; MahaRERA</Link>
              </li>
            </ul>
          </div>

          <div className={styles.ctaCol}>
            <h3 className={styles.linksTitle}>Ready to start?</h3>
            <p className={styles.ctaDesc}>
              Speak with a MahaRERA-registered property advisor before paying a booking token.
            </p>
            <Link href="/contact" className="btn-primary" style={{ width: '100%', marginBottom: '16px' }}>
              Book Free Consultation
            </Link>
            <a
              href={getWhatsAppUrl()}
              className={styles.whatsappBtnFull}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp /> WhatsApp Us
            </a>
          </div>
        </div>

        <div className={styles.bottom}>
          <div className={styles.copyright}>
            <p>&copy; {new Date().getFullYear()} {SITE_CONFIG.brandName}. All rights reserved.</p>
            <p className={styles.rera}>
              {SITE_CONFIG.mahareraLabel} &middot;{' '}
              <a href={SITE_CONFIG.mahareraPortalUrl} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline' }}>
                Verify on MahaRERA
              </a>
            </p>
          </div>
          <div className={styles.socialAuth}>
            <a href={SITE_CONFIG.googleProfileUrl} target="_blank" rel="noopener noreferrer" aria-label="MM Properties Google Business Profile">
              <FiMapPin />
            </a>
            <a href={SITE_CONFIG.phoneHref} aria-label="Call MM Properties">
              <FiPhone />
            </a>
            <a href={SITE_CONFIG.emailHref} aria-label="Email MM Properties">
              <FiMail />
            </a>
            <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp MM Properties">
              <FaWhatsapp />
            </a>
          </div>
          <p>
            <Link href="/about">About</Link> &middot; <Link href="/contact">Contact</Link> &middot;{' '}
            <Link href="/privacy">Privacy Policy</Link> &middot; <Link href="/terms">Terms of Use</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

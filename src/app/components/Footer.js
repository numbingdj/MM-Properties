import { FiMapPin, FiPhone, FiMail } from 'react-icons/fi';
import { FaWhatsapp, FaFacebook, FaInstagram, FaLinkedin } from 'react-icons/fa';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.container}`}>
                <div className={styles.top}>

                    <div className={styles.brandCol}>
                        <a href="/" className={styles.logo}>
                            <span className={styles.logoIcon}>⬡</span>
                            <span className={styles.logoText}>MM<span className={styles.logoAccent}> Properties</span></span>
                        </a>
                        <p className={styles.brandDesc}>
                            Mumbai&apos;s smartest property consulting service. We help you find, evaluate, and negotiate the perfect home in the Western Suburbs with zero guesswork.
                        </p>
                        <div className={styles.contactInfo}>
                            <div className={styles.contactItem}>
                                <FiPhone /> <a href="tel:+919969401763">+91 99694 01763</a>
                            </div>
                            <div className={styles.contactItem}>
                                <FiMail /> <a href="mailto:mmprops7@gmail.com">mmprops7@gmail.com</a>
                            </div>
                            <div className={styles.contactItem}>
                                <FiMapPin /> <span>Shop No. 3, Shelter Bldg. No. 2, Opp. Sudhindra Nagar, Dahisar (E), Mumbai - 68</span>
                            </div>
                        </div>
                    </div>

                    <div className={styles.linksCol}>
                        <h4 className={styles.linksTitle}>Micro-Markets</h4>
                        <ul className={styles.linksList}>
                            <li><a href="#areas">Flats in Dahisar</a></li>
                            <li><a href="#areas">Flats in Borivali</a></li>
                            <li><a href="#areas">Flats in Kandivali</a></li>
                            <li><a href="#areas">Flats in Malad</a></li>
                            <li><a href="#areas">Flats in Goregaon</a></li>
                            <li><a href="#areas">Flats in Mira Road</a></li>
                        </ul>
                    </div>

                    <div className={styles.linksCol}>
                        <h4 className={styles.linksTitle}>Services</h4>
                        <ul className={styles.linksList}>
                            <li><a href="#services">Guided Home Buying</a></li>
                            <li><a href="#services">Property Reports</a></li>
                            <li><a href="#services">Fair Price Analysis</a></li>
                            <li><a href="#services">Smart Negotiation</a></li>
                            <li><a href="#services">Home Loan Assistance</a></li>
                            <li><a href="#services">Legal Due Diligence</a></li>
                        </ul>
                    </div>

                    <div className={styles.ctaCol}>
                        <h4 className={styles.linksTitle}>Ready to start?</h4>
                        <p className={styles.ctaDesc}>Get expert advice before making the biggest financial decision of your life.</p>
                        <a href="#lead-form" className="btn-primary" style={{ width: '100%', marginBottom: '16px' }}>
                            Book Free Consultation
                        </a>
                        <a href="https://wa.me/919969401763" className={styles.whatsappBtnFull}>
                            <FaWhatsapp /> WhatsApp Us
                        </a>
                    </div>

                </div>

                <div className={styles.bottom}>
                    <div className={styles.copyright}>
                        <p>&copy; {new Date().getFullYear()} MM Properties. All rights reserved.</p>
                        <p className={styles.rera}>MahaRERA Registration No: A51800020919</p>
                    </div>
                    <div className={styles.socialAuth}>
                        <a href="#" aria-label="Facebook"><FaFacebook /></a>
                        <a href="#" aria-label="Instagram"><FaInstagram /></a>
                        <a href="#" aria-label="LinkedIn"><FaLinkedin /></a>
                    </div>
                </div>
            </div>
        </footer>
    );
}

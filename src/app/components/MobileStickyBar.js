'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { FiPhone } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/site-config';
import styles from './MobileStickyBar.module.css';

export default function MobileStickyBar() {
  const router = useRouter();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  const handleConsult = (e) => {
    e.preventDefault();
    const target =
      document.querySelector('#lead-form') || document.querySelector('#flat-enquiry-form');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    } else {
      router.push('/contact');
    }
  };

  return (
    <div className={styles.bar}>
      <a href={SITE_CONFIG.phoneHref} className={styles.callBtn} aria-label="Call MM Properties">
        <FiPhone /> Call
      </a>
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.whatsappBtn}
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp size={17} /> WhatsApp
      </a>
      <a href="/contact" className={styles.consultBtn} onClick={handleConsult}>
        Free Consultation
      </a>
    </div>
  );
}

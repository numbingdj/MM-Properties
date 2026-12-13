'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { FiArrowRight, FiCheck, FiMapPin, FiHome, FiDollarSign, FiUser, FiPhone, FiMail } from 'react-icons/fi';
import { getWhatsAppUrl } from '@/lib/site-config';
import styles from './Hero.module.css';

const locations = ['Dahisar', 'Borivali', 'Kandivali', 'Malad', 'Goregaon', 'Mira Road', 'Bhayander', 'Andheri West'];
const budgets = ['Under ₹50 Lakh', '₹50L - ₹1 Cr', '₹1 Cr - ₹1.5 Cr', '₹1.5 Cr - ₹2.5 Cr', '₹2.5 Cr+'];
const bhkOptions = ['1 BHK', '2 BHK', '3 BHK', '4+ BHK'];

export default function ConsultationForm({ defaultLocation = '', leadSource = 'consultation_form' }) {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      location: defaultLocation,
    },
  });

  useEffect(() => {
    if (defaultLocation || typeof window === 'undefined') return;
    const raw = window.location.hash.startsWith('#') ? window.location.hash.slice(1) : window.location.search.slice(1);
    const area = new URLSearchParams(raw).get('area');
    if (area && locations.includes(area)) {
      setValue('location', area);
    }
  }, [defaultLocation, setValue]);

  const watchLocation = watch('location');
  const watchBudget = watch('budget');
  const watchBhk = watch('bhk');

  const canProceedStep1 = Boolean(watchLocation && watchBudget);
  const canProceedStep2 = Boolean(watchBhk);

  const onSubmit = async (data) => {
    setSubmitting(true);
    setSubmitError('');

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, source: leadSource }),
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Could not submit your request.');

      setSubmitted(true);
      if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('event', 'generate_lead', { lead_source: leadSource, preferred_area: data.location });
      }
    } catch (error) {
      setSubmitError(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={styles.formCard}>
      {!submitted && (
        <div className={styles.urgencyBar}>
          <span className={styles.urgencyDot} />
          <strong>Free consultation</strong> &bull; No obligation
        </div>
      )}
      <div className={styles.formHeader}>
        <h2 className={styles.formTitle}>
          {submitted ? 'Thank You — Request Received' : 'Build your property shortlist'}
        </h2>
        {!submitted && (
          <p className={styles.formSubtitle}>
            Share your requirements. We&apos;ll send 3–5 vetted Western Suburbs options within 24 hours.
          </p>
        )}
      </div>

      {submitted ? (
        <div className={styles.successMsg} role="status" aria-live="polite">
          <div className={styles.successIcon} aria-hidden="true">✓</div>
          <p>
            Our property advisor will contact you shortly during business hours (Mon–Sat, 9 AM–8 PM) to discuss your shortlist.
          </p>
          <a
            href={getWhatsAppUrl(`Hi MM Properties! I just submitted a consultation request for ${watchLocation || 'Mumbai'}.`)}
            className={styles.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            Or message us directly on WhatsApp &rarr;
          </a>
        </div>
      ) : (
        <>
          <div className={styles.stepIndicator} aria-label={`Step ${step} of 3`}>
            {[1, 2, 3].map((s) => (
              <div key={s} className={`${styles.stepDot} ${step >= s ? styles.stepDotActive : ''}`}>
                {step > s ? <FiCheck /> : s}
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className={styles.form} noValidate>
            {step === 1 && (
              <motion.div
                className={styles.formStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className={styles.inputGroup}>
                  <label htmlFor="lead-location" className={styles.label}>
                    <FiMapPin /> Preferred Location
                  </label>
                  <select id="lead-location" {...register('location', { required: true })} className={styles.select}>
                    <option value="">Select area...</option>
                    {locations.map((l) => (
                      <option key={l} value={l}>
                        {l}
                      </option>
                    ))}
                  </select>
                  {errors.location && <span className={styles.error}>Please select a location</span>}
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="lead-budget" className={styles.label}>
                    <FiDollarSign /> Budget Range
                  </label>
                  <select id="lead-budget" {...register('budget', { required: true })} className={styles.select}>
                    <option value="">Select budget...</option>
                    {budgets.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                  {errors.budget && <span className={styles.error}>Please select a budget</span>}
                </div>
                <button
                  type="button"
                  className={`${styles.nextBtn} ${!canProceedStep1 ? styles.btnDisabled : ''}`}
                  onClick={() => canProceedStep1 && setStep(2)}
                  disabled={!canProceedStep1}
                >
                  Next <FiArrowRight />
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                className={styles.formStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className={styles.inputGroup}>
                  <span className={styles.label}>
                    <FiHome /> Property Type
                  </span>
                  <div className={styles.chipGroup} role="radiogroup" aria-label="Property Type">
                    {bhkOptions.map((b) => (
                      <label key={b} className={styles.chip}>
                        <input type="radio" value={b} {...register('bhk', { required: true })} />
                        <span>{b}</span>
                      </label>
                    ))}
                  </div>
                  {errors.bhk && <span className={styles.error}>Please select property type</span>}
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="lead-timeline" className={styles.label}>
                    When are you looking to buy?
                  </label>
                  <select id="lead-timeline" {...register('timeline')} className={styles.select}>
                    <option value="">Select timeline...</option>
                    <option value="immediately">Immediately</option>
                    <option value="1-3months">1-3 Months</option>
                    <option value="3-6months">3-6 Months</option>
                    <option value="exploring">Just Exploring</option>
                  </select>
                </div>
                <div className={styles.btnRow}>
                  <button type="button" className={styles.backBtn} onClick={() => setStep(1)}>
                    Back
                  </button>
                  <button
                    type="button"
                    className={`${styles.nextBtn} ${!canProceedStep2 ? styles.btnDisabled : ''}`}
                    onClick={() => canProceedStep2 && setStep(3)}
                    disabled={!canProceedStep2}
                  >
                    Next <FiArrowRight />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                className={styles.formStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className={styles.inputGroup}>
                  <label htmlFor="lead-name" className={styles.label}>
                    <FiUser /> Your Name
                  </label>
                  <input
                    id="lead-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Full name"
                    {...register('name', { required: true })}
                    className={styles.input}
                  />
                  {errors.name && <span className={styles.error}>Name is required</span>}
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="lead-phone" className={styles.label}>
                    <FiPhone /> Phone Number
                  </label>
                  <input
                    id="lead-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    maxLength={10}
                    placeholder="10-digit Indian mobile number"
                    {...register('phone', {
                      required: true,
                      pattern: /^[6-9]\d{9}$/,
                    })}
                    className={styles.input}
                  />
                  {errors.phone && <span className={styles.error}>Enter valid 10-digit number</span>}
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="lead-email" className={styles.label}>
                    <FiMail /> Email Address <span>(optional)</span>
                  </label>
                  <input
                    id="lead-email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    {...register('email', {
                      pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    })}
                    className={styles.input}
                  />
                  {errors.email && <span className={styles.error}>Enter a valid email address</span>}
                </div>
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  style={{ position: 'absolute', left: '-9999px' }}
                  {...register('website')}
                />
                <label style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '12px', lineHeight: 1.5 }}>
                  <input type="checkbox" {...register('consent', { required: true })} />
                  <span>
                    I agree to be contacted about this property enquiry.{' '}
                    <Link href="/privacy" style={{ textDecoration: 'underline' }}>
                      Privacy Policy
                    </Link>
                  </span>
                </label>
                {errors.consent && <span className={styles.error}>Consent is required</span>}
                <div className={styles.btnRow}>
                  <button type="button" className={styles.backBtn} onClick={() => setStep(2)}>
                    Back
                  </button>
                  <button type="submit" className={styles.submitBtn} disabled={submitting}>
                    {submitting ? 'Submitting...' : 'Book Free Consultation'} <FiArrowRight />
                  </button>
                </div>
                {submitError && (
                  <p className={styles.errorMsg} role="alert">
                    {submitError}
                  </p>
                )}
                <p className={styles.privacy}>Your info is kept confidential. One dedicated advisor, zero spam.</p>
              </motion.div>
            )}
          </form>
        </>
      )}
    </div>
  );
}

'use client';

import { useState, useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { FiArrowRight, FiCheck, FiMapPin, FiHome, FiDollarSign, FiUser, FiPhone, FiMail } from 'react-icons/fi';
import { HiOutlineShieldCheck } from 'react-icons/hi';
import styles from './Hero.module.css';

const stats = [
    { value: 500, suffix: '+', label: 'Families Helped' },
    { value: 4.8, suffix: 'L', prefix: '₹', label: 'Avg. Savings' },
    { value: 200, suffix: '+', label: 'Projects Reviewed' },
    { value: 12, suffix: '+', label: 'Years Experience' },
];

const locations = ['Dahisar', 'Borivali', 'Kandivali', 'Malad', 'Goregaon', 'Mira Road', 'Andheri', 'Thane'];
const budgets = ['Under ₹50 Lakh', '₹50L - ₹1 Cr', '₹1 Cr - ₹1.5 Cr', '₹1.5 Cr - ₹2.5 Cr', '₹2.5 Cr+'];
const bhkOptions = ['1 BHK', '2 BHK', '3 BHK', '4+ BHK'];

function AnimatedCounter({ value, suffix = '', prefix = '' }) {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const hasAnimated = useRef(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !hasAnimated.current) {
                    hasAnimated.current = true;
                    const duration = 2000;
                    const steps = 60;
                    const increment = value / steps;
                    let current = 0;
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= value) {
                            setCount(value);
                            clearInterval(timer);
                        } else {
                            setCount(Number.isInteger(value) ? Math.floor(current) : parseFloat(current.toFixed(1)));
                        }
                    }, duration / steps);
                }
            },
            { threshold: 0.5 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [value]);

    return <span ref={ref}>{prefix}{count}{suffix}</span>;
}

export default function Hero() {
    const [step, setStep] = useState(1);
    const [submitted, setSubmitted] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState('');
    const { register, handleSubmit, watch, formState: { errors } } = useForm();
    const watchLocation = watch('location');
    const watchBudget = watch('budget');
    const watchBhk = watch('bhk');

    const canProceedStep1 = watchLocation && watchBudget;
    const canProceedStep2 = watchBhk;

    const onSubmit = async (data) => {
        setSubmitting(true);
        setSubmitError('');

        try {
            const response = await fetch('/api/leads', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...data, website: '' }),
            });

            const result = await response.json();
            if (!response.ok) throw new Error(result.error || 'Could not submit your request.');

            localStorage.setItem('mmproperty_lead', JSON.stringify({ ...data, timestamp: new Date().toISOString() }));
            setSubmitted(true);
        } catch (error) {
            setSubmitError(error.message);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <section className={styles.hero} id="lead-form">
            {/* Background elements */}
            <div className={styles.bgPattern} />
            <div className={styles.bgGlow} />

            <div className={`container ${styles.container}`}>
                <div className={styles.content}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className={styles.trustBadge}>
                            <HiOutlineShieldCheck />
                            <span>RERA Verified Consultant</span>
                        </div>
                    </motion.div>

                    <motion.h1
                        className={styles.title}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        Find the right home,
                        <span className={styles.highlight}> with less guesswork.</span>
                    </motion.h1>

                    <motion.p
                        className={styles.subtitle}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        Independent property guidance across Mumbai&apos;s western suburbs—from Dahisar to Malad.
                        Compare, verify, and negotiate with a specialist beside you.
                    </motion.p>

                    <motion.div
                        className={styles.statsGrid}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                    >
                        {stats.map((stat, i) => (
                            <div key={i} className={styles.statItem}>
                                <div className={styles.statValue}>
                                    <AnimatedCounter value={stat.value} suffix={stat.suffix} prefix={stat.prefix || ''} />
                                </div>
                                <div className={styles.statLabel}>{stat.label}</div>
                            </div>
                        ))}
                    </motion.div>
                </div>

                <motion.div
                    className={styles.formWrapper}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7, delay: 0.3 }}
                >
                    <div className={styles.formCard}>
                        {!submitted && (
                            <div className={styles.urgencyBar}>
                                <span className={styles.urgencyDot} />
                                <strong>Free consultation</strong> • No obligation
                            </div>
                        )}
                        <div className={styles.formHeader}>
                            <h3 className={styles.formTitle}>
                                {submitted ? '✅ Thank You!' : 'Build your property shortlist'}
                            </h3>
                            {!submitted && (
                                <p className={styles.formSubtitle}>
                                    Tell us your needs. We&apos;ll send 3-5 handpicked, vetted options within 24 hours.
                                </p>
                            )}
                        </div>

                        {submitted ? (
                            <div className={styles.successMsg}>
                                <div className={styles.successIcon}>🎉</div>
                                <p>We&apos;ll call you within <strong>30 minutes</strong> to understand your requirements.</p>
                                <a href="https://wa.me/919969401763" className={styles.whatsappLink}>
                                    Or chat with us on WhatsApp →
                                </a>
                            </div>
                        ) : (
                            <>
                                <div className={styles.stepIndicator}>
                                    {[1, 2, 3].map(s => (
                                        <div key={s} className={`${styles.stepDot} ${step >= s ? styles.stepDotActive : ''}`}>
                                            {step > s ? <FiCheck /> : s}
                                        </div>
                                    ))}
                                </div>

                                <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
                                    {step === 1 && (
                                        <motion.div
                                            className={styles.formStep}
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <div className={styles.inputGroup}>
                                                <label className={styles.label}><FiMapPin /> Preferred Location</label>
                                                <select {...register('location', { required: true })} className={styles.select}>
                                                    <option value="">Select area...</option>
                                                    {locations.map(l => <option key={l} value={l}>{l}</option>)}
                                                </select>
                                                {errors.location && <span className={styles.error}>Please select a location</span>}
                                            </div>
                                            <div className={styles.inputGroup}>
                                                <label className={styles.label}><FiDollarSign /> Budget Range</label>
                                                <select {...register('budget', { required: true })} className={styles.select}>
                                                    <option value="">Select budget...</option>
                                                    {budgets.map(b => <option key={b} value={b}>{b}</option>)}
                                                </select>
                                                {errors.budget && <span className={styles.error}>Please select a budget</span>}
                                            </div>
                                            <button type="button" className={`${styles.nextBtn} ${!canProceedStep1 ? styles.btnDisabled : ''}`} onClick={() => canProceedStep1 && setStep(2)} disabled={!canProceedStep1}>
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
                                                <label className={styles.label}><FiHome /> Property Type</label>
                                                <div className={styles.chipGroup}>
                                                    {bhkOptions.map(b => (
                                                        <label key={b} className={styles.chip}>
                                                            <input type="radio" value={b} {...register('bhk', { required: true })} />
                                                            <span>{b}</span>
                                                        </label>
                                                    ))}
                                                </div>
                                                {errors.bhk && <span className={styles.error}>Please select property type</span>}
                                            </div>
                                            <div className={styles.inputGroup}>
                                                <label className={styles.label}>When are you looking to buy?</label>
                                                <select {...register('timeline')} className={styles.select}>
                                                    <option value="">Select timeline...</option>
                                                    <option value="immediately">Immediately</option>
                                                    <option value="1-3months">1-3 Months</option>
                                                    <option value="3-6months">3-6 Months</option>
                                                    <option value="exploring">Just Exploring</option>
                                                </select>
                                            </div>
                                            <div className={styles.btnRow}>
                                                <button type="button" className={styles.backBtn} onClick={() => setStep(1)}>Back</button>
                                                <button type="button" className={`${styles.nextBtn} ${!canProceedStep2 ? styles.btnDisabled : ''}`} onClick={() => canProceedStep2 && setStep(3)} disabled={!canProceedStep2}>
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
                                                <label className={styles.label}><FiUser /> Your Name</label>
                                                <input
                                                    type="text"
                                                    autoComplete="name"
                                                    placeholder="Full name"
                                                    {...register('name', { required: true })}
                                                    className={styles.input}
                                                />
                                                {errors.name && <span className={styles.error}>Name is required</span>}
                                            </div>
                                            <div className={styles.inputGroup}>
                                                <label className={styles.label}><FiPhone /> Phone Number</label>
                                                <input
                                                    type="tel"
                                                    inputMode="tel"
                                                    autoComplete="tel"
                                                    maxLength={10}
                                                    placeholder="99694 01763"
                                                    {...register('phone', {
                                                        required: true,
                                                        pattern: /^[6-9]\d{9}$/
                                                    })}
                                                    className={styles.input}
                                                />
                                                {errors.phone && <span className={styles.error}>Enter valid 10-digit number</span>}
                                            </div>
                                            <div className={styles.inputGroup}>
                                                <label className={styles.label}><FiMail /> Email Address <span>(optional)</span></label>
                                                <input
                                                    type="email"
                                                    inputMode="email"
                                                    autoComplete="email"
                                                    placeholder="you@example.com"
                                                    {...register('email', {
                                                        pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
                                                    })}
                                                    className={styles.input}
                                                />
                                                {errors.email && <span className={styles.error}>Enter a valid email address</span>}
                                            </div>
                                            <div className={styles.btnRow}>
                                                <button type="button" className={styles.backBtn} onClick={() => setStep(2)}>Back</button>
                                                <button type="submit" className={styles.submitBtn} disabled={submitting}>
                                                    {submitting ? 'Submitting...' : 'Book Free Consultation'} <FiArrowRight />
                                                </button>
                                            </div>
                                            {submitError && <p className={styles.errorMsg}>{submitError}</p>}
                                            <p className={styles.privacy}>🔒 Your info is safe. Zero spam, guaranteed.</p>
                                        </motion.div>
                                    )}
                                </form>
                            </>
                        )}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiStar } from 'react-icons/fi';
import styles from './Testimonials.module.css';

const testimonials = [
    {
        id: 1,
        name: "Rahul Desai",
        role: "IT Professional",
        location: "Bought 2 BHK in Borivali West",
        quote: "I was bombarded with calls after registering on a portal. MM Properties was a breath of fresh air. They showed me 4 pre-vetted projects in Borivali, provided a legal report, and saved me ₹4.5 Lakhs in negotiation.",
        rating: 5
    },
    {
        id: 2,
        name: "Priyanka Sharma",
        role: "Banker",
        location: "Bought 3 BHK in Malad West",
        quote: "Being a first-time homebuyer, the process was intimidating. The MM Properties team basically held our hands through the entire journey. Their floor plan analysis helped us avoid a Vastu-defective layout.",
        rating: 5
    },
    {
        id: 3,
        name: "Vikram Mehta",
        role: "Business Owner",
        location: "Bought property in Dahisar",
        quote: "They actually told me NOT to drop money on a project I loved because the builder's past track record was poor. That integrity is rare in Mumbai real estate. Ended up buying a much safer property.",
        rating: 5
    }
];

export default function Testimonials() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [paused, setPaused] = useState(false);

    const nextTestimonial = useCallback(() => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, []);

    const prevTestimonial = () => {
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    useEffect(() => {
        if (paused) return;
        const timer = setInterval(nextTestimonial, 5000);
        return () => clearInterval(timer);
    }, [paused, nextTestimonial]);

    return (
        <section className={`section ${styles.section}`} id="testimonials">
            <div className="container">
                <div className="section-header">
                    <span className="section-badge">Client Stories</span>
                    <h2 className="section-title">Don&apos;t Just Take Our Word For It</h2>
                    <p className="section-subtitle">
                        Hear from families we&apos;ve helped navigate the complex Mumbai real estate market.
                    </p>
                </div>

                <div className={styles.sliderContainer} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
                    <button onClick={prevTestimonial} className={styles.navBtn} aria-label="Previous testimonial">
                        <FiChevronLeft />
                    </button>

                    <div className={styles.testimonialWrapper}>
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentIndex}
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -50 }}
                                transition={{ duration: 0.4 }}
                                className={styles.testimonialCard}
                            >
                                <div className={styles.rating}>
                                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                                        <FiStar key={i} className={styles.starIcon} />
                                    ))}
                                </div>
                                <p className={styles.quote}>&ldquo;{testimonials[currentIndex].quote}&rdquo;</p>
                                <div className={styles.authorInfo}>
                                    <div className={styles.authorAvatar}>
                                        {testimonials[currentIndex].name.charAt(0)}
                                    </div>
                                    <div>
                                        <h4 className={styles.authorName}>{testimonials[currentIndex].name}</h4>
                                        <p className={styles.authorRole}>{testimonials[currentIndex].location}</p>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <button onClick={nextTestimonial} className={styles.navBtn} aria-label="Next testimonial">
                        <FiChevronRight />
                    </button>
                </div>

                <div className={styles.dots}>
                    {testimonials.map((_, i) => (
                        <button
                            key={i}
                            className={`${styles.dot} ${i === currentIndex ? styles.activeDot : ''}`}
                            onClick={() => setCurrentIndex(i)}
                            aria-label={`Go to testimonial ${i + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

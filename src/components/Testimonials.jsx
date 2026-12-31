import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';
import sebinImage from '../assets/Sebin_Cyriac.jpeg';
import malluTravellerImage from '../assets/mallu_traveller.jpeg';
import hananShaImage from '../assets/hanan_sha.jpeg';

const testimonials = [
    {
        id: 1,
        name: "Sebin Cyriac",
        role: "Instagrammer(FishingFreaks)",
        avatar: sebinImage,
        text: "The training at Irfan Trails completely changed my riding style. The attention to detail and safety is unmatched.",
        rating: 5
    },
    {
        id: 2,
        name: "Mallu Traveller",
        role: "Content Creator",
        avatar: malluTravellerImage,
        text: "I was nervous about off-roading, but Irfan's patience and technique made me confident in just a few sessions!",
        rating: 5
    },
    {
        id: 3,
        name: "Hanan Sha",
        role: "Playback Singer",
        avatar: hananShaImage,
        text: "The curated trails and organization were top-notch. Best adventure motorcycling experience I've had.",
        rating: 5
    }
];

const Testimonials = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextTestimonial = () => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prevTestimonial = () => {
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    return (
        <section id="testimonials" className="section-padding" style={{ background: 'var(--bg-primary)' }}>
            <div className="container" style={{ maxWidth: '800px', textAlign: 'center' }}>
                <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', marginBottom: '4rem' }}>TESTIMONIALS</h2>

                <div style={{ position: 'relative', minHeight: '350px' }}>
                    <AnimatePresence mode='wait'>
                        <motion.div
                            key={currentIndex}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.5 }}
                            style={{
                                background: 'var(--bg-secondary)',
                                padding: 'clamp(3rem, 10vw, 4rem) clamp(1.5rem, 5vw, 3rem) 3rem',
                                borderRadius: '12px',
                                border: '1px solid rgba(255,255,255,0.05)',
                                position: 'relative',
                                boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
                            }}
                        >
                            <div style={{
                                position: 'absolute',
                                top: '-3rem',
                                left: '50%',
                                transform: 'translateX(-50%)',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center'
                            }}>
                                <div style={{
                                    width: 'clamp(80px, 15vw, 100px)',
                                    height: 'clamp(80px, 15vw, 100px)',
                                    borderRadius: '50%',
                                    border: '4px solid var(--accent-color)',
                                    overflow: 'hidden',
                                    background: 'var(--bg-primary)',
                                    marginBottom: '1rem'
                                }}>
                                    <img
                                        src={testimonials[currentIndex].avatar}
                                        alt={testimonials[currentIndex].name}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                </div>
                                <div style={{
                                    background: 'var(--accent-color)',
                                    padding: '0.6rem',
                                    borderRadius: '50%',
                                    marginTop: '-2.2rem',
                                    marginLeft: '4rem',
                                    border: '3px solid var(--bg-secondary)'
                                }}>
                                    <FaQuoteLeft size={10} color="var(--on-accent)" />
                                </div>
                            </div>

                            <p style={{ fontSize: 'clamp(1rem, 3vw, 1.2rem)', fontStyle: 'italic', marginBottom: '2rem', lineHeight: '1.8', marginTop: '1.5rem' }}>
                                "{testimonials[currentIndex].text}"
                            </p>

                            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.2rem', marginBottom: '1rem' }}>
                                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                                    <FaStar key={i} color="var(--accent-color)" />
                                ))}
                            </div>

                            <h4 style={{ fontSize: 'clamp(1.2rem, 4vw, 1.5rem)', marginBottom: '0.2rem', color: 'var(--text-primary)' }}>{testimonials[currentIndex].name}</h4>
                            <p style={{ color: 'var(--accent-text)', fontSize: '0.85rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>{testimonials[currentIndex].role}</p>
                        </motion.div>
                    </AnimatePresence>

                    <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '2rem' }}>
                        <button
                            onClick={prevTestimonial}
                            style={{
                                background: 'transparent',
                                border: '1px solid var(--text-secondary)',
                                color: 'var(--text-primary)',
                                width: '45px',
                                height: '45px',
                                borderRadius: '50%',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}
                            onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--accent-color)'; e.currentTarget.style.border = '1px solid var(--accent-color)'; e.currentTarget.style.color = 'var(--on-accent)'; }}
                            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.border = '1px solid var(--text-secondary)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
                        >
                            &lt;
                        </button>
                        <button
                            onClick={nextTestimonial}
                            style={{
                                background: 'transparent',
                                border: '1px solid var(--text-secondary)',
                                color: 'var(--text-primary)',
                                width: '45px',
                                height: '45px',
                                borderRadius: '50%',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}
                            onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--accent-color)'; e.currentTarget.style.border = '1px solid var(--accent-color)'; e.currentTarget.style.color = 'var(--on-accent)'; }}
                            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.border = '1px solid var(--text-secondary)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
                        >
                            &gt;
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;

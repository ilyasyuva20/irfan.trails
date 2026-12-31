import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import bgImage from '../assets/Banner1.jpeg';

const Hero = () => {
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 200]);
    const y2 = useTransform(scrollY, [0, 500], [0, -150]);

    return (
        <section id="hero" style={{
            height: '100vh',
            width: '100%',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            color: 'var(--text-primary)',
        }}>
            {/* Background Parallax */}
            <motion.div
                className="hero-background"
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '120%', // Taller for parallax
                    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.7)), url(${bgImage})`,
                    y: y1,
                    zIndex: 0,
                }}
            />

            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="container"
                style={{
                    zIndex: 1,
                    padding: '2rem',
                    marginTop: '2rem',
                    position: 'relative'
                }}
            >
                <motion.h1
                    style={{
                        fontSize: 'clamp(2.5rem, 10vw, 6rem)',
                        marginBottom: '1.5rem',
                        lineHeight: 1.1,
                        textShadow: '0 0 20px rgba(0,0,0,0.8)'
                    }}
                >
                    <span style={{ color: 'transparent', WebkitTextStroke: '2px var(--text-primary)' }}>MOTOSPORTS</span> <br />
                    <span style={{ color: 'transparent', WebkitTextStroke: '2px var(--text-primary)' }}>HOUSE</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.8 }}
                    style={{
                        fontSize: 'clamp(0.9rem, 2.5vw, 1.2rem)',
                        maxWidth: '600px',
                        margin: '0 auto',
                        color: 'var(--text-secondary)',
                        letterSpacing: '1px',
                        lineHeight: '1.6',
                        textShadow: '0 2px 4px rgba(0,0,0,0.8)',
                    }}
                >
                    Academy for Adventure is a premier hub for off-road enthusiasts, offering professional training from the grass roots level, guided off-road ride expeditions, and high-octane race events, all supported by a specialized motorcycle service center for performance maintenance.
                </motion.p>

                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: 1.2 }}
                    style={{ marginTop: '3rem' }}
                >
                    <a href="#contact" style={{
                        padding: '1rem 2rem',
                        border: '1px solid var(--accent-color)',
                        color: 'var(--text-primary)',
                        textTransform: 'uppercase',
                        letterSpacing: '2px',
                        background: 'rgba(210, 35, 42, 0.2)',
                        backdropFilter: 'blur(5px)',
                        transition: 'all 0.3s ease',
                        display: 'inline-block'
                    }}
                        onMouseEnter={(e) => {
                            e.target.style.background = 'var(--accent-color)';
                            e.target.style.color = 'var(--on-accent)';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.background = 'rgba(210, 35, 42, 0.2)';
                            e.target.style.color = 'var(--text-primary)';
                        }}
                    >
                        Start Your Journey
                    </a>
                </motion.div>
            </motion.div>

            <style>{`
                .hero-background {
                    background-size: cover;
                    background-position: 0px;
                }
                
                @media (max-width: 768px) {
                    .desktop-only { display: none; }
                    .hero-background {
                        background-position: center top;
                    }
                    /* Start the content just below the logo instead of centring it */
                    #hero {
                        justify-content: flex-start !important;
                        padding-top: 112px;
                    }
                    #hero > .container {
                        margin-top: 0 !important;
                        padding-top: 1.5rem !important;
                    }
                }
            `}</style>
        </section>
    );
};

export default Hero;

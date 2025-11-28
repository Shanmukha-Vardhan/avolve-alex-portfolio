import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './Hero.css';

const Hero = () => {
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 200]);
    const y2 = useTransform(scrollY, [0, 500], [0, -150]);

    return (
        <section className="hero section">
            <div className="container hero-content">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="hero-badge"
                >
                    <span className="badge-dot"></span>
                    Available for Hire
                </motion.div>

                <h1 className="hero-title">
                    <motion.span
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        style={{ display: 'block' }}
                    >
                        ENGINEERING
                    </motion.span>
                    <motion.span
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-gradient"
                        style={{ display: 'block' }}
                    >
                        THE WEB.
                    </motion.span>
                </h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="hero-subtitle"
                >
                    I help startups ship products, not just code. Specializing in high-performance React architectures and scalable Node.js backends.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.8 }}
                    className="hero-actions"
                >
                    <a href="#projects" className="btn btn-primary">
                        View Work
                    </a>
                    <a href="#contact" className="btn btn-text">
                        Contact Me <ArrowRight size={16} style={{ marginLeft: '8px' }} />
                    </a>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1 }}
                    className="trust-signals"
                >
                    <span className="trust-label">TRUSTED TECH STACK:</span>
                    <div className="tech-stack-marquee">
                        {['Next.js', 'TypeScript', 'Tailwind', 'Supabase', 'AWS'].map((tech, i) => (
                            <span key={i} className="tech-item">[{tech}]</span>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;

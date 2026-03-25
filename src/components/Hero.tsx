import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ChevronDown, X, ExternalLink } from 'lucide-react';
import './Hero.css';

const coupleImages = [
    "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=400&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=400&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1621808620242-6e9fa33f380c?q=80&w=400&auto=format&fit=crop"
];

const Hero: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [isDemoOpen, setIsDemoOpen] = useState(false);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

    // Parallax effects for floating couple images
    const y1 = useTransform(scrollYProgress, [0, 1], [0, -150]);
    const y2 = useTransform(scrollYProgress, [0, 1], [0, -50]);
    const y3 = useTransform(scrollYProgress, [0, 1], [0, -200]);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            const container = containerRef.current;
            if (!container) return;

            const rect = container.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            container.style.setProperty('--mouse-x', `${x}px`);
            container.style.setProperty('--mouse-y', `${y}px`);
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    // Prevent body scroll when modal is open
    useEffect(() => {
        if (isDemoOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
    }, [isDemoOpen]);

    return (
        <div ref={containerRef} className="hero-container">
            {/* Animated Background Canvas Replacement using CSS */}
            <motion.div
                className="hero-background"
                style={{ y }}
            >
                <div className="shader-gradient" />
                <div className="grain-overlay" />
                <div className="silhouettes" />

                {/* Floating Couple Images */}
                <motion.div
                    className="floating-couple img-1"
                    style={{ y: y1, backgroundImage: `url(${coupleImages[0]})` }}
                    animate={{ y: [0, -20, 0] }}
                    transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                />
                <motion.div
                    className="floating-couple img-2"
                    style={{ y: y2, backgroundImage: `url(${coupleImages[1]})` }}
                    animate={{ y: [0, -15, 0] }}
                    transition={{ repeat: Infinity, duration: 8, ease: "easeInOut", delay: 1 }}
                />
                <motion.div
                    className="floating-couple img-3"
                    style={{ y: y3, backgroundImage: `url(${coupleImages[2]})` }}
                    animate={{ y: [0, -25, 0] }}
                    transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 2 }}
                />
            </motion.div>

            {/* Content */}
            <motion.div
                className="hero-content container"
                style={{ opacity }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
            >
                <div className="brand-pill">
                    <img src="/wedmaharaja_logo.png" alt="WedMaharaja Logo" className="hero-logo-img" />
                </div>

                <h1 className="hero-title">
                    Your Wedding.<br />
                    <span className="text-gradient">Your Universe.</span>
                </h1>

                <p className="hero-subtitle">
                    From invites to memories — everything lives in one digital space.
                    Where weddings live forever.
                </p>

                <div className="hero-cta">
                    <button className="btn btn-primary">Create Your Website</button>
                    <button
                        className="btn btn-outline glass-effect"
                        onClick={() => setIsDemoOpen(true)}
                    >
                        View Demo
                    </button>
                </div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                className="scroll-indicator"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
            >
                <span>Scroll to explore</span>
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                >
                    <ChevronDown size={24} />
                </motion.div>
            </motion.div>

            {/* Live Demo Modal */}
            <AnimatePresence>
                {isDemoOpen && (
                    <motion.div
                        className="demo-modal-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsDemoOpen(false)}
                    >
                        <motion.div
                            className="demo-modal-content"
                            initial={{ scale: 0.95, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.95, opacity: 0, y: 20 }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="demo-modal-header">
                                <div className="demo-browser-dots">
                                    <span className="dot dot-red"></span>
                                    <span className="dot dot-yellow"></span>
                                    <span className="dot dot-green"></span>
                                </div>
                                <div className="demo-url-bar">
                                    <span className="url-text">WedMaharaja.com/weddings/priya-and-rahul</span>
                                    <a href="/demo.html" target="_blank" rel="noreferrer" title="Open in new tab" className="external-link-icon">
                                        <ExternalLink size={14} />
                                    </a>
                                </div>
                                <button className="demo-close-btn" onClick={() => setIsDemoOpen(false)}>
                                    <X size={20} />
                                </button>
                            </div>
                            <div className="demo-iframe-container">
                                <iframe
                                    src="/demo.html"
                                    title="WedMaharaja Live Demo"
                                    className="demo-iframe"
                                    allowFullScreen
                                ></iframe>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Hero;

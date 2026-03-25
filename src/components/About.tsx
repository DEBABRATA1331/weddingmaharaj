import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About: React.FC = () => {
    return (
        <section className="about-section container">
            <div className="about-grid">
                <motion.div
                    className="about-content"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="section-eyebrow">The Complete Suite</span>
                    <h2 className="section-title">More than just a website</h2>
                    <p className="about-text">
                        <span className="brand-highlight">WedMaharaja</span> is a complete digital wedding suite
                        combining elegant wedding websites, seamless digital invitations, intelligent guest attendance tracking,
                        smart reminders, and a lifetime memory vault.
                    </p>
                    <p className="about-text secondary">
                        We blend deep cultural traditions with modern technology to ensure your celebration
                        is beautifully organized and eternally preserved.
                    </p>
                </motion.div>

                <div className="about-images">
                    <motion.div
                        className="about-img main-img"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                        style={{ backgroundImage: `url('/couple_main.png')` }}
                    />
                    <div className="about-img-column">
                        <motion.div
                            className="about-img small-img"
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            style={{ backgroundImage: `url('/couple_small_one.png')` }}
                        />
                        <motion.div
                            className="about-img small-img"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            style={{ backgroundImage: `url('/couple_small_two.png')` }}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;

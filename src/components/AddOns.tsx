import React from 'react';
import { motion } from 'framer-motion';
import { Video, Camera } from 'lucide-react';
import './AddOns.css';

const AddOns: React.FC = () => {
    return (
        <section className="addons-section container">
            <div className="addons-header">
                <h2 className="section-title">Enhance Your Celebration</h2>
                <p className="section-subtitle">Premium add-ons for a truly unforgettable experience.</p>
            </div>

            <div className="addons-grid">
                {/* WedMaharaja Live */}
                <motion.div
                    className="addon-card live-card"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="addon-content">
                        <div className="addon-icon">
                            <Video size={40} />
                        </div>
                        <h3 className="addon-title">WedMaharaja Live</h3>
                        <div className="addon-price">₹15,000 - ₹50,000</div>
                        <ul className="addon-features">
                            <li>HD live streaming</li>
                            <li>Password-protected access</li>
                            <li>Multi-camera option</li>
                        </ul>
                        <button className="btn btn-outline addon-btn">Learn More</button>
                    </div>
                    <div className="addon-image live-bg"></div>
                </motion.div>

                {/* WedMaharaja Films */}
                <motion.div
                    className="addon-card films-card"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <div className="addon-content">
                        <div className="addon-icon">
                            <Camera size={40} />
                        </div>
                        <h3 className="addon-title">WedMaharaja Films</h3>
                        <div className="addon-price">₹1.25 Lakh - ₹4 Lakh</div>
                        <ul className="addon-features">
                            <li>Cinematic wedding shoot</li>
                            <li>Drone coverage</li>
                            <li>Highlight reel production</li>
                        </ul>
                        <button className="btn btn-outline addon-btn">Learn More</button>
                    </div>
                    <div className="addon-image films-bg"></div>
                </motion.div>
            </div>
        </section>
    );
};

export default AddOns;

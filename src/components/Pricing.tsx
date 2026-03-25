import React from 'react';
import { motion, useMotionValue, useMotionTemplate } from 'framer-motion';
import './Pricing.css';

interface InteractiveCardProps {
    children: React.ReactNode;
    className?: string;
    delay?: number;
}

const InteractiveCard: React.FC<InteractiveCardProps> = ({ children, className = "", delay = 0 }) => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
        const { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    }

    return (
        <motion.div
            className={`pricing-card ${className}`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay, type: "spring", stiffness: 100 }}
            onMouseMove={handleMouseMove}
        >
            <motion.div
                className="pricing-spotlight"
                style={{
                    background: useMotionTemplate`radial-gradient(600px circle at ${mouseX}px ${mouseY}px, var(--spotlight-color), transparent 40%)`
                }}
            />
            <div className="pricing-content-wrapper">
                {children}
            </div>
        </motion.div>
    );
};

const Pricing: React.FC = () => {
    return (
        <section className="pricing-section container">
            <div className="pricing-header">
                <span className="section-eyebrow">Plans</span>
                <h2 className="section-title">Simple, transparent pricing</h2>
            </div>

            <div className="pricing-grid">
                {/* Basic Plan */}
                <InteractiveCard delay={0}>
                    <div className="pricing-card-header">
                        <h3>Essential</h3>
                        <div className="price">₹10k</div>
                        <p className="price-desc">Perfect for small, intimate gatherings.</p>
                    </div>
                    <ul className="pricing-features">
                        <li>Digital Love Story Custom URL</li>
                        <li>Basic E-Invitations (up to 50 guests)</li>
                        <li>Simple Guest Attendance Tracking</li>
                        <li className="disabled">Eternal Memory Vault</li>
                        <li className="disabled">Effortless Automations</li>
                    </ul>
                    <button className="btn btn-outline full-width">Get Started</button>
                </InteractiveCard>

                {/* Premium Plan (Highlighted) */}
                <InteractiveCard className="premium-card" delay={0.1}>
                    <div className="popular-badge">Most Popular</div>
                    <div className="pricing-card-header">
                        <h3>Premium</h3>
                        <div className="price">₹20k</div>
                        <p className="price-desc">The complete WedMaharaja experience.</p>
                    </div>
                    <ul className="pricing-features">
                        <li>Premium Custom Domain Story</li>
                        <li>Unlimited Animated E-Invitations</li>
                        <li>Advanced Guest Attendance Analytics</li>
                        <li>Lifetime Digital Memory Vault</li>
                        <li>Full Effortless Automations</li>
                    </ul>
                    <button className="btn btn-primary full-width">Choose Premium</button>
                </InteractiveCard>

                {/* Royal Plan */}
                <InteractiveCard delay={0.2}>
                    <div className="pricing-card-header">
                        <h3>Royal</h3>
                        <div className="price">Custom</div>
                        <p className="price-desc">Bespoke solutions for luxury celebrations.</p>
                    </div>
                    <ul className="pricing-features">
                        <li>Bespoke Digital Experience</li>
                        <li>Dedicated Dedicated Designer</li>
                        <li>White-glove Guest Management</li>
                        <li>Custom Memory Vault Branding</li>
                        <li>Priority Human Support</li>
                    </ul>
                    <button className="btn btn-outline full-width">Contact Us</button>
                </InteractiveCard>
            </div>
        </section>
    );
};

export default Pricing;

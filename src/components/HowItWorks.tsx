import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { BookHeart, Send, Sparkles } from 'lucide-react';
import './HowItWorks.css';

const steps = [
    {
        icon: <BookHeart size={36} />,
        title: "Craft Your Love Story",
        desc: "Design your bespoke digital space using our deeply cultural, premium templates and colors."
    },
    {
        icon: <Send size={36} />,
        title: "Invite With Elegance",
        desc: "Send breathtaking digital invitations and effortlessly track who is joining your celebration."
    },
    {
        icon: <Sparkles size={36} />,
        title: "Preserve The Magic",
        desc: "Relive every joyous moment forever through your secure, high-definition digital memory vault."
    }
];

const HowItWorks: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["0.8 end", "center center"]
    });

    const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

    return (
        <section className="how-it-works-section" ref={containerRef}>
            <div className="container relative">
                <div className="hiw-header">
                    <span className="section-eyebrow">The Journey</span>
                    <h2 className="section-title">How It Works</h2>
                </div>

                <div className="steps-container">
                    {/* The Animated Connector Line (Desktop) */}
                    <div className="animated-connector-bg">
                        <motion.div
                            className="animated-connector-fill"
                            style={{ scaleX, transformOrigin: 'left' }}
                        />
                    </div>

                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            className="step-card group"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                        >
                            {/* Decorative glowing background on hover */}
                            <div className="step-hover-glow" />

                            <div className="step-number">0{index + 1}</div>

                            <motion.div
                                className="step-icon-container"
                                whileHover={{ scale: 1.1, rotate: 5 }}
                                transition={{ type: "spring", stiffness: 300 }}
                            >
                                {step.icon}
                            </motion.div>

                            <h3 className="step-title">{step.title}</h3>
                            <p className="step-desc">{step.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;

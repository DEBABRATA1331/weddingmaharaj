import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Globe, HeartHandshake, Image as ImageIcon, Sparkles } from 'lucide-react';
import './Features.css';

const featuresData = [
    {
        icon: <Globe size={32} />,
        title: "Your Digital Love Story",
        items: ["Your names in a beautiful URL", "Seamless event itineraries", "High-res couple portraits", "Anticipation countdowns"]
    },
    {
        icon: <HeartHandshake size={32} />,
        title: "Elegant E-Invitations",
        items: ["Breathtaking animated cards", "Hassle-free digital entry", "Track who is celebrating with you", "Gentle, automated nudges"]
    },
    {
        icon: <ImageIcon size={32} />,
        title: "Eternal Memory Vault",
        items: ["Relive your wedding day in HD", "Treasured guest blessings", "Secure lifetime cloud storage", "Your personalized love theme"]
    },
    {
        icon: <Sparkles size={32} />,
        title: "Effortless Automations",
        items: ["Thoughtful pre-wedding reminders", "Day-of excitement alerts", "Real-time event updates", "Warm digital thank you notes"]
    }
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { type: "spring", stiffness: 100 }
    }
};

interface TiltCardProps {
    children: React.ReactNode;
}

const TiltCard: React.FC<TiltCardProps> = ({ children }) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
    const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            className="feature-card"
            variants={itemVariants}
            style={{
                rotateY,
                rotateX,
                transformStyle: "preserve-3d"
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            <div className="feature-card-inner" style={{ transformStyle: "preserve-3d" }}>
                {children}
            </div>

            {/* Ambient subtle glow based on mouse position */}
            <motion.div
                className="ambient-glow"
                style={{
                    x: useTransform(mouseXSpring, [-0.5, 0.5], ["-50%", "50%"]),
                    y: useTransform(mouseYSpring, [-0.5, 0.5], ["-50%", "50%"])
                }}
            />
        </motion.div>
    );
};

const Features: React.FC = () => {
    return (
        <section className="features-section" style={{ perspective: "1200px" }}>
            <div className="container">
                <div className="features-header">
                    <span className="section-eyebrow">Everything You Need</span>
                    <h2 className="section-title">The Complete Wedding Suite</h2>
                </div>

                <motion.div
                    className="features-grid"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    style={{ perspective: "1200px" }}
                >
                    {featuresData.map((feature, index) => (
                        <TiltCard key={index}>
                            <div className="feature-icon-wrapper">
                                {feature.icon}
                            </div>
                            <h3 className="feature-title">{feature.title}</h3>
                            <ul className="feature-list">
                                {feature.items.map((item, i) => (
                                    <li key={i}>{item}</li>
                                ))}
                            </ul>
                        </TiltCard>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Features;

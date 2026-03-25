import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Quote } from 'lucide-react';
import './Testimonials.css';

const testimonials = [
    {
        quote: "WedMaharaja made organizing our wedding an absolute breeze. The memory vault is something we'll treasure forever.",
        name: "Priya & Rahul",
        date: "December 2025"
    },
    {
        quote: "The digital invitations were stunning, and tracking guest attendance saved us countless hours of stress.",
        name: "Anita & Vikram",
        date: "October 2025"
    },
    {
        quote: "The Live streaming addon allowed our grandparents to join our special day from across the world. Invaluable.",
        name: "Neha & Siddharth",
        date: "January 2026"
    }
];

interface TiltCardProps {
    children: React.ReactNode;
    index: number;
}

const TiltCard: React.FC<TiltCardProps> = ({ children, index }) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
    const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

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
            className="testimonial-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            style={{
                rotateY,
                rotateX,
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            {children}
        </motion.div>
    );
};

const Testimonials: React.FC = () => {
    return (
        <section className="testimonials-section">
            <div className="container">
                <div className="testimonials-header">
                    <h2 className="section-title">Happy Couples</h2>
                </div>

                <div className="testimonials-grid">
                    {testimonials.map((t, i) => (
                        <TiltCard key={i} index={i}>
                            <Quote className="quote-icon" size={32} />
                            <p className="quote-text">{t.quote}</p>
                            <div className="quote-author">
                                <h4>{t.name}</h4>
                                <span>{t.date}</span>
                            </div>
                        </TiltCard>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;

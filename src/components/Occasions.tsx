import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Gift, PartyPopper, CalendarDays, Sparkles } from 'lucide-react';
import './Occasions.css';

const occasions = [
    {
        title: "Weddings",
        icon: <Heart size={36} />,
        desc: "Create a complete digital wedding universe with website, elegant e-invitations, guest attendance tracking, memory vault, custom couple song, and smart reminders.",
        cta: "Create Wedding Website",
        highlight: true,
    },
    {
        title: "Love Story Page",
        icon: <Sparkles size={28} />,
        desc: "Surprise your partner with a personalized love website featuring your story timeline, photo slideshow, background music, and secret message reveal.",
        cta: "Create Love Page",
        highlight: false,
    },
    {
        title: "Anniversary Celebration",
        icon: <CalendarDays size={28} />,
        desc: "Relive your journey together with a memory timeline, custom couple song, anniversary countdown, and private digital gallery.",
        cta: "Create Anniversary Page",
        highlight: false,
    },
    {
        title: "Birthday & Parties",
        icon: <PartyPopper size={28} />,
        desc: "Send digital invitations, manage attendance, share event details, and preserve party memories in a beautiful online space.",
        cta: "Create Party Website",
        highlight: false,
    },
    {
        title: "Special Occasions",
        icon: <Gift size={28} />,
        desc: "Engagements, baby showers, housewarming, and more — build elegant event websites for every milestone.",
        cta: "Explore Occasions",
        highlight: false,
    }
];

const Occasions: React.FC = () => {
    return (
        <section className="occasions-section container">
            <div className="occasions-header">
                <span className="section-eyebrow">Celebrate Every Moment</span>
                <h2 className="section-title">From first love to forever</h2>
                <p className="section-subtitle">
                    Create beautiful digital experiences for every special occasion.
                </p>
            </div>

            <div className="occasions-grid">
                {occasions.map((occ, index) => (
                    <motion.div
                        key={index}
                        className={`occasion-card ${occ.highlight ? 'occasion-highlight' : ''}`}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                        <div className="occasion-icon">
                            {occ.icon}
                        </div>
                        <h3 className="occasion-title">{occ.title}</h3>
                        <p className="occasion-desc">{occ.desc}</p>
                        <button className={`btn full-width ${occ.highlight ? 'btn-primary' : 'btn-outline'}`}>
                            {occ.cta}
                        </button>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Occasions;

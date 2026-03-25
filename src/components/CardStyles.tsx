import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import './CardStyles.css';

const cardStyles = [
    {
        title: "The Royal Heritage",
        description: "Deep maroons with gold foil accents inspired by Rajasthani palaces.",
        image: "/card_royal.png"
    },
    {
        title: "Modern Minimalist",
        description: "Clean typography with subtle watercolor florals for a contemporary feel.",
        image: "/card_modern.png"
    },
    {
        title: "Vedic Elegance",
        description: "Sanskrit shlokas interwoven with intricate mandala art.",
        image: "/card_vedic.png"
    }
];

const CardStyles: React.FC = () => {
    const [selectedCard, setSelectedCard] = useState<typeof cardStyles[0] | null>(null);

    return (
        <>
            <section className="card-styles-section container">
                <div className="card-styles-header">
                    <span className="section-eyebrow">Exquisite Designs</span>
                    <h2 className="section-title">Digital Marriage Cards</h2>
                    <p className="card-styles-subtitle">Choose from our handcrafted selection of premium, culturally rich invitation templates.</p>
                </div>

                <div className="card-styles-grid">
                    {cardStyles.map((style, index) => (
                        <motion.div
                            key={index}
                            className="card-style-item"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            whileHover={{ y: -10 }}
                        >
                            <div className="card-style-image" style={{ backgroundImage: `url(${style.image})` }}>
                                <div className="card-overlay">
                                    <button
                                        className="btn btn-primary btn-small"
                                        onClick={() => setSelectedCard(style)}
                                    >
                                        Live Preview
                                    </button>
                                </div>
                            </div>
                            <div className="card-style-content">
                                <h3>{style.title}</h3>
                                <p>{style.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Fullscreen Preview Modal */}
            <AnimatePresence>
                {selectedCard && (
                    <motion.div
                        className="preview-modal-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedCard(null)}
                    >
                        <motion.div
                            className="preview-modal-content"
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            onClick={(e) => e.stopPropagation()} /* Prevent closing when clicking content */
                        >
                            <button
                                className="preview-close-btn"
                                onClick={() => setSelectedCard(null)}
                            >
                                <X size={24} />
                            </button>
                            <div className="preview-image-container">
                                <img src={selectedCard.image} alt={selectedCard.title} className="preview-full-image" />
                            </div>
                            <div className="preview-info">
                                <h3>{selectedCard.title}</h3>
                                <p>{selectedCard.description}</p>
                                <button className="btn btn-primary">Select This Design</button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default CardStyles;

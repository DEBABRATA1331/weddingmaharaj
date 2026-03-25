import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './FloatingElements.css';

const FloatingElements: React.FC = () => {
    const { scrollYProgress } = useScroll();

    // Different parallax speeds
    const y1 = useTransform(scrollYProgress, [0, 1], [0, -400]);
    const y2 = useTransform(scrollYProgress, [0, 1], [0, 300]);
    const y3 = useTransform(scrollYProgress, [0, 1], [0, -600]);
    const y4 = useTransform(scrollYProgress, [0, 1], [0, 200]);
    const y5 = useTransform(scrollYProgress, [0, 1], [0, -800]);

    return (
        <div className="floating-elements-container">
            {/* Diya 1 */}
            <motion.div
                className="cultural-item diya"
                style={{ top: '15%', left: '5%', y: y1 }}
                animate={{ rotate: [0, 10, 0], scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            >
                🪔
            </motion.div>

            {/* Lotus 1 */}
            <motion.div
                className="cultural-item lotus"
                style={{ top: '30%', right: '8%', y: y2 }}
                animate={{ rotate: [0, -15, 0], scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 1 }}
            >
                🪷
            </motion.div>

            {/* Mandala 1 (simulated with emojis/css) */}
            <motion.div
                className="cultural-item mandala"
                style={{ top: '55%', left: '2%', y: y3 }}
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
            >
                🏵️
            </motion.div>

            {/* Diya 2 */}
            <motion.div
                className="cultural-item diya"
                style={{ top: '75%', right: '4%', y: y4 }}
                animate={{ rotate: [0, -10, 0], scale: [1, 1.15, 1] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 2 }}
            >
                🪔
            </motion.div>

            {/* Lotus 2 */}
            <motion.div
                className="cultural-item lotus"
                style={{ top: '90%', left: '10%', y: y5 }}
                animate={{ rotate: [0, 20, 0], scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 0.5 }}
            >
                🪷
            </motion.div>
        </div>
    );
};

export default FloatingElements;

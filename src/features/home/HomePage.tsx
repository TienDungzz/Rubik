import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PUZZLE_REGISTRY } from '../../config/puzzleRegistry';

export default function HomePage() {
    const [selectedSize, setSelectedSize] = useState<number | null>(null);
    const navigate = useNavigate();
    const cubeVariants = PUZZLE_REGISTRY.cube.variants;

    const handleStart = () => {
        if (selectedSize) {
            navigate(`/play?puzzle=cube&size=${selectedSize}`);
        }
    };

    return (
        <div className="overlay-container">
            <motion.h1
                className="home-title"
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                Rubik&apos;s Cube
            </motion.h1>

            <motion.p
                style={{ marginBottom: '2rem', fontSize: '1.2rem', opacity: 0.8 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
            >
                Select your challenge
            </motion.p>

            <motion.div
                className="size-selector"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
            >
                {cubeVariants.map((variant) => (
                    <button
                        key={variant.id}
                        type="button"
                        className="size-btn"
                        disabled={!variant.enabled}
                        style={{
                            borderColor:
                                selectedSize === variant.size
                                    ? '#00b4db'
                                    : 'rgba(255,255,255,0.2)',
                            background:
                                selectedSize === variant.size
                                    ? 'rgba(0, 180, 219, 0.2)'
                                    : 'rgba(255,255,255,0.1)',
                            transform:
                                selectedSize === variant.size ? 'translateY(-10px)' : 'none',
                            boxShadow:
                                selectedSize === variant.size
                                    ? '0 10px 20px rgba(0, 180, 219, 0.4)'
                                    : 'none',
                        }}
                        onClick={() => setSelectedSize(variant.size)}
                    >
                        {variant.label}
                        <span>{variant.desc}</span>
                    </button>
                ))}
            </motion.div>

            <motion.button
                type="button"
                className={`start-btn ${selectedSize ? 'active' : ''}`}
                onClick={handleStart}
                initial={{ opacity: 0 }}
                animate={{ opacity: selectedSize ? 1 : 0.5 }}
                whileHover={selectedSize ? { scale: 1.05 } : {}}
                whileTap={selectedSize ? { scale: 0.95 } : {}}
            >
                Decrypt Memories
            </motion.button>
        </div>
    );
}

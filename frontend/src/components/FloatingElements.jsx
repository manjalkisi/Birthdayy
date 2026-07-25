import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const SYMBOLS = ['❤️', '🌸', '🌷', '💜', '✨', '💕', '🦋', '🌟', '💫', '🎀'];

const FloatingElements = () => {
  const [elements, setElements] = useState([]);

  useEffect(() => {
    const newElements = Array.from({ length: 25 }, (_, i) => ({
      id: i,
      symbol: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
      left: `${Math.random() * 98}vw`,
      duration: Math.random() * 14 + 12,
      delay: Math.random() * 8,
      size: Math.random() * 14 + 10,
      opacity: Math.random() * 0.4 + 0.3,
      wobbleX: (Math.random() - 0.5) * 60,
    }));
    setElements(newElements);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {elements.map((el) => (
        <motion.div
          key={el.id}
          initial={{ y: '105vh', x: el.left, opacity: 0, rotate: 0, scale: 0.5 }}
          animate={{
            y: '-8vh',
            x: [el.left, `calc(${el.left} + ${el.wobbleX}px)`, `calc(${el.left} - ${el.wobbleX / 2}px)`, el.left],
            opacity: [0, el.opacity, el.opacity, 0],
            rotate: [0, 120, 240, 360],
            scale: [0.5, 1, 1, 0.7],
          }}
          transition={{
            duration: el.duration,
            repeat: Infinity,
            delay: el.delay,
            ease: 'linear',
            x: {
              duration: el.duration,
              repeat: Infinity,
              delay: el.delay,
              ease: 'easeInOut',
            },
          }}
          style={{
            position: 'absolute',
            fontSize: `${el.size}px`,
            filter: 'blur(0.3px)',
          }}
        >
          {el.symbol}
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingElements;

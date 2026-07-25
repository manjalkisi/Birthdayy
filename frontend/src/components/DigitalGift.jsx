import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CONFETTI_COLORS = ['#C8A2C8', '#EADCF8', '#FFB3C6', '#D8BFD8', '#FFF0F5', '#b06bb0', '#f9c9e0'];
const CONFETTI_SHAPES = [true, false]; // true = circle, false = square

const Confetti = ({ count = 80 }) => {
  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
    size: Math.random() * 10 + 4,
    delay: Math.random() * 0.8,
    duration: Math.random() * 2 + 1.5,
    rotation: Math.random() * 720 - 360,
    isCircle: CONFETTI_SHAPES[Math.floor(Math.random() * 2)],
    wobble: Math.random() * 40 - 20,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: '-5vh', x: `${p.x}vw`, rotate: 0, opacity: 1, scale: 1 }}
          animate={{
            y: '110vh',
            x: [`${p.x}vw`, `${p.x + p.wobble}vw`, `${p.x - p.wobble / 2}vw`],
            rotate: p.rotation,
            opacity: [1, 1, 0.8, 0],
            scale: [1, 0.8, 0.6],
          }}
          transition={{
            duration: p.duration + 1.5,
            delay: p.delay,
            ease: 'easeIn',
          }}
          style={{
            position: 'absolute',
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            borderRadius: p.isCircle ? '50%' : '2px',
          }}
        />
      ))}
    </div>
  );
};

const DigitalGift = () => {
  const [opened, setOpened] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleOpen = () => {
    if (opened) return;
    setOpened(true);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 5000);
  };

  return (
    <section className="w-full max-w-xl mx-auto px-6 py-20 text-center relative z-10">
      {showConfetti && <Confetti />}

      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mb-12"
      >
        <p className="font-poppins text-sm text-text/40 tracking-widest uppercase mb-3">just for you</p>
        <h2 className="text-6xl md:text-7xl font-sacramento text-gradient drop-shadow-sm mb-4">
          A Gift For You 🎁
        </h2>
        <div className="section-divider" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        className="glass rounded-3xl p-12 shadow-xl flex flex-col items-center relative overflow-hidden border-gradient"
      >
        {/* Background shimmer on opening */}
        <AnimatePresence>
          {opened && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.4, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/30 to-accent/20 pointer-events-none"
            />
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div
              key="closed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 1.2, y: -20 }}
              transition={{ exit: { duration: 0.4 } }}
              className="flex flex-col items-center relative z-10"
            >
              <motion.div
                animate={{
                  y: [0, -14, 0],
                  rotate: [0, -5, 5, 0],
                  filter: [
                    'drop-shadow(0 4px 12px rgba(200,162,200,0.2))',
                    'drop-shadow(0 12px 24px rgba(200,162,200,0.5))',
                    'drop-shadow(0 4px 12px rgba(200,162,200,0.2))',
                  ],
                }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                className="text-8xl mb-8 cursor-pointer select-none"
                onClick={handleOpen}
                role="button"
                tabIndex={0}
                aria-label="Open your gift"
                onKeyDown={(e) => e.key === 'Enter' && handleOpen()}
              >
                🎁
              </motion.div>
              <p className="font-poppins text-text/60 mb-6 text-sm leading-relaxed max-w-xs">
                A little something made with all my heart — click to unwrap!
              </p>
              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleOpen}
                id="open-gift-btn"
                className="bg-gradient-to-r from-primary/30 to-accent/40 hover:from-primary/50 hover:to-accent/60 border border-primary/40 text-text px-10 py-3.5 rounded-full font-poppins font-medium transition-all duration-300 shadow-sm"
              >
                Open Gift 🎀
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="opened"
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 180, damping: 12 }}
              className="flex flex-col items-center relative z-10"
            >
              <motion.div
                animate={{
                  rotate: [0, -15, 15, -10, 10, -5, 5, 0],
                  scale: [1, 1.1, 1],
                }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="text-8xl mb-6 select-none"
              >
                🎉
              </motion.div>
              <motion.h3
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="font-sacramento text-5xl md:text-6xl text-gradient mb-5"
              >
                I love you ❤️
              </motion.h3>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="font-poppins text-text/65 leading-relaxed text-sm max-w-xs"
              >
                This is my gift to you — a little corner of the internet made entirely for you,
                filled with love, memories, and a heart that beats only for you.
              </motion.p>

              {/* Stars */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="flex gap-3 mt-6 text-2xl"
              >
                {['⭐', '🌟', '✨', '🌟', '⭐'].map((s, i) => (
                  <motion.span
                    key={i}
                    animate={{ scale: [1, 1.3, 1], rotate: [0, 20, 0] }}
                    transition={{ duration: 1.5, delay: i * 0.1, repeat: Infinity, ease: 'easeInOut' }}
                    className="select-none"
                  >
                    {s}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default DigitalGift;

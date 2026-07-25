import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const DEFAULT_LETTER = `My Dearest,

Every moment with you has become one of my favorite memories.

You have this incredible way of making even the ordinary feel magical — a quiet walk, a simple conversation, a look that says everything without words.

Thank you for always being there for me. For your warmth, your patience, and the way you love so fully.

You make ordinary days feel special, and extraordinary days feel like dreams I never want to wake from.

I hope this birthday becomes one of your happiest days — because you deserve nothing less than every beautiful thing this world has to offer.

Happy Birthday once again. I am so lucky you exist.

Love, always,
Your Person ❤️`;

const LoveLetter = ({ text, name }) => {
  const [displayed, setDisplayed] = useState('');
  const [started, setStarted] = useState(false);
  const [done, setDone] = useState(false);

  const letterContent = text || DEFAULT_LETTER;

  useEffect(() => {
    if (!started) return;
    setDisplayed('');
    setDone(false);
    let i = 0;
    const interval = setInterval(() => {
      if (i < letterContent.length) {
        setDisplayed(letterContent.slice(0, i + 1));
        i++;
      } else {
        setDone(true);
        clearInterval(interval);
      }
    }, 20);
    return () => clearInterval(interval);
  }, [started, letterContent]);

  return (
    <section className="w-full max-w-2xl mx-auto px-6 py-20 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="text-center mb-12"
      >
        <p className="font-poppins text-sm text-text/40 tracking-widest uppercase mb-3">written with love</p>
        <h2 className="text-6xl md:text-7xl font-sacramento text-gradient drop-shadow-sm mb-4">
          A Letter For {name || 'You'} 💌
        </h2>
        <div className="section-divider" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="glass rounded-3xl shadow-xl overflow-hidden border-gradient"
      >
        <div className="flex items-center gap-2 px-6 py-3 bg-primary/10 border-b border-primary/10">
          <div className="w-3 h-3 rounded-full bg-rose-300" />
          <div className="w-3 h-3 rounded-full bg-amber-200" />
          <div className="w-3 h-3 rounded-full bg-green-200" />
          <span className="ml-3 font-poppins text-xs text-text/40 tracking-widest">letter_for_{name ? name.toLowerCase().replace(/\s+/g, '_') : 'you'}.txt</span>
        </div>

        <div className="p-8 md:p-12">
          <AnimatePresence mode="wait">
            {!started ? (
              <motion.div
                key="closed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="text-center"
              >
                <motion.div
                  animate={{
                    rotate: [0, -5, 5, -5, 0],
                    scale: [1, 1.05, 1],
                  }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  className="text-7xl mb-6 select-none"
                >
                  💌
                </motion.div>
                <p className="font-poppins text-text/60 mb-8 text-base leading-relaxed max-w-xs mx-auto">
                  A letter written from the heart, just for {name || 'you'}...
                </p>
                <motion.button
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setStarted(true)}
                  id="read-letter-btn"
                  className="bg-gradient-to-r from-primary/30 to-accent/40 hover:from-primary/50 hover:to-accent/60 border border-primary/40 text-text px-10 py-3.5 rounded-full font-poppins font-medium transition-all duration-300 shadow-sm"
                >
                  Read the Letter 💌
                </motion.button>
              </motion.div>
            ) : (
              <motion.div key="letter" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <pre
                  className="font-poppins text-text/80 leading-loose whitespace-pre-wrap text-sm md:text-base"
                  aria-label="Love letter content"
                >
                  {displayed}
                  {!done && <span className="cursor-blink text-primary font-bold ml-0.5">|</span>}
                </pre>

                {done && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="mt-8 flex items-center justify-center gap-3"
                  >
                    <div className="h-px flex-1 bg-gradient-to-r from-transparent to-primary/30" />
                    <motion.span
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="text-2xl"
                    >
                      ❤️
                    </motion.span>
                    <div className="h-px flex-1 bg-gradient-to-l from-transparent to-primary/30" />
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
};

export default LoveLetter;

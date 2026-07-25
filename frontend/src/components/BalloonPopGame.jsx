import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BALLOONS = [
  { id: 1, color: 'bg-rose-300', text: 'You brighten up every room you enter! ☀️', emoji: '🎈' },
  { id: 2, color: 'bg-purple-300', text: 'Your laugh is the sweetest song ever created! 🎵', emoji: '🎈' },
  { id: 3, color: 'bg-pink-300', text: 'I am so grateful for every single moment with you! ❤️', emoji: '🎈' },
  { id: 4, color: 'bg-amber-200', text: 'May this year be filled with dream-come-true moments! ✨', emoji: '🎈' },
  { id: 5, color: 'bg-fuchsia-300', text: 'You are loved more than words could ever describe! 🌷', emoji: '🎈' },
  { id: 6, color: 'bg-violet-300', text: 'Keep shining as bright as the star you are! ⭐', emoji: '🎈' },
];

const BalloonPopGame = () => {
  const [popped, setPopped] = useState([]);
  const [activeWish, setActiveWish] = useState(null);

  const popBalloon = (b) => {
    if (popped.includes(b.id)) return;
    setPopped((prev) => [...prev, b.id]);
    setActiveWish(b.text);
  };

  const resetBalloons = () => {
    setPopped([]);
    setActiveWish(null);
  };

  return (
    <section className="w-full max-w-4xl mx-auto px-6 py-20 text-center relative z-10">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mb-12"
      >
        <p className="font-poppins text-sm text-text/40 tracking-widest uppercase mb-3">interactive fun</p>
        <h2 className="text-6xl md:text-7xl font-sacramento text-gradient drop-shadow-sm mb-4">
          Pop The Birthday Balloons 🎈
        </h2>
        <div className="section-divider" />
        <p className="text-text/60 font-poppins text-sm max-w-md mx-auto">
          Click on any floating balloon to pop it and reveal a hidden birthday note!
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="glass rounded-3xl p-8 md:p-12 shadow-xl relative overflow-hidden flex flex-col items-center"
      >
        {/* Balloon Playground */}
        <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10 my-6 min-h-[220px] w-full">
          {BALLOONS.map((b, idx) => {
            const isPopped = popped.includes(b.id);
            return (
              <AnimatePresence key={b.id} mode="wait">
                {!isPopped ? (
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{
                      y: [0, -15, 0],
                      rotate: [-3, 3, -3],
                      opacity: 1,
                    }}
                    exit={{ scale: 1.6, opacity: 0 }}
                    transition={{
                      y: { duration: 3 + idx * 0.4, repeat: Infinity, ease: 'easeInOut' },
                      rotate: { duration: 4 + idx * 0.5, repeat: Infinity, ease: 'easeInOut' },
                    }}
                    whileHover={{ scale: 1.15, cursor: 'pointer' }}
                    whileTap={{ scale: 0.8 }}
                    onClick={() => popBalloon(b)}
                    className="flex flex-col items-center group relative select-none"
                  >
                    {/* Balloon Body */}
                    <div
                      className={`w-16 h-20 md:w-20 md:h-24 rounded-t-full rounded-b-[40%] ${b.color} shadow-lg border border-white/60 flex items-center justify-center relative`}
                    >
                      <div className="absolute top-2 left-3 w-3 h-6 rounded-full bg-white/40 transform -rotate-45 pointer-events-none" />
                      <span className="text-white/90 text-sm font-poppins font-bold">Pop!</span>
                    </div>

                    {/* Balloon Knot & String */}
                    <div className={`w-3 h-2 ${b.color} rounded-sm -mt-0.5`} />
                    <div className="w-0.5 h-12 bg-text/20 rounded-full" />
                  </motion.div>
                ) : (
                  <motion.div
                    key={`popped-${b.id}`}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-16 h-20 md:w-20 md:h-24 rounded-2xl bg-white/40 border border-primary/30 flex items-center justify-center text-xl shadow-inner select-none"
                  >
                    💖
                  </motion.div>
                )}
              </AnimatePresence>
            );
          })}
        </div>

        {/* Revealed Wish Message Display */}
        <div className="w-full max-w-lg min-h-[90px] flex items-center justify-center mt-4">
          <AnimatePresence mode="wait">
            {activeWish ? (
              <motion.div
                key={activeWish}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="glass p-5 rounded-2xl border border-primary/40 text-text font-poppins text-base font-medium shadow-md text-center"
              >
                {activeWish}
              </motion.div>
            ) : (
              <p className="text-text/40 font-poppins text-xs uppercase tracking-widest">
                {popped.length === BALLOONS.length ? 'All balloons popped! 🎉' : 'Click a balloon above'}
              </p>
            )}
          </AnimatePresence>
        </div>

        {/* Reset Button */}
        {popped.length > 0 && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={resetBalloons}
            className="mt-6 text-xs font-poppins text-text/50 hover:text-text underline tracking-wider"
          >
            Reset Balloons 🎈
          </motion.button>
        )}
      </motion.div>
    </section>
  );
};

export default BalloonPopGame;

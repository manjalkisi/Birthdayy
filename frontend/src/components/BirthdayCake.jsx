import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CANDLE_COUNT = 5;

const BirthdayCake = () => {
  const [litCandles, setLitCandles] = useState(Array(CANDLE_COUNT).fill(true));
  const [blownOut, setBlownOut] = useState(false);
  const [showWish, setShowWish] = useState(false);

  const extinguishCandle = (index) => {
    if (!litCandles[index]) return;
    const next = [...litCandles];
    next[index] = false;
    setLitCandles(next);

    // If all blown out
    if (next.every((c) => !c)) {
      setBlownOut(true);
      setTimeout(() => setShowWish(true), 600);
    }
  };

  const blowAllCandles = () => {
    setLitCandles(Array(CANDLE_COUNT).fill(false));
    setBlownOut(true);
    setTimeout(() => setShowWish(true), 600);
  };

  const relightCandles = () => {
    setLitCandles(Array(CANDLE_COUNT).fill(true));
    setBlownOut(false);
    setShowWish(false);
  };

  return (
    <section className="w-full max-w-3xl mx-auto px-6 py-20 text-center relative z-10">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mb-12"
      >
        <p className="font-poppins text-sm text-text/40 tracking-widest uppercase mb-3">make a wish</p>
        <h2 className="text-6xl md:text-7xl font-sacramento text-gradient drop-shadow-sm mb-4">
          Blow Your Birthday Candles 🕯️
        </h2>
        <div className="section-divider" />
        <p className="text-text/60 font-poppins text-sm max-w-md mx-auto">
          {blownOut
            ? 'Your wish has been sent to the stars! ✨'
            : 'Tap on each candle or click the button below to blow out your birthday candles!'}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="glass rounded-3xl p-10 md:p-14 shadow-xl relative overflow-hidden flex flex-col items-center border-gradient"
      >
        {/* Cake Container */}
        <div className="relative my-8 flex flex-col items-center select-none">
          {/* Candles row */}
          <div className="flex justify-center items-end gap-5 md:gap-7 mb-1 z-20">
            {litCandles.map((isLit, i) => (
              <div
                key={i}
                onClick={() => extinguishCandle(i)}
                className="flex flex-col items-center cursor-pointer group"
                title={isLit ? 'Click to blow out candle' : 'Candle blown out'}
              >
                {/* Flame */}
                <AnimatePresence mode="wait">
                  {isLit ? (
                    <motion.div
                      key="flame"
                      initial={{ scale: 0 }}
                      animate={{
                        scale: [1, 1.15, 0.95, 1.1, 1],
                        rotate: [-2, 3, -3, 2, 0],
                      }}
                      exit={{ opacity: 0, scale: 0, y: -10 }}
                      transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                      className="w-5 h-7 rounded-full bg-gradient-to-t from-amber-500 via-orange-400 to-yellow-200 shadow-[0_0_15px_#f59e0b] origin-bottom mb-1"
                    />
                  ) : (
                    <motion.div
                      key="smoke"
                      initial={{ opacity: 0.8, y: 0, scale: 0.5 }}
                      animate={{ opacity: 0, y: -25, scale: 1.8 }}
                      transition={{ duration: 1 }}
                      className="w-3 h-3 rounded-full bg-gray-400/60 mb-1 blur-xs"
                    />
                  )}
                </AnimatePresence>

                {/* Candle Stick */}
                <div className="w-3.5 h-14 md:h-16 rounded-t-sm bg-gradient-to-b from-pink-300 via-purple-300 to-rose-200 border border-white/50 shadow-sm relative overflow-hidden">
                  <div className="absolute inset-x-0 top-2 h-1 bg-white/40" />
                  <div className="absolute inset-x-0 top-6 h-1 bg-white/40" />
                  <div className="absolute inset-x-0 top-10 h-1 bg-white/40" />
                </div>
              </div>
            ))}
          </div>

          {/* Top Cake Tier */}
          <div className="w-48 md:w-56 h-16 rounded-t-3xl bg-gradient-to-r from-pink-200 via-purple-200 to-rose-200 border-t-4 border-white/80 shadow-inner flex items-center justify-center relative overflow-hidden">
            {/* Frosting drips */}
            <div className="absolute top-0 inset-x-0 flex justify-around text-white/70 text-xs">
              <span>💧</span><span>💧</span><span>💧</span><span>💧</span><span>💧</span>
            </div>
            <span className="font-sacramento text-2xl text-purple-700/60 font-bold z-10">Happy Birthday</span>
          </div>

          {/* Middle Cake Tier */}
          <div className="w-64 md:w-72 h-20 bg-gradient-to-r from-rose-200 via-pink-200 to-purple-200 border-t-4 border-white/80 shadow-md flex items-center justify-around px-6 relative">
            <span className="text-xl">🌸</span>
            <span className="text-xl">✨</span>
            <span className="text-xl">🌸</span>
            <span className="text-xl">✨</span>
          </div>

          {/* Bottom Cake Tier */}
          <div className="w-80 md:w-96 h-24 rounded-b-2xl bg-gradient-to-r from-purple-200 via-pink-200 to-rose-300 border-t-4 border-white shadow-lg flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-x-0 bottom-2 flex justify-center gap-3 text-white/50 text-xs font-poppins tracking-widest uppercase">
              • Made With Love •
            </div>
          </div>

          {/* Cake Stand Plate */}
          <div className="w-96 md:w-[420px] h-4 rounded-full bg-white/70 shadow-xl border border-primary/20 mt-1" />
        </div>

        {/* Buttons */}
        <div className="mt-4 flex flex-wrap justify-center gap-4 z-20">
          {!blownOut ? (
            <motion.button
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              onClick={blowAllCandles}
              className="bg-gradient-to-r from-primary/40 to-accent/50 hover:from-primary/60 hover:to-accent/70 border border-primary/50 text-text px-8 py-3 rounded-full font-poppins font-medium transition-all shadow-md flex items-center gap-2"
            >
              <span>Blow Out Candles 💨</span>
            </motion.button>
          ) : (
            <motion.button
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              onClick={relightCandles}
              className="bg-white/60 hover:bg-white/80 border border-primary/30 text-text px-8 py-3 rounded-full font-poppins font-medium transition-all shadow-sm flex items-center gap-2 text-sm"
            >
              <span>Relight Candles 🕯️</span>
            </motion.button>
          )}
        </div>

        {/* Wish Card Modal */}
        <AnimatePresence>
          {showWish && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="mt-8 p-6 glass rounded-2xl border border-primary/30 max-w-md w-full text-center shadow-lg"
            >
              <div className="text-4xl mb-2">🌟</div>
              <h3 className="font-sacramento text-4xl text-primary mb-2">A Secret Wish Released!</h3>
              <p className="font-poppins text-text/70 text-sm leading-relaxed">
                May every single candle you blew out today bring a dream to life, a reason to smile, and endless happiness into your year ahead! ❤️
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default BirthdayCake;

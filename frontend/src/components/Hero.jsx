import { motion } from 'framer-motion';
import { useRef, useState } from 'react';

const Hero = ({ onOpen, name }) => {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);


  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen w-full flex flex-col items-center justify-center relative z-10 overflow-hidden"
    >
      {/* Ambient background layers */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.1, 1], rotate: [0, 5, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[-20%] left-[-15%] w-[500px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(234,220,248,0.6) 0%, transparent 65%)' }}
        />
        <motion.div
          animate={{ scale: [1.1, 1, 1.1], rotate: [0, -5, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-[-20%] right-[-15%] w-[500px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(200,162,200,0.4) 0%, transparent 65%)' }}
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], y: [0, -20, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[40%] right-[10%] w-64 h-64 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(255,179,198,0.3) 0%, transparent 70%)' }}
        />
      </div>

      {/* Sparkles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-lg select-none pointer-events-none"
          style={{
            top: `${15 + Math.sin(i * 1.2) * 35 + 35}%`,
            left: `${10 + (i * 11)}%`,
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0.5, 1.2, 0.5],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 3 + (i % 3),
            delay: i * 0.4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {['✨', '🌸', '💫', '⭐', '✨', '🌷', '💜', '🌟'][i]}
        </motion.div>
      ))}

      {/* Main content card */}
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="text-center px-6 max-w-2xl mx-auto relative z-10"
      >
        {/* Top tag */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-8 text-sm font-poppins text-text/60"
        >
          <span className="animate-wave">🎂</span>
          <span>Something special awaits you...</span>
        </motion.div>

        {/* Main title */}
        <h1 className="text-7xl md:text-9xl font-sacramento mb-6 leading-tight drop-shadow-lg">
          <motion.span
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="block text-gradient"
          >
            Happy
          </motion.span>
          <motion.span
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="block text-primary glow-text"
          >
            Birthday
          </motion.span>
        </h1>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 1.1, duration: 0.7 }}
          className="section-divider mb-8"
        />

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="text-lg md:text-2xl font-poppins text-text/70 mb-12 leading-relaxed max-w-lg mx-auto"
        >
          To {name || 'the most beautiful person in my life'} —{' '}
          <span className="font-semibold text-primary">I made this just for you.</span>
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.4, duration: 0.6, type: 'spring', stiffness: 200 }}
          className="relative inline-block"
        >
          {/* Pulse ring */}
          <motion.div
            className="absolute inset-0 rounded-full"
            animate={{ scale: [1, 1.3], opacity: [0.4, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut' }}
            style={{ border: '2px solid rgba(200,162,200,0.6)' }}
          />

          <motion.button
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.95 }}
            onHoverStart={() => setHovered(true)}
            onHoverEnd={() => setHovered(false)}
            onClick={onOpen}
            id="open-surprise-btn"
            className="relative glass px-10 py-5 rounded-full text-text font-poppins font-semibold text-lg tracking-wide shadow-lg overflow-hidden group border-gradient"
          >
            <motion.span
              className="relative z-10 flex items-center gap-3"
            >
              <span>Open Your Surprise</span>
              <motion.span
                animate={{ x: hovered ? 4 : 0 }}
                transition={{ type: 'spring', stiffness: 400 }}
              >
                🎁
              </motion.span>
            </motion.span>

            {/* Shimmer overlay */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full"
              animate={hovered ? { translateX: '200%' } : { translateX: '-100%' }}
              transition={{ duration: 0.6 }}
            />
          </motion.button>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="mt-16 flex flex-col items-center gap-2"
        >
          <p className="font-poppins text-xs text-text/30 tracking-widest uppercase">Scroll to explore</p>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="text-text/30 text-lg"
          >
            ↓
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default Hero;

import { motion } from 'framer-motion';

const petals = ['🌸', '🌷', '💜', '✨', '❤️'];

const LoadingScreen = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 1, ease: 'easeInOut' }}
      className="fixed inset-0 bg-background flex flex-col items-center justify-center z-50 overflow-hidden"
    >
      {/* Background decorative blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute top-[-10%] left-[-10%] w-96 h-96 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(234,220,248,0.5) 0%, transparent 70%)' }}
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], rotate: [360, 180, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute bottom-[-10%] right-[-10%] w-80 h-80 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(200,162,200,0.4) 0%, transparent 70%)' }}
        />
      </div>

      {/* Floating petals */}
      {petals.map((petal, i) => (
        <motion.div
          key={i}
          className="absolute text-2xl pointer-events-none select-none"
          initial={{ y: '110vh', x: `${10 + i * 18}vw`, opacity: 0 }}
          animate={{
            y: '-10vh',
            opacity: [0, 0.8, 0.8, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 4 + i * 0.5,
            delay: i * 0.3,
            repeat: Infinity,
            ease: 'easeOut',
          }}
        >
          {petal}
        </motion.div>
      ))}

      {/* Main content */}
      <div className="relative flex flex-col items-center gap-8 z-10">
        {/* Animated heart with rings */}
        <div className="relative flex items-center justify-center">
          {/* Outer pulse rings */}
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="absolute rounded-full border border-primary/40"
              style={{ width: 80 + i * 30, height: 80 + i * 30 }}
              animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }}
              transition={{
                duration: 2,
                delay: i * 0.4,
                repeat: Infinity,
                ease: 'easeOut',
              }}
            />
          ))}

          {/* Heart */}
          <motion.div
            animate={{
              scale: [1, 1.15, 1],
              filter: [
                'drop-shadow(0 0 8px rgba(200,162,200,0.4))',
                'drop-shadow(0 0 20px rgba(200,162,200,0.8))',
                'drop-shadow(0 0 8px rgba(200,162,200,0.4))',
              ],
            }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="text-5xl select-none"
          >
            ❤️
          </motion.div>
        </div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="font-sacramento text-5xl text-gradient glow-text text-center"
        >
          Preparing your surprise...
        </motion.h2>

        {/* Animated loading dots */}
        <div className="flex items-center gap-2">
          {[0, 1, 2, 3].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 rounded-full bg-primary"
              animate={{ scale: [1, 1.6, 1], opacity: [0.4, 1, 0.4] }}
              transition={{
                duration: 1,
                delay: i * 0.2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="font-poppins text-sm text-text/50 tracking-widest uppercase"
        >
          made with love ❤️
        </motion.p>
      </div>
    </motion.div>
  );
};

export default LoadingScreen;

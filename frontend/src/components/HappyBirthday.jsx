import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
};

const HappyBirthday = () => {
  return (
    <section className="w-full max-w-3xl mx-auto px-6 py-28 text-center relative z-10">
      {/* Background section tint */}
      <div className="absolute inset-0 bg-section-pink rounded-3xl pointer-events-none" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="relative z-10"
      >
        {/* Emoji row */}
        <motion.div variants={itemVariants} className="flex justify-center gap-4 text-4xl mb-8">
          {['🎂', '🎊', '🎉', '🎈', '🎀'].map((emoji, i) => (
            <motion.span
              key={i}
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 2 + i * 0.3,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: i * 0.2,
              }}
              className="inline-block select-none"
            >
              {emoji}
            </motion.span>
          ))}
        </motion.div>

        {/* Title */}
        <motion.h2
          variants={itemVariants}
          className="text-7xl md:text-8xl font-sacramento mb-4 leading-tight"
        >
          <span className="text-gradient drop-shadow-md">Happy Birthday,</span>
          <br />
          <span className="text-primary glow-text">My Love ❤️</span>
        </motion.h2>

        {/* Divider */}
        <motion.div variants={itemVariants} className="section-divider mb-10" />

        {/* Card */}
        <motion.div
          variants={itemVariants}
          className="glass rounded-3xl p-8 md:p-12 space-y-6 shadow-xl relative overflow-hidden"
        >
          {/* Corner accents */}
          <div className="absolute top-0 right-0 text-5xl opacity-10 select-none -translate-y-2 translate-x-2">🌸</div>
          <div className="absolute bottom-0 left-0 text-5xl opacity-10 select-none translate-y-2 -translate-x-2">🌷</div>

          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-text/80 leading-relaxed font-poppins"
          >
            May your smile always stay as beautiful as it is today.
            Thank you for making my life brighter every single day.
          </motion.p>
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-text/80 leading-relaxed font-poppins"
          >
            I hope this year brings you happiness, success, endless laughter,
            and every dream you've ever wished for.
          </motion.p>
          <motion.p
            variants={itemVariants}
            className="text-xl md:text-2xl text-text/90 font-semibold font-poppins"
          >
            Today is all about celebrating{' '}
            <span className="text-gradient font-bold">you</span>.
          </motion.p>
          <motion.p variants={itemVariants} className="text-5xl font-sacramento text-primary glow-text">
            Love you forever. ❤️
          </motion.p>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HappyBirthday;

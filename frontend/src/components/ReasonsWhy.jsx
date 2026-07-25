import { motion } from 'framer-motion';

const reasons = [
  { icon: '❤️', title: 'Your smile',              description: 'It lights up every room you walk into.', bg: 'from-rose-100/50 to-pink-50/50' },
  { icon: '🌸', title: 'Your kindness',            description: 'The way you care for everyone around you.', bg: 'from-pink-100/50 to-fuchsia-50/50' },
  { icon: '💜', title: 'Your caring nature',       description: 'You always know exactly what to say.', bg: 'from-purple-100/50 to-violet-50/50' },
  { icon: '✨', title: 'Your beautiful heart',     description: 'Pure, warm, and endlessly loving.', bg: 'from-yellow-50/50 to-amber-50/50' },
  { icon: '🥹', title: 'The way you understand me', description: 'You see me in ways no one else does.', bg: 'from-blue-50/40 to-purple-50/40' },
  { icon: '😊', title: 'Your laugh',               description: 'My absolute favorite sound in the world.', bg: 'from-pink-100/50 to-rose-100/50' },
  { icon: '🌷', title: 'Your support',             description: 'You believe in me even when I don\'t.', bg: 'from-rose-100/50 to-pink-50/50' },
  { icon: '🦋', title: 'Your spirit',              description: 'So free, so bright, so beautifully you.', bg: 'from-violet-100/50 to-purple-50/50' },
  { icon: '💕', title: 'Everything about you',    description: 'Every single little thing that makes you, you.', bg: 'from-fuchsia-100/50 to-pink-50/50' },
  { icon: '🌟', title: 'The way you love',         description: 'Deeply, truly, and completely.', bg: 'from-amber-50/50 to-yellow-50/50' },
];

const ReasonsWhy = () => {
  return (
    <section className="w-full max-w-5xl mx-auto px-6 py-20 relative z-10">
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="text-center mb-16"
      >
        <p className="font-poppins text-sm text-text/40 tracking-widest uppercase mb-3">all the little things</p>
        <h2 className="text-6xl md:text-7xl font-sacramento text-gradient drop-shadow-sm mb-4">
          Reasons I Love You 💕
        </h2>
        <div className="section-divider" />
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {reasons.map((reason, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -10, scale: 1.04 }}
            className="relative glass rounded-2xl p-6 text-center shadow-md cursor-default group overflow-hidden"
            style={{ transition: 'box-shadow 0.3s ease' }}
          >
            {/* Card background tint */}
            <div className={`absolute inset-0 bg-gradient-to-br ${reason.bg} rounded-2xl opacity-60`} />

            {/* Content */}
            <div className="relative z-10">
              <motion.div
                animate={{ y: [0, -4, 0], rotate: [0, 5, -5, 0] }}
                transition={{
                  duration: 3 + idx * 0.2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: idx * 0.15,
                }}
                className="text-4xl mb-4 inline-block"
              >
                {reason.icon}
              </motion.div>
              <h3 className="text-xl font-sacramento text-primary mb-2 group-hover:scale-105 transition-transform duration-200">
                {reason.title}
              </h3>
              <p className="text-text/60 font-poppins text-xs leading-relaxed">
                {reason.description}
              </p>
            </div>

            {/* Hover glow */}
            <motion.div
              className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ boxShadow: 'inset 0 0 30px rgba(200,162,200,0.2)' }}
            />

            {/* Bottom accent line */}
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-2xl" />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ReasonsWhy;

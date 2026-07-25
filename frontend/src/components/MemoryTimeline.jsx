import { motion } from 'framer-motion';

const memories = [
  {
    id: 1,
    icon: '❤️',
    title: 'The day we met',
    description: 'A moment I will never forget. Everything felt different from that very first second.',
    color: 'from-pink-100/60 to-rose-50/60',
  },
  {
    id: 2,
    icon: '💜',
    title: 'Our first conversation',
    description: 'Hours felt like minutes. I knew right then that you were someone truly special.',
    color: 'from-purple-100/60 to-violet-50/60',
  },
  {
    id: 3,
    icon: '🌸',
    title: 'The moments we laughed together',
    description: 'Your laugh is my favorite sound in the whole world. It makes everything feel lighter.',
    color: 'from-fuchsia-100/60 to-pink-50/60',
  },
  {
    id: 4,
    icon: '✨',
    title: 'The memories we\'ll never forget',
    description: 'Every moment with you has become one of my treasured memories.',
    color: 'from-amber-50/60 to-yellow-50/60',
  },
  {
    id: 5,
    icon: '🌷',
    title: 'Growing together',
    description: 'Every step of this journey with you has been a beautiful adventure.',
    color: 'from-rose-100/60 to-pink-50/60',
  },
];

const MemoryTimeline = () => {
  return (
    <section className="w-full max-w-4xl mx-auto px-6 py-20 relative z-10">
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="text-center mb-16"
      >
        <p className="font-poppins text-sm text-text/40 tracking-widest uppercase mb-3">A walk through time</p>
        <h2 className="text-6xl md:text-7xl font-sacramento text-gradient drop-shadow-sm mb-4">
          Our Story 🌸
        </h2>
        <div className="section-divider" />
      </motion.div>

      <div className="relative">
        {/* Timeline vertical line */}
        <motion.div
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: 'easeInOut' }}
          className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/60 to-transparent hidden md:block transform -translate-x-1/2 origin-top"
        />

        <div className="space-y-12">
          {memories.map((memory, idx) => (
            <motion.div
              key={memory.id}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -60 : 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className={`flex flex-col md:flex-row items-center gap-6 ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
            >
              {/* Card */}
              <motion.div
                whileHover={{ scale: 1.03, y: -6 }}
                transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                className={`relative glass rounded-2xl p-7 md:w-5/12 w-full shadow-lg hover:shadow-primary/25 transition-shadow duration-300 overflow-hidden group`}
              >
                {/* Card tint */}
                <div className={`absolute inset-0 bg-gradient-to-br ${memory.color} opacity-60 rounded-2xl`} />

                {/* Content */}
                <div className="relative z-10">
                  <motion.div
                    animate={{ rotate: [0, -5, 5, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: idx * 0.5 }}
                    className="text-4xl mb-4 inline-block"
                  >
                    {memory.icon}
                  </motion.div>
                  <h3 className="text-2xl font-sacramento text-primary mb-2 group-hover:text-gradient transition-all">
                    {memory.title}
                  </h3>
                  <p className="text-text/65 font-poppins text-sm leading-relaxed">
                    {memory.description}
                  </p>
                </div>

                {/* Hover glow */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ boxShadow: 'inset 0 0 40px rgba(200,162,200,0.15)' }}
                />
              </motion.div>

              {/* Center dot */}
              <div className="hidden md:flex w-2/12 justify-center">
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 300, delay: idx * 0.1 + 0.2 }}
                  className="relative"
                >
                  {/* Outer ring */}
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                    <div className="w-4 h-4 rounded-full bg-primary shadow-lg shadow-primary/40" />
                  </div>
                  {/* Pulse */}
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-primary/40"
                    animate={{ scale: [1, 1.8], opacity: [0.6, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeOut', delay: idx * 0.3 }}
                  />
                </motion.div>
              </div>

              {/* Spacer */}
              <div className="hidden md:block md:w-5/12" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MemoryTimeline;

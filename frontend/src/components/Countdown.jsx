import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const formatTime = (ms) => {
  const totalSeconds = Math.floor(ms / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds };
};

const Unit = ({ value, label, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.5 }}
    className="flex flex-col items-center"
  >
    <motion.div
      key={value}
      initial={{ scale: 1.2, color: '#b06bb0' }}
      animate={{ scale: 1, color: '#C8A2C8' }}
      transition={{ duration: 0.3 }}
      className="glass rounded-2xl w-20 h-20 md:w-24 md:h-24 flex items-center justify-center text-3xl md:text-4xl font-poppins font-bold text-primary shadow-md relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent pointer-events-none" />
      <span className="relative z-10">{String(value).padStart(2, '0')}</span>
    </motion.div>
    <span className="text-text/50 font-poppins text-xs mt-2 uppercase tracking-widest">{label}</span>
  </motion.div>
);

const Countdown = ({ birthdate = '2004-06-30' }) => {
  const [timeLeft, setTimeLeft] = useState(null);

  const birthDateObj = new Date(birthdate);
  const month = birthDateObj.getMonth() + 1;
  const day = birthDateObj.getDate();
  const year = birthDateObj.getFullYear();

  const getAge = () => {
    const now = new Date();
    let age = now.getFullYear() - year;
    if (now < new Date(now.getFullYear(), month - 1, day)) age--;
    return age;
  };

  const isTodayBirthday = () => {
    const now = new Date();
    return now.getMonth() + 1 === month && now.getDate() === day;
  };

  const getNextBirthday = () => {
    const now = new Date();
    let next = new Date(now.getFullYear(), month - 1, day);
    if (now >= next) next.setFullYear(next.getFullYear() + 1);
    return next;
  };

  const today = isTodayBirthday();

  useEffect(() => {
    if (today) return;
    const update = () => {
      const diff = getNextBirthday() - new Date();
      setTimeLeft(formatTime(diff));
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [birthdate, today]);

  const formattedBirthdateStr = birthDateObj.toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <section className="w-full max-w-3xl mx-auto px-6 py-20 text-center relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mb-12"
      >
        <p className="font-poppins text-sm text-text/40 tracking-widest uppercase mb-3">celebrating you</p>
        <h2 className="text-6xl md:text-7xl font-sacramento text-gradient drop-shadow-sm mb-4">
          A Special Day ✨
        </h2>
        <div className="section-divider" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="glass rounded-3xl p-10 shadow-xl relative overflow-hidden"
      >
        <div className="relative z-10">
          <p className="font-poppins text-text/50 mb-1 text-xs uppercase tracking-widest">Born on</p>
          <p className="font-sacramento text-5xl text-primary mb-2">{formattedBirthdateStr}</p>

          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="h-px flex-1 max-w-16 bg-gradient-to-r from-transparent to-primary/30" />
            <span className="font-poppins text-text/40 text-sm">turning</span>
            <div className="h-px flex-1 max-w-16 bg-gradient-to-l from-transparent to-primary/30" />
          </div>

          <motion.div
            whileInView={{ scale: [0.8, 1.05, 1] }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-8"
          >
            <span className="font-poppins text-7xl md:text-8xl font-bold text-gradient leading-none">
              {getAge()}
            </span>
            <p className="font-poppins text-text/50 text-sm mt-1 tracking-widest uppercase">years young</p>
          </motion.div>

          {today ? (
            <motion.div
              animate={{ scale: [1, 1.04, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <p className="text-5xl font-sacramento text-primary glow-text">Today is your special day ❤️</p>
            </motion.div>
          ) : (
            <div>
              <p className="font-poppins text-text/50 text-xs mb-5 uppercase tracking-widest">
                Countdown to the special day
              </p>
              <div className="flex justify-center gap-4 flex-wrap">
                {timeLeft && (
                  <>
                    <Unit value={timeLeft.days} label="Days" delay={0} />
                    <Unit value={timeLeft.hours} label="Hours" delay={0.1} />
                    <Unit value={timeLeft.minutes} label="Mins" delay={0.2} />
                    <Unit value={timeLeft.seconds} label="Secs" delay={0.3} />
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </section>
  );
};

export default Countdown;

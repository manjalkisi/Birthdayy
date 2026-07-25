import { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import userSong from '../song/YTDown.com_YouTube_Salin-magar-Timi-ra-ma-ft-Deeya-gurung-o_Media_IS4_1sAucEw_009_128k.mp3';

const MusicPlayer = () => {
  const audioRef = useRef(null);
  const audioCtxRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(true);
  const [volume, setVolume] = useState(0.7);
  const [isSynthPlaying, setIsSynthPlaying] = useState(false);

  const songUrl = userSong || '/music/song.mp3';
  const songTitle = 'Timi Ra Ma - Salin Magar ft. Deeya Gurung ❤️';

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  // Web Audio synth melody fallback
  const playSynthMelody = () => {
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const notes = [261.63, 329.63, 392.00, 523.25, 440.00, 349.23, 392.00];
      let noteIndex = 0;

      const playNextNote = () => {
        if (!isSynthPlaying && audioCtxRef.current) return;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = notes[noteIndex % notes.length];

        gain.gain.setValueAtTime(volume * 0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + 1.2);

        noteIndex++;
      };

      playNextNote();
      const interval = setInterval(playNextNote, 1400);
      return interval;
    } catch (e) {
      console.warn('Web Audio Synth not available', e);
    }
  };

  const toggle = () => {
    if (!audioRef.current) return;

    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
      setIsSynthPlaying(false);
    } else {
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setPlaying(true);
            setIsSynthPlaying(false);
          })
          .catch((err) => {
            console.warn('Audio playback failed or blocked:', err);
            // Fallback to synth if mp3 fails or is blocked
            setPlaying(true);
            setIsSynthPlaying(true);
            playSynthMelody();
          });
      }
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 100 }}
          className="fixed bottom-6 right-6 z-50 glass rounded-full px-5 py-3 flex items-center gap-3 shadow-lg border border-white/70"
        >
          <audio ref={audioRef} loop preload="auto">
            <source src={songUrl} type="audio/mpeg" />
            <source src="/music/song.mp3" type="audio/mpeg" />
          </audio>

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={toggle}
            aria-label={playing ? 'Pause music' : 'Play music'}
            className="w-10 h-10 rounded-full bg-primary/40 hover:bg-primary/60 transition-colors flex items-center justify-center text-lg shadow-sm"
          >
            {playing ? '⏸' : '▶️'}
          </motion.button>

          <div className="flex flex-col leading-tight max-w-[180px] md:max-w-[220px]">
            <span className="font-poppins text-xs font-semibold text-text truncate">
              {playing ? (isSynthPlaying ? 'Romantic Melody 🎶' : songTitle) : 'Play "Timi Ra Ma" 🎵'}
            </span>
            {playing && (
              <div className="flex gap-0.5 items-end mt-0.5">
                {[1, 2, 3, 4].map((i) => (
                  <motion.div
                    key={i}
                    animate={{ scaleY: [0.4, 1, 0.4] }}
                    transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
                    className="w-0.5 h-3 bg-primary rounded-full origin-bottom"
                  />
                ))}
              </div>
            )}
          </div>

          {/* Volume Slider */}
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-16 h-1 bg-primary/30 rounded-lg appearance-none cursor-pointer accent-primary"
            title="Volume"
          />

          <button
            onClick={() => setVisible(false)}
            aria-label="Close player"
            className="text-text/40 hover:text-text text-xs ml-1 font-bold"
          >
            ✕
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MusicPlayer;

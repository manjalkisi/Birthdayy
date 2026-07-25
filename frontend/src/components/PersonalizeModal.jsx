import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PersonalizeModal = ({ config, onSave }) => {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState(config.name || 'My Love');
  const [birthdate, setBirthdate] = useState(config.birthdate || '2004-06-30');
  const [letterText, setLetterText] = useState(config.letterText || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ name, birthdate, letterText });
    setOpen(false);
  };

  return (
    <>
      {/* Floating Customize Trigger Button */}
      <motion.button
        whileHover={{ scale: 1.1, rotate: 15 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setOpen(true)}
        className="fixed bottom-6 left-6 z-50 glass w-12 h-12 rounded-full flex items-center justify-center text-xl shadow-lg border border-white/80 hover:bg-white/80 transition-colors"
        title="Personalize Website Settings"
      >
        ⚙️
      </motion.button>

      {/* Settings Modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-text/60 backdrop-blur-sm p-4 overflow-y-auto"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass rounded-3xl max-w-lg w-full p-8 shadow-2xl border border-white/70 relative my-8"
            >
              {/* Close Button */}
              <button
                onClick={() => setOpen(false)}
                className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/40 hover:bg-white/70 flex items-center justify-center text-text/60 hover:text-text font-bold"
              >
                ✕
              </button>

              <h3 className="font-sacramento text-4xl text-gradient mb-2 text-center">Personalize This Experience 💕</h3>
              <p className="font-poppins text-text/60 text-xs mb-6 text-center">
                Customize the name, birthdate, and letter text. Saved instantly in your browser!
              </p>

              <form onSubmit={handleSubmit} className="space-y-4 font-poppins text-sm text-text">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1 text-text/70">
                    Recipient Name / Nickname
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. My Love, Princess"
                    className="w-full bg-white/60 border border-primary/30 rounded-xl px-4 py-2.5 text-text focus:outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1 text-text/70">
                    Birthday Date
                  </label>
                  <input
                    type="date"
                    value={birthdate}
                    onChange={(e) => setBirthdate(e.target.value)}
                    className="w-full bg-white/60 border border-primary/30 rounded-xl px-4 py-2.5 text-text focus:outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1 text-text/70">
                    Custom Love Letter
                  </label>
                  <textarea
                    value={letterText}
                    onChange={(e) => setLetterText(e.target.value)}
                    rows={4}
                    placeholder="Write a customized message..."
                    className="w-full bg-white/60 border border-primary/30 rounded-xl px-4 py-2.5 text-text focus:outline-none focus:border-primary resize-none text-xs leading-relaxed"
                  />
                </div>

                <div className="pt-2 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="px-5 py-2.5 rounded-xl border border-primary/20 hover:bg-white/50 text-text/70 text-xs font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-primary/40 hover:bg-primary/60 border border-primary/50 text-text font-semibold text-xs transition-colors shadow-sm"
                  >
                    Save Changes ❤️
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default PersonalizeModal;

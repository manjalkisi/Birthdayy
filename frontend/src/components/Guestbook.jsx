import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const MessageCard = ({ msg }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="glass rounded-2xl p-5 shadow-md"
  >
    <div className="flex items-start gap-3">
      <div className="w-10 h-10 rounded-full bg-primary/30 flex items-center justify-center text-lg font-sacramento text-primary shrink-0">
        {msg.name[0].toUpperCase()}
      </div>
      <div>
        <p className="font-poppins font-semibold text-text text-sm">{msg.name}</p>
        <p className="font-poppins text-text/70 text-sm mt-1 leading-relaxed">{msg.message}</p>
        {msg.created_at && (
          <p className="text-text/40 text-xs mt-2 font-poppins">
            {new Date(msg.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </p>
        )}
      </div>
    </div>
  </motion.div>
);

const Guestbook = () => {
  const [messages, setMessages] = useState([]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const fetchMessages = async () => {
    try {
      const res = await fetch(`${API_URL}/api/messages`);
      const data = await res.json();
      setMessages(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Failed to fetch messages:', err);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError('Please fill in both fields.');
      return;
    }
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch(`${API_URL}/api/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), message: message.trim() }),
      });
      if (!res.ok) throw new Error('Failed to submit');
      setName('');
      setMessage('');
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
      await fetchMessages();
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="w-full max-w-2xl mx-auto px-6 py-20 relative z-10">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="text-6xl md:text-7xl font-sacramento text-primary text-center mb-4 drop-shadow-sm"
      >
        Guestbook 📖
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center text-text/60 font-poppins text-sm mb-12"
      >
        Leave a birthday wish for her ❤️
      </motion.p>

      {/* Form */}
      <motion.form
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        onSubmit={handleSubmit}
        className="glass rounded-3xl p-8 mb-8 shadow-lg"
      >
        <div className="mb-4">
          <label htmlFor="guestbook-name" className="block font-poppins text-sm text-text/70 mb-2">
            Your Name
          </label>
          <input
            id="guestbook-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name..."
            className="w-full bg-white/50 border border-primary/20 rounded-xl px-4 py-3 font-poppins text-text text-sm placeholder-text/40 focus:outline-none focus:border-primary/60 transition-colors"
            disabled={submitting}
            aria-label="Your name"
          />
        </div>
        <div className="mb-6">
          <label htmlFor="guestbook-message" className="block font-poppins text-sm text-text/70 mb-2">
            Your Message
          </label>
          <textarea
            id="guestbook-message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write a birthday wish..."
            rows={4}
            className="w-full bg-white/50 border border-primary/20 rounded-xl px-4 py-3 font-poppins text-text text-sm placeholder-text/40 focus:outline-none focus:border-primary/60 transition-colors resize-none"
            disabled={submitting}
            aria-label="Your message"
          />
        </div>

        {error && <p className="text-rose-400 font-poppins text-sm mb-4">{error}</p>}
        {success && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-green-500 font-poppins text-sm mb-4"
          >
            ✓ Message sent! ❤️
          </motion.p>
        )}

        <motion.button
          type="submit"
          disabled={submitting}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="w-full bg-primary/30 hover:bg-primary/50 border border-primary/40 text-text py-3 rounded-xl font-poppins font-semibold transition-all duration-300 disabled:opacity-50"
        >
          {submitting ? 'Sending...' : 'Send Wish ❤️'}
        </motion.button>
      </motion.form>

      {/* Messages */}
      <div className="space-y-4">
        {messages.length === 0 ? (
          <p className="text-center text-text/50 font-poppins text-sm">Be the first to leave a wish! ✨</p>
        ) : (
          messages.map((msg, i) => <MessageCard key={msg.id || i} msg={msg} />)
        )}
      </div>
    </section>
  );
};

export default Guestbook;

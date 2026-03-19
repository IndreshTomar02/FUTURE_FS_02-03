import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const SuggestionForm = () => {
  const [text, setText] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setLoading(true);
    try {
      await axios.post(`${API_URL}/suggestions`, { text });
      setStatus('success');
      setText('');
      setTimeout(() => setStatus(''), 4000);
    } catch (error) {
      setStatus('error');
      setTimeout(() => setStatus(''), 4000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="suggestions" className="section-padding bg-gradient-to-b from-cream to-white">
      <div className="container-main">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-xl mx-auto text-center"
        >
          <h2 className="heading-secondary mb-3">Suggestions</h2>
          <p className="text-earth-400 text-lg mb-8">
            Your feedback helps us grow better. Share your thoughts!
          </p>

          <form onSubmit={handleSubmit} className="flex gap-3">
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="input-field flex-1"
              placeholder="Your suggestion..."
              required
            />
            <button
              type="submit"
              disabled={loading}
              className="btn-primary whitespace-nowrap"
            >
              {loading ? '...' : 'Submit'}
            </button>
          </form>

          {status === 'success' && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 text-primary-600 font-semibold"
            >
              ✅ Thank you for your suggestion!
            </motion.p>
          )}
          {status === 'error' && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 text-red-500 font-semibold"
            >
              ❌ Something went wrong. Please try again.
            </motion.p>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default SuggestionForm;

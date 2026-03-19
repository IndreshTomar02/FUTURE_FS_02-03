import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-cream to-earth-50" />

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-earth-100/40 rounded-full blur-3xl" />
      <div className="absolute top-1/3 right-1/4 w-48 h-48 bg-primary-300/20 rounded-full blur-2xl" />

      {/* Floating leaves */}
      <motion.div
        animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-32 right-20 text-5xl opacity-30"
      >
        🍃
      </motion.div>
      <motion.div
        animate={{ y: [0, 15, 0], rotate: [0, -15, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute bottom-40 left-20 text-4xl opacity-25"
      >
        🌿
      </motion.div>
      <motion.div
        animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute top-1/2 left-1/4 text-3xl opacity-20"
      >
        🌱
      </motion.div>

      {/* Content */}
      <div className="relative z-10 text-center px-6" style={{ maxWidth: '800px' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          {/* Hindi Calligraphy Logo */}
          <motion.h1
            className="font-hindi text-6xl md:text-8xl lg:text-9xl font-extrabold leading-tight"
            style={{
              background: 'linear-gradient(135deg, #166534 0%, #15803d 30%, #22c55e 60%, #166534 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '0.05em',
              textShadow: 'none',
              filter: 'drop-shadow(0 4px 8px rgba(22, 101, 52, 0.15))',
            }}
          >
            रघु श्याम
          </motion.h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
        >
          <p className="mt-4 text-lg md:text-xl text-primary-700 font-semibold tracking-wide uppercase">
            Organic Farms
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
        >
          <p className="mt-6 text-earth-500 text-lg md:text-xl leading-relaxed max-w-xl mx-auto">
            Pure, organic produce from our farm to your table.
            Nurturing the earth, nourishing your family with the finest
            cold-pressed oils, spices, and natural products.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#products"
            className="btn-primary inline-flex items-center justify-center gap-2 text-lg"
          >
            🛒 Explore Products
          </a>
          <a
            href="#about"
            className="btn-secondary inline-flex items-center justify-center gap-2 text-lg"
          >
            Our Story
          </a>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-16 flex flex-wrap justify-center gap-8 text-earth-400"
        >
          <div className="flex items-center gap-2">
            <span className="text-2xl">🌾</span>
            <span className="text-sm font-medium">100% Organic</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">🏡</span>
            <span className="text-sm font-medium">Farm Fresh</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">💚</span>
            <span className="text-sm font-medium">Chemical Free</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">📦</span>
            <span className="text-sm font-medium">Fast Delivery</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

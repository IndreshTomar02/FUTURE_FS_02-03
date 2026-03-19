import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const benefits = [
  {
    icon: '🌿',
    title: 'Purely Organic',
    text: 'All products are grown without chemicals, pesticides, or artificial fertilizers.',
  },
  {
    icon: '🧴',
    title: 'Cold Pressed Oils',
    text: 'Traditional wooden press (Kolhu) extraction preserving all natural nutrients.',
  },
  {
    icon: '🌾',
    title: 'Farm to Table',
    text: 'Direct from our farm ensuring maximum freshness and quality.',
  },
  {
    icon: '💪',
    title: 'Health Benefits',
    text: 'Rich in vitamins, minerals, and antioxidants for a healthier lifestyle.',
  },
  {
    icon: '🌍',
    title: 'Eco-Friendly',
    text: 'Sustainable farming practices that protect the environment.',
  },
  {
    icon: '🤝',
    title: 'Fair Trade',
    text: 'Supporting local farmers and communities with fair pricing.',
  },
];

const BenefitsSlider = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="section-padding bg-gradient-to-b from-cream to-white overflow-hidden">
      <div className="container-main">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="heading-secondary">Why Choose Us</h2>
          <p className="mt-3 text-earth-400 text-lg max-w-xl mx-auto">
            Experience the difference of truly organic farming
          </p>
        </motion.div>
      </div>

      {/* Scrollable container */}
      <div className="relative">
        <motion.div
          className="flex gap-6 px-6 pb-4 cursor-grab active:cursor-grabbing overflow-x-auto"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            WebkitOverflowScrolling: 'touch',
          }}
          drag="x"
          dragConstraints={{ left: -600, right: 0 }}
        >
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex-shrink-0 w-72"
            >
              <div className="bg-white rounded-xl shadow-md p-6 h-full border border-gray-50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <span className="text-4xl block mb-4">{benefit.icon}</span>
                <h3 className="text-lg font-bold text-earth-800 mb-2">{benefit.title}</h3>
                <p className="text-earth-400 text-sm leading-relaxed">{benefit.text}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default BenefitsSlider;

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="about" className="section-padding bg-gradient-to-b from-white to-cream">
      <div className="container-main">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
        >
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
              <div className="w-full h-full bg-gradient-to-br from-primary-100 via-primary-50 to-earth-50 flex items-center justify-center">
                <div className="text-center">
                  <span className="text-8xl block mb-4">🌾</span>
                  <p className="font-hindi text-3xl text-primary-700 font-bold">रघु श्याम</p>
                  <p className="text-primary-500 mt-1 text-sm">Organic Farms</p>
                </div>
              </div>
            </div>
            {/* Decorative accent */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary-200/40 rounded-2xl -z-10" />
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-earth-100/50 rounded-2xl -z-10" />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h2 className="heading-secondary mb-6">
              Our Story
            </h2>
            <div className="space-y-4 text-earth-500 leading-relaxed">
              <p>
                <strong className="text-earth-700">Raghushyam Organic Farms</strong> is rooted in
                the belief that nature knows best. Founded with a vision to bring
                pure, chemical-free produce to every household, we practice
                traditional farming methods passed down through generations.
              </p>
              <p>
                Our farm is nestled in the heart of rural India, where the soil is
                rich, the air is clean, and every product is nurtured with love.
                From cold-pressed mustard oil using wooden Kolhu to hand-ground
                spices, we ensure authenticity in every product.
              </p>
              <p>
                We believe in transparency, sustainability, and the power of
                organic living. When you choose Raghushyam, you choose health,
                tradition, and a better tomorrow.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-white rounded-xl shadow-sm">
                <p className="text-2xl font-bold text-primary-600">100%</p>
                <p className="text-xs text-earth-400 mt-1">Organic</p>
              </div>
              <div className="text-center p-4 bg-white rounded-xl shadow-sm">
                <p className="text-2xl font-bold text-primary-600">50+</p>
                <p className="text-xs text-earth-400 mt-1">Products</p>
              </div>
              <div className="text-center p-4 bg-white rounded-xl shadow-sm">
                <p className="text-2xl font-bold text-primary-600">1000+</p>
                <p className="text-xs text-earth-400 mt-1">Happy Families</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

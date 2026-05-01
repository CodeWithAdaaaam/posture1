import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const headlineWords = ['Move.', 'Align.', 'Restore.'];

export const Hero = () => {
  const scrollToAbout = () => {
    const el = document.querySelector('#about');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden hero-gradient">
      {/* Subtle overlay pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#3D0F0F]/20 to-[#3D0F0F]/60" />

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        {/* Label */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-body text-[10px] md:text-xs tracking-[0.3em] uppercase text-cream/60 mb-8"
        >
          POSTURE — T Gallery Harhoura
        </motion.p>

        {/* Headline with word stagger */}
        <div className="flex flex-col items-center gap-2 md:gap-3">
          {headlineWords.map((word, i) => (
            <motion.span
              key={word}
              initial={{ opacity: 0, y: 80, rotateX: -40 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{
                duration: 1,
                delay: 0.5 + i * 0.2,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              className="font-display text-[4rem] sm:text-[6rem] md:text-[8rem] lg:text-[10rem] text-cream font-light leading-[0.85] tracking-[-0.02em] block"
            >
              {word}
            </motion.span>
          ))}
        </div>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.3 }}
          className="font-body text-sm md:text-base text-cream/70 mt-10 md:mt-14 tracking-wide max-w-md mx-auto"
        >
          A luxury Pilates & wellness studio. Harhoura, Rabat — facing the Atlantic Ocean.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
        >
          <a
            href="#book"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#book')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="font-body text-xs tracking-[0.15em] uppercase px-8 py-4 bg-cream text-wine rounded-full hover:bg-gold hover:text-near-black transition-all duration-300"
          >
            Book a Session
          </a>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              scrollToAbout();
            }}
            className="font-body text-xs tracking-[0.15em] uppercase px-8 py-4 border border-cream/40 text-cream rounded-full hover:border-gold hover:text-gold transition-all duration-300"
          >
            Discover Posture
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="font-body text-[10px] tracking-[0.3em] uppercase text-cream/50">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={18} className="text-cream/50" />
        </motion.div>
      </motion.div>
    </section>
  );
};

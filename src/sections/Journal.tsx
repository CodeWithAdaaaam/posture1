import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Clock } from 'lucide-react';

const articles = [
  {
    title: 'Tips for maintaining a consistent practice',
    excerpt: 'Building a sustainable Pilates routine requires patience, intention, and the right environment. Here\'s how to make movement a non-negotiable part of your day.',
    image: '/images/journal-1.jpg',
    readTime: '5 min read',
  },
  {
    title: 'How to integrate wellness into your daily routine',
    excerpt: 'Small, mindful shifts in your daily habits can transform your overall wellbeing. Discover simple practices that create lasting change.',
    image: '/images/journal-2.jpg',
    readTime: '7 min read',
  },
];

export const Journal = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section id="journal" ref={sectionRef} className="relative py-24 md:py-40 bg-near-black">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-24"
        >
          <span className="font-body text-[10px] tracking-[0.3em] uppercase text-gold block mb-4">
            Insights
          </span>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-cream font-light">
              Journal
            </h2>
            <p className="font-body text-sm md:text-base text-cream/60 max-w-md leading-relaxed">
              Stories, insights, and tips to inspire your wellness journey.
            </p>
          </div>
        </motion.div>

        {/* Articles */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {articles.map((article, i) => (
            <motion.article
              key={article.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.15 + i * 0.15 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden aspect-[16/10] mb-6">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-near-black/60 via-transparent to-transparent" />
              </div>

              <div className="flex items-center gap-3 mb-3">
                <span className="inline-flex items-center gap-1.5 font-body text-[10px] tracking-[0.15em] uppercase text-cream/50">
                  <Clock size={11} />
                  {article.readTime}
                </span>
              </div>

              <h3 className="font-display text-2xl md:text-3xl text-cream font-light mb-3 group-hover:text-gold transition-colors duration-300">
                {article.title}
              </h3>

              <p className="font-body text-sm text-cream/50 leading-relaxed mb-4">
                {article.excerpt}
              </p>

              <span className="inline-flex items-center gap-2 font-body text-xs tracking-[0.1em] uppercase text-gold group-hover:text-cream transition-colors">
                Read More
                <ArrowRight
                  size={14}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

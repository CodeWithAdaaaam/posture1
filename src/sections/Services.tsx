import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { Users, User, UserPlus, GraduationCap, Play, ArrowRight } from 'lucide-react';

const services = [
  {
    title: 'Group Classes',
    description: 'Small group sessions on premium reformers. Maximum 6 participants for personalized attention.',
    image: '/images/service-group.jpg',
    icon: Users,
  },
  {
    title: 'Private Sessions',
    description: 'One-on-one coaching tailored to your body\'s unique needs and goals.',
    image: '/images/service-private.jpg',
    icon: User,
  },
  {
    title: 'Semi-Private',
    description: 'Shared sessions for 2-3 people. Perfect for couples or close friends.',
    image: '/images/service-semi.jpg',
    icon: UserPlus,
  },
  {
    title: 'Fundamental',
    description: 'Mat-based foundational classes focusing on core principles and breath.',
    image: '/images/service-fundamental.jpg',
    icon: GraduationCap,
  },
];

function ServiceCard({
  service,
  index,
  isInView,
}: {
  service: typeof services[0];
  index: number;
  isInView: boolean;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });

  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    index % 2 === 0 ? ['-8%', '8%'] : ['8%', '-8%']
  );

  const Icon = service.icon;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.15 * index, ease: [0.25, 0.1, 0.25, 1] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative group overflow-hidden aspect-[4/5] bg-near-black"
    >
      {/* Image with parallax */}
      <motion.div style={{ y: imageY }} className="absolute inset-0">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-[120%] object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </motion.div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-near-black via-near-black/40 to-transparent" />

      {/* Content */}
      <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
        <div className="flex items-center gap-3 mb-3">
          <Icon size={18} className="text-gold" strokeWidth={1.5} />
          <span className="font-body text-[10px] tracking-[0.2em] uppercase text-cream/60">
            Service
          </span>
        </div>

        <h3 className="font-display text-2xl md:text-3xl text-cream font-light mb-2">
          {service.title}
        </h3>

        {/* Reveal description on hover */}
        <motion.div
          initial={false}
          animate={{
            clipPath: isHovered ? 'inset(0 0 0 0)' : 'inset(0 0 100% 0)',
            opacity: isHovered ? 1 : 0,
          }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <p className="font-body text-sm text-cream/70 leading-relaxed max-w-xs">
            {service.description}
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}

export const Services = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section id="services" ref={sectionRef} className="relative py-24 md:py-40 bg-wine">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-24"
        >
          <span className="font-body text-[10px] tracking-[0.3em] uppercase text-gold block mb-4">
            What We Offer
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-cream font-light">
            Our Services
          </h2>
          <p className="font-body text-sm md:text-base text-cream/60 mt-6 max-w-xl leading-relaxed">
            Whether you're stepping onto the mat for the first time or deepening your
            practice, POSTURE offers tailored classes to match your pace and goals.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} isInView={isInView} />
          ))}

          {/* Video Card */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative overflow-hidden aspect-[4/5] bg-near-black group cursor-pointer"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full border border-cream/40 flex items-center justify-center group-hover:border-gold group-hover:scale-110 transition-all duration-500">
                <Play size={20} className="text-cream ml-1 group-hover:text-gold transition-colors" fill="currentColor" />
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <span className="font-body text-[10px] tracking-[0.2em] uppercase text-cream/60 block mb-2">
                Watch
              </span>
              <h3 className="font-display text-xl md:text-2xl text-cream font-light">
                Class Introduction
              </h3>
            </div>
          </motion.div>

          {/* Book CTA Card */}
          <motion.a
            href="#book"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#book')?.scrollIntoView({ behavior: 'smooth' });
            }}
            initial={{ opacity: 0, y: 60 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.75, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative overflow-hidden aspect-[4/5] bg-near-black group cursor-pointer flex flex-col items-center justify-center border border-cream/20 hover:border-gold/60 transition-all duration-500"
          >
            <span className="font-display text-2xl md:text-3xl text-cream font-light mb-4 group-hover:text-gold transition-colors">
              Book a Session
            </span>
            <ArrowRight
              size={24}
              className="text-cream/60 group-hover:text-gold group-hover:translate-x-2 transition-all duration-300"
            />
          </motion.a>
        </div>
      </div>
    </section>
  );
};

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Rocket, Bell, BookOpen, Handshake, Check } from 'lucide-react';

interface CTAOption {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  buttonText: string;
  accent: string;
  trustIndicator?: string;
}

interface CTACardProps {
  option: CTAOption;
  index: number;
}

function CTACard({ option, index }: CTACardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  const handleClick = () => {
    setIsClicked(true);
    setTimeout(() => setIsClicked(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative group"
    >
      <motion.div
        whileHover={{ y: -8 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className="bg-white rounded-xl border border-gray-200 p-6 hover:border-[#00B4D8]/50 transition-all duration-300 hover:shadow-2xl"
      >
        {/* Icon */}
        <motion.div
          animate={{
            scale: isHovered ? 1.1 : 1,
            rotate: isHovered ? 5 : 0
          }}
          transition={{ type: 'spring', stiffness: 300 }}
          className="mb-4 inline-block"
        >
          <div
            className="w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300"
            style={{
              backgroundColor: isHovered ? `${option.accent}20` : `${option.accent}10`
            }}
          >
            <div style={{ color: option.accent }}>
              {option.icon}
            </div>
          </div>
        </motion.div>

        {/* Title */}
        <h3 className="text-xl mb-2 text-[#0B1F2A]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          {option.title}
        </h3>

        {/* Description */}
        <p className="text-[#6B7C85] text-sm leading-relaxed mb-4">
          {option.description}
        </p>

        {/* Trust Indicator */}
        {option.trustIndicator && (
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1 h-1 rounded-full bg-[#3EE6B0]" />
            <span className="text-xs text-[#6B7C85]">{option.trustIndicator}</span>
          </div>
        )}

        {/* CTA Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleClick}
          className="w-full py-3 rounded-lg font-medium text-white transition-all duration-300 relative overflow-hidden"
          style={{ backgroundColor: option.accent, fontFamily: 'Montserrat, sans-serif' }}
        >
          <AnimatePresence mode="wait">
            {isClicked ? (
              <motion.div
                key="confirmed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="flex items-center justify-center gap-2"
              >
                <Check className="w-5 h-5" />
                <span>Request Received!</span>
              </motion.div>
            ) : (
              <motion.span
                key="default"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                {option.buttonText}
              </motion.span>
            )}
          </AnimatePresence>

          {/* Hover Shimmer Effect */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: isHovered ? '100%' : '-100%' }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          />
        </motion.button>

        {/* Hover Intent Feedback - Subtle Glow */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 rounded-xl pointer-events-none"
          style={{
            background: `radial-gradient(circle at 50% 0%, ${option.accent}10, transparent 70%)`
          }}
        />

        {/* Click Ripple Effect */}
        <AnimatePresence>
          {isClicked && (
            <motion.div
              initial={{ scale: 0, opacity: 0.5 }}
              animate={{ scale: 2, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 rounded-xl pointer-events-none"
              style={{ backgroundColor: `${option.accent}30` }}
            />
          )}
        </AnimatePresence>
      </motion.div>

      {/* Elevation Shadow on Hover */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 0.15 : 0 }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 blur-xl rounded-xl -z-10"
        style={{ backgroundColor: option.accent }}
      />
    </motion.div>
  );
}

export function CTASection() {
  const ctaOptions: CTAOption[] = [
    {
      id: 'demo',
      icon: <Calendar className="w-7 h-7" strokeWidth={1.5} />,
      title: 'Book a Demo',
      description: 'See PlotSync AI in action with a personalized walkthrough tailored to your project needs.',
      buttonText: 'Schedule Demo Call',
      accent: '#00B4D8',
      trustIndicator: 'Average demo: 30 minutes'
    },
    {
      id: 'early-access',
      icon: <Rocket className="w-7 h-7" strokeWidth={1.5} />,
      title: 'Join Early Access',
      description: 'Get priority onboarding and exclusive features before the public release in Q2 2026.',
      buttonText: 'Request Early Access',
      accent: '#3EE6B0',
      trustIndicator: 'Limited spots available'
    },
    {
      id: 'updates',
      icon: <Bell className="w-7 h-7" strokeWidth={1.5} />,
      title: 'Get Product Updates',
      description: 'Stay informed about new features, case studies, and industry insights from our knowledge hub.',
      buttonText: 'Subscribe to Updates',
      accent: '#FFB703',
      trustIndicator: 'Weekly insights, no spam'
    },
    {
      id: 'use-cases',
      icon: <BookOpen className="w-7 h-7" strokeWidth={1.5} />,
      title: 'Explore Use Cases',
      description: 'Browse real-world examples of how developers use PlotSync to accelerate plot sales.',
      buttonText: 'View Use Cases',
      accent: '#0B1F2A',
      trustIndicator: '12+ case studies available'
    },
    {
      id: 'partner',
      icon: <Handshake className="w-7 h-7" strokeWidth={1.5} />,
      title: 'Partner With PlotSync',
      description: 'Explore partnership opportunities for channel partners, integrators, and real estate consultants.',
      buttonText: 'Discuss Partnership',
      accent: '#6B7C85',
      trustIndicator: 'Join our partner network'
    }
  ];

  return (
    <section id="cta" className="py-24 px-6 bg-gradient-to-b from-[#F4F7F8] to-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-6 text-[#0B1F2A]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Interested to Know More?
          </h2>
          <p className="text-lg text-[#6B7C85] max-w-2xl mx-auto">
            Choose how you'd like to engage with PlotSync AI. We're here to help you understand how spatial intelligence transforms plot sales.
          </p>
        </motion.div>

        {/* CTA Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {ctaOptions.slice(0, 3).map((option, index) => (
            <CTACard key={option.id} option={option} index={index} />
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {ctaOptions.slice(3).map((option, index) => (
            <CTACard key={option.id} option={option} index={index + 3} />
          ))}
        </div>
      </div>
    </section>
  );
}
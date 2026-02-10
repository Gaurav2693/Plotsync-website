import { motion } from 'motion/react';
import { Code2, GitBranch, ArrowRight } from 'lucide-react';
import { Link } from 'react-router';

export function DevHeroSection() {
  return (
    <section className="relative pt-32 pb-20 px-6 bg-gradient-to-b from-[#0B1F2A] to-[#051219] overflow-hidden">
      {/* Technical Grid Background */}
      <div className="absolute inset-0 opacity-[0.03]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="dev-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#00B4D8" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dev-grid)" />
        </svg>
      </div>

      {/* Map-inspired Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.02]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="map-dots" width="80" height="80" patternUnits="userSpaceOnUse">
              <circle cx="40" cy="40" r="2" fill="#3EE6B0"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#map-dots)" />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 mb-8 text-white/50 text-sm"
        >
          <Link to="/" className="hover:text-[#3EE6B0] transition-colors">Home</Link>
          <span>/</span>
          <span className="text-white/70">Developer Platform</span>
        </motion.div>

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-[#00B4D8]/10 rounded-full border border-[#00B4D8]/20"
        >
          <Code2 className="w-4 h-4 text-[#00B4D8]" />
          <span className="text-[#00B4D8] text-sm font-medium tracking-wide uppercase">Developer Platform</span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-5xl md:text-6xl mb-6 text-white"
          style={{ fontFamily: 'Montserrat, sans-serif' }}
        >
          PlotSync Developer Platform
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-xl text-white/70 max-w-3xl mb-10 leading-relaxed"
        >
          Architecture insights, prototype access, system thinking, and future API ecosystem for PlotSync. Technical documentation for understanding our platform's foundations.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="px-6 py-3 bg-[#3EE6B0] text-[#0B1F2A] rounded-lg font-medium hover:bg-[#35D19F] transition-colors flex items-center gap-2"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            <GitBranch className="w-5 h-5" />
            <span>Explore Prototypes</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="px-6 py-3 bg-white/10 text-white border border-white/20 rounded-lg font-medium hover:bg-white/15 transition-colors flex items-center gap-2"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            <span>Request Developer Access</span>
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 flex flex-wrap gap-8"
        >
          <div>
            <div className="text-3xl font-bold text-white mb-1" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              5
            </div>
            <div className="text-white/50 text-sm">Platform Layers</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-white mb-1" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              12+
            </div>
            <div className="text-white/50 text-sm">Active Prototypes</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-white mb-1" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Q3 2026
            </div>
            <div className="text-white/50 text-sm">API Launch Target</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

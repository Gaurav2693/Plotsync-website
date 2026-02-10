import { motion } from 'motion/react';
import { MapPin, ChevronDown } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0B1F2A]">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#00B4D8" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Floating Geo Shapes */}
      <motion.div
        className="absolute top-20 left-10 w-32 h-32 border border-[#3EE6B0]/30 rounded-full"
        animate={{
          y: [0, -20, 0],
          rotate: [0, 90, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-32 right-16 w-24 h-24 border border-[#00B4D8]/30"
        animate={{
          y: [0, 20, 0],
          rotate: [0, -90, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Logo/Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-6"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-[#3EE6B0] blur-xl opacity-40" />
            <MapPin className="w-16 h-16 text-[#3EE6B0] relative" strokeWidth={1.5} />
          </div>
        </motion.div>

        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-4 tracking-tight" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            <span className="text-white">PlotSync</span>
            <span className="text-[#3EE6B0]"> AI</span>
          </h1>
          <p className="text-2xl md:text-3xl lg:text-4xl text-white/90 mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            The Operating System for
          </p>
          <p className="text-2xl md:text-3xl lg:text-4xl text-[#00B4D8]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Plotted Real Estate Sales
          </p>
        </motion.div>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto mb-10 leading-relaxed"
        >
          Real-time plot availability, verified site visits, CRM intelligence, and map-driven sales workflows — unified in one platform.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(255, 183, 3, 0.4)" }}
            whileTap={{ scale: 0.98 }}
            className="group px-8 py-4 bg-[#FFB703] text-[#0B1F2A] rounded-lg transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-2xl"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            <span className="font-semibold text-lg">👉 Explore PlotSync</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-4 bg-transparent border-2 border-[#00B4D8] text-[#00B4D8] rounded-lg transition-all duration-300 hover:bg-[#00B4D8]/10"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            <span className="font-semibold text-lg">👉 Learn How It Works</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-4 bg-transparent border-2 border-[#3EE6B0] text-[#3EE6B0] rounded-lg transition-all duration-300 hover:bg-[#3EE6B0]/10"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            <span className="font-semibold text-lg">👉 Request Early Access</span>
          </motion.button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-white/50 text-sm tracking-wider uppercase">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="w-6 h-6 text-[#00B4D8]" />
          </motion.div>
        </motion.div>
      </div>

      {/* Gradient Overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}

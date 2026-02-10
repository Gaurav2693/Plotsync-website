import { motion } from 'motion/react';
import { Code, Terminal, GitBranch, Database, Webhook, ArrowRight } from 'lucide-react';
import { Link } from 'react-router';

export function DeveloperSection() {
  return (
    <section id="developers" className="relative py-24 px-6 bg-gradient-to-b from-[#0B1F2A] to-[#051219] overflow-hidden">
      {/* Background Technical Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="tech-grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <circle cx="30" cy="30" r="1" fill="#3EE6B0"/>
              <path d="M 0 30 L 60 30 M 30 0 L 30 60" stroke="#00B4D8" strokeWidth="0.5" opacity="0.3"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#tech-grid)" />
        </svg>
      </div>

      {/* Floating Code Snippets */}
      <motion.div
        className="absolute top-20 right-10 bg-[#0B1F2A]/80 backdrop-blur-sm border border-[#3EE6B0]/30 rounded-lg p-3 text-xs font-mono hidden lg:block"
        animate={{ y: [0, -15, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="text-[#3EE6B0]">GET /api/plots/availability</div>
        <div className="text-[#6B7C85] mt-1">{"{ status: 'available', count: 47 }"}</div>
      </motion.div>

      <motion.div
        className="absolute bottom-32 left-10 bg-[#0B1F2A]/80 backdrop-blur-sm border border-[#00B4D8]/30 rounded-lg p-3 text-xs font-mono hidden lg:block"
        animate={{ y: [0, 15, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <div className="text-[#00B4D8]">POST /webhook/visit-verified</div>
        <div className="text-[#6B7C85] mt-1">{"{ plot_id: 'A-42', verified: true }"}</div>
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block mb-4 px-4 py-2 bg-[#3EE6B0]/20 backdrop-blur-sm rounded-full border border-[#3EE6B0]/30">
            <span className="text-[#3EE6B0] text-sm font-medium tracking-wide uppercase">Developer Preview</span>
          </div>
          <h2 className="text-4xl md:text-5xl mb-6 text-white" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Developer Preview & Prototype Access
          </h2>
          <p className="text-lg text-white/70 max-w-3xl mx-auto leading-relaxed">
            Get early access to live prototypes, technical architecture previews, and upcoming API capabilities. Built for developers who integrate deeply.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {/* Live Prototype Preview */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            whileHover={{ y: -5 }}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 hover:border-[#00B4D8]/50 transition-all duration-300"
          >
            <div className="w-12 h-12 bg-[#00B4D8]/20 rounded-lg flex items-center justify-center mb-4">
              <GitBranch className="w-6 h-6 text-[#00B4D8]" />
            </div>
            <h3 className="text-xl mb-3 text-white" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Live Prototypes
            </h3>
            <p className="text-white/60 text-sm leading-relaxed">
              Interact with working prototypes of map interfaces, workflow automation, and data visualizations before full release.
            </p>
          </motion.div>

          {/* System Architecture */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ y: -5 }}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 hover:border-[#3EE6B0]/50 transition-all duration-300"
          >
            <div className="w-12 h-12 bg-[#3EE6B0]/20 rounded-lg flex items-center justify-center mb-4">
              <Webhook className="w-6 h-6 text-[#3EE6B0]" />
            </div>
            <h3 className="text-xl mb-3 text-white" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              System Architecture
            </h3>
            <p className="text-white/60 text-sm leading-relaxed">
              Understand data flows, event-driven architecture, and how PlotSync integrates with your existing tech stack.
            </p>
          </motion.div>

          {/* API Preview */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            whileHover={{ y: -5 }}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 hover:border-[#FFB703]/50 transition-all duration-300"
          >
            <div className="w-12 h-12 bg-[#FFB703]/20 rounded-lg flex items-center justify-center mb-4">
              <Code className="w-6 h-6 text-[#FFB703]" />
            </div>
            <h3 className="text-xl mb-3 text-white" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              API Preview
            </h3>
            <p className="text-white/60 text-sm leading-relaxed">
              Early access to REST API documentation, webhook events, and GraphQL schema for custom integrations.
            </p>
          </motion.div>
        </div>

        {/* Technical Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-gradient-to-r from-[#00B4D8]/10 to-[#3EE6B0]/10 backdrop-blur-sm border border-white/10 rounded-2xl p-8 mb-12"
        >
          <div className="flex items-start gap-6 mb-6">
            <div className="w-14 h-14 bg-[#3EE6B0]/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <Terminal className="w-7 h-7 text-[#3EE6B0]" />
            </div>
            <div>
              <h3 className="text-2xl mb-3 text-white" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Built for Integration
              </h3>
              <p className="text-white/70 leading-relaxed mb-4">
                PlotSync is designed API-first with event-driven architecture. Whether you're building custom dashboards, integrating with existing CRMs, or automating workflows, we expose the primitives you need.
              </p>
            </div>
          </div>

          {/* Tech Stack Badges */}
          <div className="flex flex-wrap gap-3">
            <div className="px-4 py-2 bg-white/5 rounded-lg border border-white/10 flex items-center gap-2">
              <Database className="w-4 h-4 text-[#00B4D8]" />
              <span className="text-white/80 text-sm">RESTful API</span>
            </div>
            <div className="px-4 py-2 bg-white/5 rounded-lg border border-white/10 flex items-center gap-2">
              <Webhook className="w-4 h-4 text-[#3EE6B0]" />
              <span className="text-white/80 text-sm">Webhook Events</span>
            </div>
            <div className="px-4 py-2 bg-white/5 rounded-lg border border-white/10 flex items-center gap-2">
              <Code className="w-4 h-4 text-[#FFB703]" />
              <span className="text-white/80 text-sm">GraphQL Schema</span>
            </div>
            <div className="px-4 py-2 bg-white/5 rounded-lg border border-white/10 flex items-center gap-2">
              <GitBranch className="w-4 h-4 text-[#00B4D8]" />
              <span className="text-white/80 text-sm">Real-time Sync</span>
            </div>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link to="/developers">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(62, 230, 176, 0.4)" }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 bg-[#3EE6B0] text-[#0B1F2A] rounded-lg font-semibold shadow-lg hover:bg-[#35D19F] transition-all duration-300 flex items-center gap-2"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              <span>Explore Developer Platform</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </Link>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-4 bg-transparent border-2 border-[#00B4D8] text-[#00B4D8] rounded-lg font-semibold hover:bg-[#00B4D8]/10 transition-all duration-300"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            Request Prototype Access
          </motion.button>
        </motion.div>

        {/* Bottom Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-center text-white/50 text-sm mt-8"
        >
          Developer preview launches Q2 2026. Join the waitlist to get notified when API access opens.
        </motion.p>
      </div>

      {/* Gradient Overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
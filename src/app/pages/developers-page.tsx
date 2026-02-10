import { motion } from 'motion/react';
import { Code, Terminal, GitBranch, Database, Webhook, ArrowRight, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';
import { AnimatedBackground } from '../components/animated-background';
import { GlobalNavbar } from '../components/global-navbar';

export function DevelopersPage() {
  return (
    <div className="min-h-screen bg-[#0B1F2A] relative overflow-hidden">
      {/* Global Navbar */}
      <GlobalNavbar />
      
      {/* Animated Background */}
      <AnimatedBackground />

      {/* Background Technical Pattern */}
      <div className="absolute inset-0 opacity-5 z-0">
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
        className="absolute top-32 right-10 bg-[#0B1F2A]/80 backdrop-blur-sm border border-[#3EE6B0]/30 rounded-lg p-3 text-xs font-mono hidden lg:block z-0"
        animate={{ y: [0, -15, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="text-[#3EE6B0]">GET /api/plots/availability</div>
        <div className="text-[#6B7C85] mt-1">{"{ status: 'available', count: 47 }"}</div>
      </motion.div>

      <motion.div
        className="absolute bottom-32 left-10 bg-[#0B1F2A]/80 backdrop-blur-sm border border-[#00B4D8]/30 rounded-lg p-3 text-xs font-mono hidden lg:block z-0"
        animate={{ y: [0, 15, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <div className="text-[#00B4D8]">POST /webhook/visit-verified</div>
        <div className="text-[#6B7C85] mt-1">{"{ plot_id: 'A-42', verified: true }"}</div>
      </motion.div>

      {/* Content */}
      <div className="relative z-10">
        {/* Header Section */}
        <div className="max-w-7xl mx-auto px-6 pt-32 pb-16">
          {/* Back to Home Link */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <Link 
              to="/home-2" 
              className="inline-flex items-center gap-2 text-[#00B4D8] hover:text-[#3EE6B0] transition-colors duration-300 group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-300" />
              <span style={{ fontFamily: 'Montserrat, sans-serif' }}>Back to Home</span>
            </Link>
          </motion.div>

          {/* Page Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mb-16"
          >
            <div className="inline-block mb-6 px-6 py-3 bg-[#3EE6B0]/10 rounded-full border border-[#3EE6B0]/20">
              <span className="text-[#3EE6B0] text-sm font-medium tracking-wide uppercase" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Developer Preview
              </span>
            </div>
            <h1 
              className="text-5xl md:text-6xl mb-6 text-white"
              style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 'bold' }}
            >
              Developer Preview & Prototype Access
            </h1>
            <p className="text-lg text-white/70 max-w-3xl mx-auto leading-relaxed">
              Get early access to live prototypes, technical architecture previews, and upcoming API capabilities. Built for developers who integrate deeply.
            </p>
          </motion.div>
        </div>

        {/* Feature Grid */}
        <div className="max-w-7xl mx-auto px-6 pb-24">
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {/* Live Prototype Preview */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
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
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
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
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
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
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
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

          {/* API Endpoints Preview */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="bg-[#0B1F2A]/60 backdrop-blur-sm border border-white/10 rounded-2xl p-8 mb-12"
          >
            <h3 className="text-2xl mb-6 text-white" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              API Endpoints Preview
            </h3>
            
            <div className="space-y-4 font-mono text-sm">
              {/* Endpoint 1 */}
              <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                <div className="flex items-center gap-3 mb-2">
                  <span className="px-2 py-1 bg-[#3EE6B0]/20 text-[#3EE6B0] rounded text-xs font-bold">GET</span>
                  <span className="text-white">/api/v1/plots</span>
                </div>
                <p className="text-white/50 text-xs">Retrieve all plots with availability status and metadata</p>
              </div>

              {/* Endpoint 2 */}
              <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                <div className="flex items-center gap-3 mb-2">
                  <span className="px-2 py-1 bg-[#00B4D8]/20 text-[#00B4D8] rounded text-xs font-bold">POST</span>
                  <span className="text-white">/api/v1/visits/verify</span>
                </div>
                <p className="text-white/50 text-xs">Submit GPS-verified site visit with photo documentation</p>
              </div>

              {/* Endpoint 3 */}
              <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                <div className="flex items-center gap-3 mb-2">
                  <span className="px-2 py-1 bg-[#FFB703]/20 text-[#FFB703] rounded text-xs font-bold">PUT</span>
                  <span className="text-white">/api/v1/plots/:id/status</span>
                </div>
                <p className="text-white/50 text-xs">Update plot status (available, blocked, sold, reserved)</p>
              </div>

              {/* Endpoint 4 */}
              <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                <div className="flex items-center gap-3 mb-2">
                  <span className="px-2 py-1 bg-[#3EE6B0]/20 text-[#3EE6B0] rounded text-xs font-bold">GET</span>
                  <span className="text-white">/api/v1/analytics/heatmap</span>
                </div>
                <p className="text-white/50 text-xs">Get spatial analytics data for demand heatmap visualization</p>
              </div>
            </div>
          </motion.div>

          {/* Webhook Events */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="bg-[#0B1F2A]/60 backdrop-blur-sm border border-white/10 rounded-2xl p-8 mb-12"
          >
            <h3 className="text-2xl mb-6 text-white" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Webhook Events
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-[#3EE6B0] rounded-full" />
                  <span className="text-white font-medium">plot.status.changed</span>
                </div>
                <p className="text-white/50 text-xs">Triggered when a plot's status is updated</p>
              </div>

              <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-[#00B4D8] rounded-full" />
                  <span className="text-white font-medium">visit.verified</span>
                </div>
                <p className="text-white/50 text-xs">Triggered when a site visit is GPS-verified</p>
              </div>

              <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-[#FFB703] rounded-full" />
                  <span className="text-white font-medium">lead.created</span>
                </div>
                <p className="text-white/50 text-xs">Triggered when a new lead enters the system</p>
              </div>

              <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-[#3EE6B0] rounded-full" />
                  <span className="text-white font-medium">booking.confirmed</span>
                </div>
                <p className="text-white/50 text-xs">Triggered when a plot booking is confirmed</p>
              </div>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(62, 230, 176, 0.4)" }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 bg-[#3EE6B0] text-[#0B1F2A] rounded-lg font-semibold shadow-lg hover:bg-[#35D19F] transition-all duration-300 flex items-center gap-2"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              <span>Request API Access</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 bg-transparent border-2 border-[#00B4D8] text-[#00B4D8] rounded-lg font-semibold hover:bg-[#00B4D8]/10 transition-all duration-300"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              View Documentation
            </motion.button>
          </motion.div>

          {/* Bottom Note */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="text-center text-white/50 text-sm mt-8"
          >
            Developer preview launches Q2 2026. Join the waitlist to get notified when API access opens.
          </motion.p>
        </div>

        {/* Footer Section */}
        <div className="border-t border-white/10 bg-[#0B1F2A]/60 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-6 py-12">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-center md:text-left">
                <h2 
                  className="text-2xl text-white mb-2"
                  style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 'bold' }}
                >
                  PlotSync <span className="text-[#3EE6B0]">AI</span>
                </h2>
                <p className="text-white/40 text-sm">
                  © 2026 PlotSync AI. All rights reserved.
                </p>
              </div>
              <div className="flex gap-6 text-white/40 text-sm">
                <a href="#privacy" className="hover:text-[#3EE6B0] transition-colors">Privacy</a>
                <a href="#terms" className="hover:text-[#3EE6B0] transition-colors">Terms</a>
                <a href="#security" className="hover:text-[#3EE6B0] transition-colors">Security</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
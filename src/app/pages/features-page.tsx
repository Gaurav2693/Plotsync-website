import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileX, 
  Boxes, 
  Shield, 
  Eye,
  Map, 
  Database, 
  MapPinCheck, 
  TrendingUp, 
  Users, 
  Zap,
  ArrowLeft,
  X,
  CheckCircle
} from 'lucide-react';
import { Link } from 'react-router';
import { AnimatedBackground } from '../components/animated-background';
import { GlobalNavbar } from '../components/global-navbar';

interface ProblemCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  details: string;
  index: number;
}

interface SolutionCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
  accent: string;
}

function ProblemCard({ icon, title, description, details, index }: ProblemCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative group"
    >
      <div
        className="bg-[#0B1F2A]/40 backdrop-blur-sm border border-red-500/30 rounded-xl p-6 hover:border-red-500/60 transition-all duration-300 cursor-pointer h-full"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        {/* Icon with Red Accent */}
        <motion.div
          whileHover={{ scale: 1.1, rotate: 5 }}
          className="mb-4 inline-block"
        >
          <div className="w-14 h-14 bg-red-500/10 rounded-lg flex items-center justify-center group-hover:bg-red-500/20 transition-colors duration-300">
            <div className="text-red-400 group-hover:text-red-300 transition-colors duration-300">
              {icon}
            </div>
          </div>
        </motion.div>

        {/* Title */}
        <h3 className="text-xl mb-3 text-white/90" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          {title}
        </h3>

        {/* Description */}
        <p className="text-white/60 leading-relaxed mb-4">
          {description}
        </p>

        {/* Learn More Button */}
        <motion.button
          whileHover={{ x: 5 }}
          className="text-red-400 flex items-center gap-2 text-sm font-medium group/btn"
        >
          <span>{isExpanded ? 'Show Less' : 'Learn More'}</span>
          <motion.span
            animate={{ rotate: isExpanded ? 90 : 0 }}
            transition={{ duration: 0.3 }}
          >
            →
          </motion.span>
        </motion.button>

        {/* Expandable Details */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0, marginTop: 0 }}
              animate={{ opacity: 1, height: 'auto', marginTop: 16 }}
              exit={{ opacity: 0, height: 0, marginTop: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="pt-4 border-t border-red-500/20">
                <p className="text-white/50 text-sm leading-relaxed">
                  {details}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hover Glow Effect */}
        <div className="absolute inset-0 rounded-xl bg-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      </div>
    </motion.div>
  );
}

function SolutionCard({ icon, title, description, index, accent }: SolutionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="bg-[#0B1F2A]/40 backdrop-blur-sm rounded-xl p-8 border transition-all duration-300"
      style={{ borderColor: `${accent}30` }}
    >
      {/* Icon with Accent Color */}
      <div className="mb-6">
        <div
          className="w-16 h-16 rounded-xl flex items-center justify-center"
          style={{ backgroundColor: `${accent}20` }}
        >
          <div style={{ color: accent }}>
            {icon}
          </div>
        </div>
      </div>

      {/* Title */}
      <h3 className="text-2xl mb-4 text-white" style={{ fontFamily: 'Montserrat, sans-serif' }}>
        {title}
      </h3>

      {/* Description */}
      <p className="text-white/60 leading-relaxed">
        {description}
      </p>

      {/* Decorative Line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
        className="h-1 rounded-full mt-6 origin-left"
        style={{ backgroundColor: accent }}
      />
    </motion.div>
  );
}

export function FeaturesPage() {
  const problems = [
    {
      icon: <FileX className="w-7 h-7" strokeWidth={1.5} />,
      title: 'Manual Inventory Tracking',
      description: 'Spreadsheets, phone calls, and guesswork. Plot availability updates lag behind reality.',
      details: 'Sales teams waste hours reconciling inventory across Excel sheets, WhatsApp groups, and manual logs. By the time data is updated, plots are already sold or blocked, leading to customer frustration and lost deals.',
    },
    {
      icon: <Boxes className="w-7 h-7" strokeWidth={1.5} />,
      title: 'Fragmented CRM Workflows',
      description: 'Disconnected tools mean lost context, duplicate work, and missed opportunities.',
      details: 'Customer data lives in silos across email, CRM systems, and personal notebooks. Sales reps spend more time searching for information than selling. Follow-ups fall through the cracks, and team collaboration suffers.',
    },
    {
      icon: <Shield className="w-7 h-7" strokeWidth={1.5} />,
      title: 'Fake Visit Reporting',
      description: 'No way to verify if site visits actually happened. Trust issues persist across the sales chain.',
      details: 'Channel partners and field agents often report fake site visits to claim commissions. Without GPS verification or timestamp validation, developers have no way to confirm genuine customer interest or site engagement.',
    },
    {
      icon: <Eye className="w-7 h-7" strokeWidth={1.5} />,
      title: 'Lack of Visual Sales Intelligence',
      description: 'Sales data exists in tables and charts, not where decisions happen — on the map.',
      details: 'Traditional dashboards show numbers, but miss the spatial patterns that drive plot sales. Which plots sell fastest? Which locations attract premium buyers? These insights require map-driven analytics that most tools don\'t provide.',
    },
  ];

  const solutions = [
    {
      icon: <Map className="w-8 h-8" strokeWidth={1.5} />,
      title: 'Intelligent Maps',
      description: 'Interactive plot layouts with real-time availability, pricing, and buyer interest overlays. See your entire inventory at a glance.',
      accent: '#00B4D8',
    },
    {
      icon: <Database className="w-8 h-8" strokeWidth={1.5} />,
      title: 'Live Inventory Sync',
      description: 'Automatic updates across all channels. No more double bookings or outdated spreadsheets. Every stakeholder sees the same truth.',
      accent: '#3EE6B0',
    },
    {
      icon: <MapPinCheck className="w-8 h-8" strokeWidth={1.5} />,
      title: 'Verified Site Visits',
      description: 'GPS-stamped, photo-verified site visits. Know exactly when customers visited, who guided them, and what they saw.',
      accent: '#FFB703',
    },
    {
      icon: <TrendingUp className="w-8 h-8" strokeWidth={1.5} />,
      title: 'Sales Intelligence',
      description: 'Map-driven analytics reveal spatial patterns: which plots sell fastest, where buyers cluster, and how to price strategically.',
      accent: '#00B4D8',
    },
    {
      icon: <Users className="w-8 h-8" strokeWidth={1.5} />,
      title: 'Unified CRM',
      description: 'All customer interactions, preferences, and history in one place. Context-aware workflows keep your team in sync.',
      accent: '#3EE6B0',
    },
    {
      icon: <Zap className="w-8 h-8" strokeWidth={1.5} />,
      title: 'Automated Workflows',
      description: 'From lead assignment to booking confirmation, automate repetitive tasks so your team focuses on closing deals.',
      accent: '#FFB703',
    },
  ];

  return (
    <div className="min-h-screen bg-[#0B1F2A] relative overflow-hidden">
      {/* Global Navbar */}
      <GlobalNavbar />
      
      {/* Animated Background */}
      <AnimatedBackground />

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
            className="text-center mb-20"
          >
            <div className="inline-block mb-6 px-6 py-3 bg-[#00B4D8]/10 rounded-full border border-[#00B4D8]/20">
              <span className="text-[#3EE6B0] text-sm font-medium tracking-wide uppercase" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Problem → Solution
              </span>
            </div>
            <h1 
              className="text-5xl md:text-6xl mb-6 text-white"
              style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 'bold' }}
            >
              Why Plot Sales Need Intelligence
            </h1>
            <p className="text-lg text-white/60 max-w-3xl mx-auto leading-relaxed">
              From outdated processes to intelligent automation — see how PlotSync AI transforms every pain point into a competitive advantage.
            </p>
          </motion.div>
        </div>

        {/* The Problem Section */}
        <div className="max-w-7xl mx-auto px-6 pb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-3 mb-4 px-4 py-2 bg-red-500/10 rounded-full border border-red-500/30">
              <X className="w-4 h-4 text-red-400" />
              <span className="text-red-300 text-sm font-medium tracking-wide uppercase">The Problem</span>
            </div>
            <h2 className="text-4xl md:text-5xl mb-6 text-white" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Why Plot Sales Still Run on Guesswork
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              Despite billions in transactions, plotted real estate sales rely on outdated processes that slow down deals and erode trust.
            </p>
          </motion.div>

          {/* Problem Cards Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-32">
            {problems.map((problem, index) => (
              <ProblemCard key={index} {...problem} index={index} />
            ))}
          </div>
        </div>

        {/* Visual Divider */}
        <div className="max-w-7xl mx-auto px-6 mb-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative py-16"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-full border-t border-dashed border-white/20" />
            </div>
            <div className="relative flex justify-center">
              <motion.div
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 180, 360]
                }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="bg-gradient-to-r from-red-500 to-[#3EE6B0] p-1 rounded-full"
              >
                <div className="bg-[#0B1F2A] rounded-full p-4">
                  <ArrowLeft className="w-8 h-8 text-[#3EE6B0] rotate-[-90deg]" />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* The Solution Section */}
        <div className="max-w-7xl mx-auto px-6 pb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-3 mb-4 px-4 py-2 bg-[#3EE6B0]/10 rounded-full border border-[#3EE6B0]/30">
              <CheckCircle className="w-4 h-4 text-[#3EE6B0]" />
              <span className="text-[#3EE6B0] text-sm font-medium tracking-wide uppercase">The Solution</span>
            </div>
            <h2 className="text-4xl md:text-5xl mb-6 text-white" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Everything You Need in One Platform
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              PlotSync AI brings intelligence, automation, and clarity to every stage of your plot sales workflow.
            </p>
          </motion.div>

          {/* Solution Cards Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {solutions.map((solution, index) => (
              <SolutionCard key={index} {...solution} index={index} />
            ))}
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="px-10 py-4 bg-[#3EE6B0] text-[#0B1F2A] rounded-lg font-medium shadow-lg hover:bg-[#35D19F] transition-colors duration-300"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              See Platform Demo
            </motion.button>
          </motion.div>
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
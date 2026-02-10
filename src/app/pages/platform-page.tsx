import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Map, 
  Camera, 
  BarChart3, 
  Users2,
  Activity, 
  Grid3x3, 
  ShieldCheck, 
  TrendingUp, 
  Brain,
  Monitor,
  Smartphone,
  ArrowRight,
  ChevronDown,
  Check,
  ArrowLeft
} from 'lucide-react';
import { Link } from 'react-router';
import { AnimatedBackground } from '../components/animated-background';
import { GlobalNavbar } from '../components/global-navbar';

interface FeaturePillar {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  accent: string;
}

interface CapabilityCard {
  icon: React.ReactNode;
  title: string;
  description: string;
  details: string[];
  accent: string;
}

interface PillarCardProps {
  pillar: FeaturePillar;
  index: number;
}

interface CapabilityProps {
  card: CapabilityCard;
  index: number;
}

function PillarCard({ pillar, index }: PillarCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative"
    >
      <div className="bg-[#0B1F2A]/40 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden hover:border-[#00B4D8]/50 transition-all duration-500 hover:shadow-2xl hover:shadow-[#00B4D8]/10">
        {/* Top Accent Bar */}
        <div className="h-1.5 w-full" style={{ backgroundColor: pillar.accent }} />

        <div className="p-8">
          {/* Icon & Title Section */}
          <div className="flex items-start gap-6 mb-6">
            <motion.div
              animate={{ 
                scale: isHovered ? 1.1 : 1,
                rotate: isHovered ? 5 : 0 
              }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="flex-shrink-0"
            >
              <div
                className="w-16 h-16 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: `${pillar.accent}20` }}
              >
                <div style={{ color: pillar.accent }}>
                  {pillar.icon}
                </div>
              </div>
            </motion.div>

            <div className="flex-1">
              <h3 className="text-2xl mb-2 text-white" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                {pillar.title}
              </h3>
              <p className="text-white/60 text-sm leading-relaxed">
                {pillar.subtitle}
              </p>
            </div>
          </div>

          {/* Main Description */}
          <p className="text-white/80 leading-relaxed mb-6">
            {pillar.description}
          </p>

          {/* Expandable Details */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                className="overflow-hidden"
              >
                <div className="mb-6 pt-6 border-t border-white/10">
                  <ul className="space-y-3">
                    {pillar.details.map((detail, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="flex items-start gap-3"
                      >
                        <div
                          className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                          style={{ backgroundColor: pillar.accent }}
                        />
                        <span className="text-white/60 text-sm leading-relaxed">
                          {detail}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Action Buttons */}
          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex-1 py-3 rounded-lg border-2 font-medium transition-all duration-300"
              style={{
                borderColor: pillar.accent,
                color: pillar.accent,
                fontFamily: 'Montserrat, sans-serif'
              }}
            >
              {isExpanded ? 'Show Less' : 'Learn More'}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 py-3 rounded-lg text-[#0B1F2A] font-medium transition-all duration-300"
              style={{
                backgroundColor: pillar.accent,
                fontFamily: 'Montserrat, sans-serif'
              }}
            >
              See How This Works
            </motion.button>
          </div>
        </div>

        {/* Hover Glow Effect */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          className="absolute inset-0 pointer-events-none rounded-2xl"
          style={{
            background: `radial-gradient(circle at 50% 0%, ${pillar.accent}15, transparent 70%)`
          }}
        />
      </div>
    </motion.div>
  );
}

function CapabilityCardComponent({ card, index }: CapabilityProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative group"
    >
      <motion.div
        animate={{ y: isHovered ? -6 : 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className="bg-[#0B1F2A]/40 backdrop-blur-sm rounded-xl border border-white/10 p-6 hover:border-[#00B4D8]/50 transition-all duration-300 hover:shadow-xl hover:shadow-[#00B4D8]/10"
      >
        {/* Icon & Title */}
        <div className="flex items-start gap-4 mb-4">
          <motion.div
            animate={{ 
              scale: isHovered ? 1.1 : 1,
              rotate: isHovered ? 5 : 0 
            }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="flex-shrink-0"
          >
            <div
              className="w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300"
              style={{ 
                backgroundColor: isHovered ? `${card.accent}20` : `${card.accent}15` 
              }}
            >
              <div style={{ color: card.accent }}>
                {card.icon}
              </div>
            </div>
          </motion.div>

          <div className="flex-1">
            <h3 className="text-xl mb-2 text-white" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              {card.title}
            </h3>
          </div>
        </div>

        {/* Description */}
        <p className="text-white/60 text-sm leading-relaxed mb-4">
          {card.description}
        </p>

        {/* Expandable Details */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <div className="mb-4 pt-4 border-t border-white/10">
                <ul className="space-y-2">
                  {card.details.map((detail, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="flex items-start gap-2 text-sm text-white/60"
                    >
                      <Check className="w-4 h-4 text-[#3EE6B0] flex-shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Learn More Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-2 text-sm font-medium transition-all duration-300"
          style={{ color: card.accent }}
        >
          <span>{isExpanded ? 'Show Less' : 'Learn More'}</span>
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronDown className="w-4 h-4" />
          </motion.div>
        </motion.button>

        {/* Hover Glow */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 rounded-xl pointer-events-none"
          style={{
            background: `radial-gradient(circle at 50% 0%, ${card.accent}10, transparent 70%)`
          }}
        />
      </motion.div>
    </motion.div>
  );
}

function EcosystemDiagram() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-gradient-to-br from-[#0B1F2A]/60 to-[#051219]/60 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-white/10"
    >
      <div className="text-center mb-8">
        <h3 className="text-2xl text-white mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          Unified Ecosystem Architecture
        </h3>
        <p className="text-white/60 text-sm">
          Real-time synchronization across all touchpoints
        </p>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-6">
        {/* Mobile Field App */}
        <motion.div
          whileHover={{ y: -5 }}
          transition={{ type: 'spring', stiffness: 300 }}
          className="flex flex-col items-center"
        >
          <div className="w-24 h-24 bg-[#3EE6B0]/20 rounded-2xl flex items-center justify-center mb-4 border border-[#3EE6B0]/30">
            <Smartphone className="w-12 h-12 text-[#3EE6B0]" strokeWidth={1.5} />
          </div>
          <h4 className="text-white font-medium mb-1" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Mobile Field App
          </h4>
          <p className="text-white/50 text-xs text-center">On-site sales teams</p>
        </motion.div>

        {/* Connection Arrow */}
        <motion.div
          animate={{ x: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="hidden md:block"
        >
          <ArrowRight className="w-8 h-8 text-[#00B4D8]" />
        </motion.div>

        <div className="md:hidden">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="w-8 h-8 text-[#00B4D8]" />
          </motion.div>
        </div>

        {/* Smart Map System */}
        <motion.div
          whileHover={{ y: -5 }}
          transition={{ type: 'spring', stiffness: 300 }}
          className="flex flex-col items-center"
        >
          <div className="w-24 h-24 bg-[#00B4D8]/20 rounded-2xl flex items-center justify-center mb-4 border border-[#00B4D8]/30">
            <Map className="w-12 h-12 text-[#00B4D8]" strokeWidth={1.5} />
          </div>
          <h4 className="text-white font-medium mb-1" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Smart Map System
          </h4>
          <p className="text-white/50 text-xs text-center">Spatial intelligence core</p>
        </motion.div>

        {/* Connection Arrow */}
        <motion.div
          animate={{ x: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="hidden md:block"
        >
          <ArrowRight className="w-8 h-8 text-[#00B4D8]" />
        </motion.div>

        <div className="md:hidden">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          >
            <ChevronDown className="w-8 h-8 text-[#00B4D8]" />
          </motion.div>
        </div>

        {/* Admin Desktop Portal */}
        <motion.div
          whileHover={{ y: -5 }}
          transition={{ type: 'spring', stiffness: 300 }}
          className="flex flex-col items-center"
        >
          <div className="w-24 h-24 bg-[#FFB703]/20 rounded-2xl flex items-center justify-center mb-4 border border-[#FFB703]/30">
            <Monitor className="w-12 h-12 text-[#FFB703]" strokeWidth={1.5} />
          </div>
          <h4 className="text-white font-medium mb-1" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Admin Desktop Portal
          </h4>
          <p className="text-white/50 text-xs text-center">Leadership command center</p>
        </motion.div>
      </div>

      {/* Sync Indicator */}
      <div className="mt-8 text-center">
        <div className="inline-flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/10">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-2 h-2 bg-[#3EE6B0] rounded-full"
          />
          <span className="text-white/70 text-sm">Live synchronization active</span>
        </div>
      </div>
    </motion.div>
  );
}

export function PlatformPage() {
  const corePillars: FeaturePillar[] = [
    {
      icon: <Map className="w-9 h-9" strokeWidth={1.5} />,
      title: 'Smart Plot Maps',
      subtitle: 'Visual inventory intelligence at scale',
      description: 'Interactive plot layouts with real-time availability overlays, dynamic filtering, and spatial intelligence that shows you exactly what\'s selling and what\'s available.',
      details: [
        'Live availability status with color-coded plot states (available, blocked, sold)',
        'Advanced filtering by size, facing, price range, and amenity proximity',
        'Heat maps showing demand intensity and price trends across the layout',
        'Custom layer toggles for infrastructure, utilities, and development phases',
        'Mobile-optimized touch interactions for field teams and customers'
      ],
      accent: '#00B4D8'
    },
    {
      icon: <Camera className="w-9 h-9" strokeWidth={1.5} />,
      title: 'Verified Site Visits',
      subtitle: 'Trust through transparency',
      description: 'GPS-verified, photo-documented site visits that eliminate fake reporting and build genuine customer engagement tracking across your sales funnel.',
      details: [
        'Automatic GPS timestamp capture when field agents check in at site',
        'Mandatory photo documentation with geolocation metadata',
        'Customer onboarding flow with consent and contact validation',
        'Visit duration tracking and route replay for quality assurance',
        'Integration with CRM for automated follow-up workflows',
        'Commission reconciliation based on verified visit data'
      ],
      accent: '#3EE6B0'
    },
    {
      icon: <BarChart3 className="w-9 h-9" strokeWidth={1.5} />,
      title: 'Sales Intelligence',
      subtitle: 'Data-driven decision making',
      description: 'Map-driven analytics that reveal spatial patterns, demand clusters, and conversion insights your team needs to price strategically and sell faster.',
      details: [
        'Conversion funnel analysis from lead to booking by plot characteristics',
        'Demand heat maps showing which zones attract the most interest',
        'Price elasticity insights based on historical transaction data',
        'Time-to-sell metrics segmented by location, size, and amenities',
        'Channel partner performance dashboards with ROI visibility',
        'Predictive inventory alerts for plots at risk of aging'
      ],
      accent: '#FFB703'
    },
    {
      icon: <Users2 className="w-9 h-9" strokeWidth={1.5} />,
      title: 'Team Collaboration',
      subtitle: 'Unified visibility across roles',
      description: 'Role-based dashboards, real-time workflow visibility, and manager controls that keep sales, operations, and leadership aligned on the same platform.',
      details: [
        'Manager dashboards with team performance, pipeline health, and activity logs',
        'Role-based permissions (admin, sales manager, field agent, channel partner)',
        'Real-time notifications for plot status changes and customer actions',
        'Task assignment and follow-up automation with deadline tracking',
        'Cross-team communication threads linked to specific plots and customers',
        'Audit trails for compliance and accountability'
      ],
      accent: '#00B4D8'
    }
  ];

  const enterpriseCapabilities: CapabilityCard[] = [
    {
      icon: <Activity className="w-7 h-7" strokeWidth={1.5} />,
      title: 'Sales Activity Tracking',
      description: 'Real-time monitoring of field visits, lead status, conversions, and team productivity across all active projects.',
      details: [
        'Live feed of all field agent activities and customer interactions',
        'Lead status tracking from first contact to booking confirmation',
        'Conversion funnel visualization with bottleneck identification',
        'Team productivity metrics: calls made, visits completed, follow-ups pending',
        'Geolocation-verified activity timestamps for accountability'
      ],
      accent: '#00B4D8'
    },
    {
      icon: <Grid3x3 className="w-7 h-7" strokeWidth={1.5} />,
      title: 'Inventory Command Dashboard',
      description: 'Full project inventory visibility with plot availability, status changes, and allocation tracking in real-time.',
      details: [
        'Interactive plot map with color-coded availability states',
        'Real-time status updates: available, blocked, sold, reserved',
        'Allocation history and plot-level transaction timeline',
        'Bulk operations: block plots, update pricing, assign ownership',
        'Cross-project inventory comparison and analytics'
      ],
      accent: '#3EE6B0'
    },
    {
      icon: <ShieldCheck className="w-7 h-7" strokeWidth={1.5} />,
      title: 'Visit Verification Monitoring',
      description: 'Audit trail for site visits, photo verification logs, and compliance insights to ensure data integrity.',
      details: [
        'GPS-verified visit logs with timestamp and location accuracy',
        'Photo documentation gallery with metadata verification',
        'Flagging system for suspicious or unverified visits',
        'Compliance reporting for commission reconciliation',
        'Route replay to visualize field agent movement patterns'
      ],
      accent: '#FFB703'
    },
    {
      icon: <TrendingUp className="w-7 h-7" strokeWidth={1.5} />,
      title: 'Team Performance Analytics',
      description: 'Manager-level dashboards showing performance trends, conversion funnels, and activity heatmaps by individual and team.',
      details: [
        'Individual agent performance scorecards with ranking',
        'Team-level conversion rate analysis and trend tracking',
        'Activity heatmaps showing peak performance hours and days',
        'Leaderboards for motivation: top converters, most visits, best follow-up rate',
        'Custom KPI tracking aligned with business objectives'
      ],
      accent: '#00B4D8'
    },
    {
      icon: <Brain className="w-7 h-7" strokeWidth={1.5} />,
      title: 'Data Intelligence Layer',
      description: 'Advanced analytics, forecasting potential, and future AI-driven insights that learn from your sales patterns.',
      details: [
        'Predictive analytics for inventory velocity and pricing optimization',
        'Demand forecasting based on historical patterns and market trends',
        'Spatial correlation insights: which plots sell together, which lag behind',
        'Automated anomaly detection: unusual drop in activity, pricing outliers',
        'Future AI agent integration for proactive recommendations'
      ],
      accent: '#6B7C85'
    }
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
                Complete Platform Overview
              </span>
            </div>
            <h1 
              className="text-5xl md:text-6xl mb-6 text-white"
              style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 'bold' }}
            >
              The Complete PlotSync Platform
            </h1>
            <p className="text-lg text-white/60 max-w-3xl mx-auto leading-relaxed">
              From core features to enterprise capabilities — discover how PlotSync AI transforms plot development management with spatial intelligence, verified workflows, and data-driven insights.
            </p>
          </motion.div>
        </div>

        {/* Core Platform Section */}
        <div className="max-w-7xl mx-auto px-6 pb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mb-16"
          >
            <div className="inline-block mb-4 px-4 py-2 bg-[#3EE6B0]/10 rounded-full border border-[#3EE6B0]/20">
              <span className="text-[#3EE6B0] text-sm font-medium tracking-wide uppercase">Core Platform</span>
            </div>
            <h2 className="text-4xl md:text-5xl mb-6 text-white" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Four Pillars of Intelligent Plot Sales
            </h2>
            <p className="text-lg text-white/60 max-w-3xl mx-auto leading-relaxed">
              Every feature designed to eliminate guesswork, build trust, and accelerate your sales velocity with spatial intelligence at its core.
            </p>
          </motion.div>

          {/* Feature Pillars Grid */}
          <div className="grid lg:grid-cols-2 gap-8 mb-24">
            {corePillars.map((pillar, index) => (
              <PillarCard key={index} pillar={pillar} index={index} />
            ))}
          </div>
        </div>

        {/* Enterprise Platform Section */}
        <div className="max-w-7xl mx-auto px-6 pb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-block mb-4 px-4 py-2 bg-[#FFB703]/10 rounded-full border border-[#FFB703]/20">
              <span className="text-[#FFB703] text-sm font-medium tracking-wide uppercase">Enterprise Platform</span>
            </div>
            <h2 className="text-4xl md:text-5xl mb-6 text-white" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Desktop Command Center for Plot Intelligence
            </h2>
            <p className="text-lg text-white/60 max-w-3xl mx-auto leading-relaxed">
              A centralized admin platform for monitoring sales activity, plot inventory, field visits, and operational analytics across projects. Not just a mobile tool — a complete ecosystem.
            </p>
          </motion.div>

          {/* Capability Cards Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {enterpriseCapabilities.slice(0, 3).map((card, index) => (
              <CapabilityCardComponent key={index} card={card} index={index} />
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-16">
            {enterpriseCapabilities.slice(3).map((card, index) => (
              <CapabilityCardComponent key={index + 3} card={card} index={index + 3} />
            ))}
          </div>

          {/* Ecosystem Diagram */}
          <div className="mb-20">
            <EcosystemDiagram />
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-center"
          >
            <p className="text-white/60 mb-8 text-lg">
              Ready to transform your plot development management?
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 bg-[#3EE6B0] text-[#0B1F2A] rounded-lg font-medium hover:bg-[#3EE6B0]/90 transition-all duration-300 shadow-lg shadow-[#3EE6B0]/20"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                Request Platform Demo
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 bg-transparent border-2 border-[#00B4D8] text-[#00B4D8] rounded-lg font-medium hover:bg-[#00B4D8] hover:text-[#0B1F2A] transition-all duration-300"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                Explore Enterprise Features
              </motion.button>
            </div>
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
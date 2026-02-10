import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Activity, 
  Grid3x3, 
  ShieldCheck, 
  TrendingUp, 
  Brain, 
  Monitor,
  Smartphone,
  Map,
  ArrowRight,
  ChevronDown,
  Check,
  FileText,
  BookOpen,
  Code2
} from 'lucide-react';

interface CapabilityCard {
  icon: React.ReactNode;
  title: string;
  description: string;
  details: string[];
  accent: string;
}

interface CapabilityCardProps {
  card: CapabilityCard;
  index: number;
}

function CapabilityCardComponent({ card, index }: CapabilityCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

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
        animate={{ y: isHovered ? -6 : 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className="bg-white rounded-xl border border-gray-200 p-6 hover:border-[#00B4D8]/50 transition-all duration-300 hover:shadow-xl"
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
                backgroundColor: isHovered ? `${card.accent}20` : `${card.accent}10` 
              }}
            >
              <div style={{ color: card.accent }}>
                {card.icon}
              </div>
            </div>
          </motion.div>

          <div className="flex-1">
            <h3 className="text-xl mb-2 text-[#0B1F2A]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              {card.title}
            </h3>
          </div>
        </div>

        {/* Description */}
        <p className="text-[#6B7C85] text-sm leading-relaxed mb-4">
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
              <div className="mb-4 pt-4 border-t border-gray-100">
                <ul className="space-y-2">
                  {card.details.map((detail, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="flex items-start gap-2 text-sm text-[#6B7C85]"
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
            background: `radial-gradient(circle at 50% 0%, ${card.accent}08, transparent 70%)`
          }}
        />
      </motion.div>

      {/* Elevation Shadow */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 0.15 : 0 }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 blur-xl rounded-xl -z-10"
        style={{ backgroundColor: card.accent }}
      />
    </motion.div>
  );
}

function EcosystemDiagram() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-gradient-to-br from-[#0B1F2A] to-[#051219] rounded-2xl p-8 md:p-12 border border-white/10"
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

function AdminCTABlock() {
  const [clickedCTA, setClickedCTA] = useState<string | null>(null);

  const handleCTAClick = (id: string) => {
    setClickedCTA(id);
    setTimeout(() => setClickedCTA(null), 2000);
  };

  const ctas = [
    {
      id: 'demo',
      text: 'Request Admin Demo',
      icon: <Monitor className="w-5 h-5" />,
      accent: '#00B4D8'
    },
    {
      id: 'enterprise',
      text: 'Explore Enterprise Features',
      icon: <Grid3x3 className="w-5 h-5" />,
      accent: '#3EE6B0'
    },
    {
      id: 'beta',
      text: 'Join Beta Program',
      icon: <ShieldCheck className="w-5 h-5" />,
      accent: '#FFB703'
    }
  ];

  return (
    <div className="grid md:grid-cols-3 gap-4 max-w-5xl mx-auto">
      {ctas.map((cta, index) => (
        <motion.button
          key={cta.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => handleCTAClick(cta.id)}
          className="relative px-6 py-4 rounded-xl font-medium text-white overflow-hidden"
          style={{ 
            backgroundColor: cta.accent,
            fontFamily: 'Montserrat, sans-serif'
          }}
        >
          <div className="relative z-10 flex items-center justify-center gap-2">
            {clickedCTA === cta.id ? (
              <>
                <Check className="w-5 h-5" />
                <span>Request Sent!</span>
              </>
            ) : (
              <>
                {cta.icon}
                <span>{cta.text}</span>
              </>
            )}
          </div>

          {/* Shimmer Effect */}
          <motion.div
            initial={{ x: '-100%' }}
            whileHover={{ x: '100%' }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          />

          {/* Click Ripple */}
          <AnimatePresence>
            {clickedCTA === cta.id && (
              <motion.div
                initial={{ scale: 0, opacity: 0.5 }}
                animate={{ scale: 2, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
                className="absolute inset-0 bg-white/30 rounded-xl"
              />
            )}
          </AnimatePresence>
        </motion.button>
      ))}
    </div>
  );
}

function AdminKnowledgeHub() {
  const resources = [
    {
      icon: <FileText className="w-5 h-5" />,
      title: 'Dashboard Explainers',
      description: 'Complete guides to understanding admin metrics and KPIs',
      accent: '#00B4D8'
    },
    {
      icon: <BookOpen className="w-5 h-5" />,
      title: 'Workflow Guides',
      description: 'Step-by-step processes for common admin operations',
      accent: '#3EE6B0'
    },
    {
      icon: <TrendingUp className="w-5 h-5" />,
      title: 'Data Intelligence Articles',
      description: 'How to extract actionable insights from your plot data',
      accent: '#FFB703'
    },
    {
      icon: <Code2 className="w-5 h-5" />,
      title: 'API Future Roadmap',
      description: 'Upcoming admin API endpoints and automation capabilities',
      accent: '#6B7C85'
    }
  ];

  return (
    <div className="bg-gradient-to-br from-[#F4F7F8] to-white rounded-2xl p-8 border border-gray-200">
      <h3 className="text-2xl mb-2 text-[#0B1F2A] text-center" style={{ fontFamily: 'Montserrat, sans-serif' }}>
        Admin Insights & Documentation
      </h3>
      <p className="text-[#6B7C85] text-center mb-8">
        Resources to help you master the admin platform
      </p>

      <div className="grid md:grid-cols-2 gap-4">
        {resources.map((resource, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ x: 5 }}
            className="flex items-start gap-3 p-4 bg-white rounded-lg border border-gray-100 hover:border-[#00B4D8]/30 transition-all duration-300 cursor-pointer"
          >
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: `${resource.accent}15` }}
            >
              <div style={{ color: resource.accent }}>
                {resource.icon}
              </div>
            </div>
            <div>
              <h4 className="text-sm font-medium text-[#0B1F2A] mb-1" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                {resource.title}
              </h4>
              <p className="text-xs text-[#6B7C85]">
                {resource.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 text-center">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          className="text-[#00B4D8] font-medium text-sm flex items-center gap-2 mx-auto"
        >
          <span>Browse All Admin Resources</span>
          <ArrowRight className="w-4 h-4" />
        </motion.button>
      </div>
    </div>
  );
}

export function AdminPortalSection() {
  const capabilities: CapabilityCard[] = [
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
      accent: '#0B1F2A'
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
    <section id="admin-portal" className="py-24 px-6 bg-gradient-to-b from-white to-[#F4F7F8]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block mb-4 px-4 py-2 bg-[#0B1F2A] rounded-full">
            <span className="text-white text-sm font-medium tracking-wide uppercase">Enterprise Platform</span>
          </div>
          <h2 className="text-4xl md:text-5xl mb-6 text-[#0B1F2A]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Desktop Command Center for Plot Intelligence
          </h2>
          <p className="text-lg text-[#6B7C85] max-w-3xl mx-auto leading-relaxed">
            A centralized admin platform for monitoring sales activity, plot inventory, field visits, and operational analytics across projects. Not just a mobile tool — a complete ecosystem.
          </p>
        </motion.div>

        {/* Capability Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {capabilities.slice(0, 3).map((card, index) => (
            <CapabilityCardComponent key={index} card={card} index={index} />
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-16">
          {capabilities.slice(3).map((card, index) => (
            <CapabilityCardComponent key={index + 3} card={card} index={index + 3} />
          ))}
        </div>

        {/* Ecosystem Diagram */}
        <div className="mb-16">
          <EcosystemDiagram />
        </div>

        {/* Admin CTAs */}
        <div className="mb-16">
          <AdminCTABlock />
        </div>

        {/* Knowledge Hub Integration */}
        <AdminKnowledgeHub />
      </div>
    </section>
  );
}
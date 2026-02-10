import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Map, Camera, BarChart3, Users2 } from 'lucide-react';

interface FeaturePillar {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  accent: string;
}

interface PillarCardProps {
  pillar: FeaturePillar;
  index: number;
}

function PillarCard({ pillar, index }: PillarCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="group relative"
    >
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:border-[#00B4D8]/50 transition-all duration-500 hover:shadow-2xl">
        {/* Top Accent Bar */}
        <div className="h-1.5 w-full" style={{ backgroundColor: pillar.accent }} />

        <div className="p-8">
          {/* Icon & Title Section */}
          <div className="flex items-start gap-6 mb-6">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="flex-shrink-0"
            >
              <div
                className="w-16 h-16 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: `${pillar.accent}15` }}
              >
                <div style={{ color: pillar.accent }}>
                  {pillar.icon}
                </div>
              </div>
            </motion.div>

            <div className="flex-1">
              <h3 className="text-2xl mb-2 text-[#0B1F2A]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                {pillar.title}
              </h3>
              <p className="text-[#6B7C85] text-sm leading-relaxed">
                {pillar.subtitle}
              </p>
            </div>
          </div>

          {/* Main Description */}
          <p className="text-[#0B1F2A] leading-relaxed mb-6">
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
                <div className="mb-6 pt-6 border-t border-gray-100">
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
                        <span className="text-[#6B7C85] text-sm leading-relaxed">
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
              whileHover={{ scale: 1.02, boxShadow: `0 8px 24px ${pillar.accent}40` }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 py-3 rounded-lg text-white font-medium transition-all duration-300"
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
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 pointer-events-none rounded-2xl"
          style={{
            background: `radial-gradient(circle at 50% 0%, ${pillar.accent}08, transparent 70%)`
          }}
        />
      </div>
    </motion.div>
  );
}

export function FeaturePillarsSection() {
  const pillars: FeaturePillar[] = [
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

  return (
    <section id="features" className="py-24 px-6 bg-gradient-to-b from-white to-[#F4F7F8]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-block mb-4 px-4 py-2 bg-[#0B1F2A] rounded-full">
            <span className="text-white text-sm font-medium tracking-wide uppercase">Core Platform</span>
          </div>
          <h2 className="text-4xl md:text-5xl mb-6 text-[#0B1F2A]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Four Pillars of Intelligent Plot Sales
          </h2>
          <p className="text-lg text-[#6B7C85] max-w-3xl mx-auto leading-relaxed">
            Every feature designed to eliminate guesswork, build trust, and accelerate your sales velocity with spatial intelligence at its core.
          </p>
        </motion.div>

        {/* Feature Pillars Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {pillars.map((pillar, index) => (
            <PillarCard key={index} pillar={pillar} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
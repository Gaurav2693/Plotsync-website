import { motion } from 'motion/react';
import { Brain, TrendingUp, Globe, Layers, Network, Sparkles } from 'lucide-react';

interface VisionItem {
  icon: React.ReactNode;
  title: string;
  description: string;
  timeline: string;
  status: 'In Development' | 'Planned' | 'Research';
  accent: string;
}

interface VisionCardProps {
  item: VisionItem;
  index: number;
}

function VisionCard({ item, index }: VisionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative"
    >
      <div className="flex gap-6 items-start">
        {/* Timeline Line */}
        <div className="flex flex-col items-center flex-shrink-0">
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 + 0.2 }}
            className="w-12 h-12 rounded-full flex items-center justify-center border-2 border-gray-200 bg-white shadow-md"
            style={{ borderColor: item.accent }}
          >
            <div style={{ color: item.accent }}>
              {item.icon}
            </div>
          </motion.div>
          {index < 5 && (
            <motion.div
              initial={{ height: 0 }}
              whileInView={{ height: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 + 0.4 }}
              className="w-0.5 flex-1 mt-4 origin-top"
              style={{ backgroundColor: `${item.accent}30` }}
            />
          )}
        </div>

        {/* Content */}
        <motion.div
          whileHover={{ x: 5 }}
          transition={{ type: 'spring', stiffness: 300 }}
          className="flex-1 pb-12"
        >
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-xl text-[#0B1F2A]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              {item.title}
            </h3>
            <span
              className="px-3 py-1 rounded-full text-xs font-medium"
              style={{
                backgroundColor: `${item.accent}15`,
                color: item.accent
              }}
            >
              {item.status}
            </span>
          </div>
          <p className="text-[#6B7C85] leading-relaxed mb-3">
            {item.description}
          </p>
          <div className="flex items-center gap-2 text-sm">
            <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: item.accent }} />
            <span className="text-[#6B7C85]">{item.timeline}</span>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export function ProductVisionSection() {
  const visionItems: VisionItem[] = [
    {
      icon: <Brain className="w-6 h-6" strokeWidth={1.5} />,
      title: 'AI Demand Prediction',
      description: 'Machine learning models that analyze historical sales, market trends, and buyer behavior to predict which plots will sell fastest and at what price points.',
      timeline: 'Q3 2026',
      status: 'In Development',
      accent: '#00B4D8'
    },
    {
      icon: <TrendingUp className="w-6 h-6" strokeWidth={1.5} />,
      title: 'Automated Sales Insights',
      description: 'Natural language insights generated automatically from your sales data: "Corner plots near the park are selling 40% faster this month" — delivered proactively.',
      timeline: 'Q4 2026',
      status: 'In Development',
      accent: '#3EE6B0'
    },
    {
      icon: <Globe className="w-6 h-6" strokeWidth={1.5} />,
      title: 'Geo-Intelligence Analytics',
      description: 'Advanced spatial analytics layer that identifies micro-market patterns, proximity value drivers, and competitive positioning across multiple projects.',
      timeline: 'Q1 2027',
      status: 'Planned',
      accent: '#FFB703'
    },
    {
      icon: <Layers className="w-6 h-6" strokeWidth={1.5} />,
      title: 'CRM Intelligence Layer',
      description: 'Deep integration with existing CRMs (Salesforce, HubSpot, Zoho) while adding spatial context and plot-specific intelligence to every customer interaction.',
      timeline: 'Q2 2027',
      status: 'Planned',
      accent: '#0B1F2A'
    },
    {
      icon: <Network className="w-6 h-6" strokeWidth={1.5} />,
      title: 'Developer Ecosystem',
      description: 'Full API platform with SDKs, webhooks, and marketplace integrations that let developers build custom workflows and extensions on top of PlotSync.',
      timeline: 'Q3 2027',
      status: 'Planned',
      accent: '#6B7C85'
    },
    {
      icon: <Sparkles className="w-6 h-6" strokeWidth={1.5} />,
      title: 'Autonomous Sales Workflows',
      description: 'AI agents that handle routine tasks: lead qualification, follow-up scheduling, price negotiation support, and document preparation — all context-aware.',
      timeline: 'Q4 2027',
      status: 'Research',
      accent: '#00B4D8'
    }
  ];

  return (
    <section id="vision" className="py-24 px-6 bg-white relative overflow-hidden">
      {/* Subtle Background Map Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="vision-grid" width="80" height="80" patternUnits="userSpaceOnUse">
              <circle cx="40" cy="40" r="2" fill="#0B1F2A"/>
              <path d="M 0 40 L 80 40 M 40 0 L 40 80" stroke="#00B4D8" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#vision-grid)" />
        </svg>
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-block mb-4 px-4 py-2 bg-gradient-to-r from-[#00B4D8]/10 to-[#3EE6B0]/10 rounded-full border border-[#00B4D8]/20">
            <span className="text-[#0B1F2A] text-sm font-medium tracking-wide uppercase">Product Roadmap</span>
          </div>
          <h2 className="text-4xl md:text-5xl mb-6 text-[#0B1F2A]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Building the Operating System for Plotted Developments
          </h2>
          <p className="text-lg text-[#6B7C85] max-w-3xl mx-auto leading-relaxed">
            PlotSync AI is more than a product — it's a platform vision. We're building the intelligence layer that sits between your data and your decisions, continuously learning and evolving.
          </p>
        </motion.div>

        {/* Vision Timeline */}
        <div className="space-y-0">
          {visionItems.map((item, index) => (
            <VisionCard key={index} item={item} index={index} />
          ))}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-[#F4F7F8] to-white rounded-2xl p-8 border border-gray-100">
            <p className="text-[#0B1F2A] mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Our commitment: Build with developers, listen to customers, ship with conviction.
            </p>
            <p className="text-[#6B7C85] text-sm leading-relaxed max-w-2xl mx-auto">
              This roadmap reflects our current vision but remains flexible. We prioritize features based on customer feedback, technical feasibility, and market demand. Want to influence what we build next?
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="mt-6 px-6 py-3 bg-[#0B1F2A] text-white rounded-lg font-medium hover:bg-[#0B1F2A]/90 transition-all duration-300"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Share Your Feedback
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
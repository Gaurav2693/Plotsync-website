import { motion } from 'motion/react';
import { Map, Database, MapPinCheck, TrendingUp, Users, Zap } from 'lucide-react';

interface SolutionCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
  accent: string;
}

function SolutionCard({ icon, title, description, index, accent }: SolutionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="bg-white rounded-xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
    >
      {/* Icon with Accent Color */}
      <div className="mb-6">
        <div
          className="w-16 h-16 rounded-xl flex items-center justify-center"
          style={{ backgroundColor: `${accent}15` }}
        >
          <div style={{ color: accent }}>
            {icon}
          </div>
        </div>
      </div>

      {/* Title */}
      <h3 className="text-2xl mb-4 text-[#0B1F2A]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
        {title}
      </h3>

      {/* Description */}
      <p className="text-[#6B7C85] leading-relaxed">
        {description}
      </p>

      {/* Decorative Line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
        className="h-1 rounded-full mt-6 origin-left"
        style={{ backgroundColor: accent }}
      />
    </motion.div>
  );
}

export function SolutionSection() {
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
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block mb-4 px-4 py-2 bg-[#3EE6B0]/10 rounded-full">
            <span className="text-[#0B1F2A] text-sm font-medium tracking-wide uppercase">The Solution</span>
          </div>
          <h2 className="text-4xl md:text-5xl mb-6 text-[#0B1F2A]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Everything You Need in One Platform
          </h2>
          <p className="text-lg text-[#6B7C85] max-w-2xl mx-auto">
            PlotSync AI brings intelligence, automation, and clarity to every stage of your plot sales workflow.
          </p>
        </motion.div>

        {/* Solution Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <SolutionCard key={index} {...solution} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0, 180, 216, 0.2)" }}
            whileTap={{ scale: 0.98 }}
            className="px-10 py-4 bg-[#00B4D8] text-white rounded-lg font-medium shadow-lg hover:bg-[#00A0C0] transition-colors duration-300"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            See Platform Demo
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}

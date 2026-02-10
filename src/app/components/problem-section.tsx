import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FileX, Boxes, Shield, Eye } from 'lucide-react';

interface ProblemCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  details: string;
  index: number;
}

function ProblemCard({ icon, title, description, details, index }: ProblemCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative group"
    >
      <div
        className="bg-white border border-gray-200 rounded-xl p-6 hover:border-[#00B4D8] transition-all duration-300 cursor-pointer h-full"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        {/* Icon */}
        <motion.div
          whileHover={{ scale: 1.1, rotate: 5 }}
          className="mb-4 inline-block"
        >
          <div className="w-14 h-14 bg-[#F4F7F8] rounded-lg flex items-center justify-center group-hover:bg-[#00B4D8]/10 transition-colors duration-300">
            <div className="text-[#0B1F2A] group-hover:text-[#00B4D8] transition-colors duration-300">
              {icon}
            </div>
          </div>
        </motion.div>

        {/* Title */}
        <h3 className="text-xl mb-3 text-[#0B1F2A]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          {title}
        </h3>

        {/* Description */}
        <p className="text-[#6B7C85] leading-relaxed mb-4">
          {description}
        </p>

        {/* Learn More Button */}
        <motion.button
          whileHover={{ x: 5 }}
          className="text-[#00B4D8] flex items-center gap-2 text-sm font-medium group/btn"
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
              <div className="pt-4 border-t border-gray-200">
                <p className="text-[#6B7C85] text-sm leading-relaxed">
                  {details}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hover Glow Effect */}
        <div className="absolute inset-0 rounded-xl bg-[#00B4D8]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      </div>
    </motion.div>
  );
}

export function ProblemSection() {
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

  return (
    <section className="py-24 px-6 bg-[#F4F7F8]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block mb-4 px-4 py-2 bg-[#0B1F2A]/5 rounded-full">
            <span className="text-[#0B1F2A] text-sm font-medium tracking-wide uppercase">The Problem</span>
          </div>
          <h2 className="text-4xl md:text-5xl mb-6 text-[#0B1F2A]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Why Plot Sales Still Run on Guesswork
          </h2>
          <p className="text-lg text-[#6B7C85] max-w-2xl mx-auto">
            Despite billions in transactions, plotted real estate sales rely on outdated processes that slow down deals and erode trust.
          </p>
        </motion.div>

        {/* Problem Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
          {problems.map((problem, index) => (
            <ProblemCard key={index} {...problem} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

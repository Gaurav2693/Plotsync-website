import { useState } from 'react';
import { motion } from 'motion/react';
import { Figma, GitBranch, Users, Lightbulb, ExternalLink, ArrowRight } from 'lucide-react';

interface Prototype {
  id: string;
  name: string;
  description: string;
  status: 'Active' | 'Exploring' | 'Shipped';
  lastUpdated: string;
  category: 'UX' | 'API' | 'Data Viz' | 'Mobile';
  accent: string;
}

export function PrototypeCollaborationSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const prototypes: Prototype[] = [
    {
      id: '1',
      name: 'Plot Filter Presets UI',
      description: 'Exploring saved filter combinations for quick inventory searches',
      status: 'Active',
      lastUpdated: '2 days ago',
      category: 'UX',
      accent: '#00B4D8'
    },
    {
      id: '2',
      name: 'Webhook Event Schema',
      description: 'Defining event payload structure for third-party integrations',
      status: 'Exploring',
      lastUpdated: '1 week ago',
      category: 'API',
      accent: '#3EE6B0'
    },
    {
      id: '3',
      name: 'Heat Map Visualization',
      description: 'Activity density visualization for sales territory analysis',
      status: 'Active',
      lastUpdated: '3 days ago',
      category: 'Data Viz',
      accent: '#FFB703'
    },
    {
      id: '4',
      name: 'Offline Visit Logging',
      description: 'Local-first visit recording with background sync strategy',
      status: 'Shipped',
      lastUpdated: '2 weeks ago',
      category: 'Mobile',
      accent: '#6B7C85'
    },
    {
      id: '5',
      name: 'Bulk Import Validation',
      description: 'CSV/Excel import with intelligent error detection and preview',
      status: 'Active',
      lastUpdated: '5 days ago',
      category: 'UX',
      accent: '#00B4D8'
    },
    {
      id: '6',
      name: 'GraphQL Schema Design',
      description: 'Type-safe query interface for plot and customer data',
      status: 'Exploring',
      lastUpdated: '4 days ago',
      category: 'API',
      accent: '#3EE6B0'
    }
  ];

  const categories = ['All', 'UX', 'API', 'Data Viz', 'Mobile'];

  const filteredPrototypes = selectedCategory === 'All' 
    ? prototypes 
    : prototypes.filter(p => p.category === selectedCategory);

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-[#F4F7F8] to-white">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-4">
            <Figma className="w-6 h-6 text-[#0B1F2A]" />
            <h2 className="text-3xl text-[#0B1F2A]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Prototype & Collaboration Hub
            </h2>
          </div>
          <p className="text-[#6B7C85] text-lg max-w-3xl mb-6">
            An evolving workspace where we test ideas, validate assumptions, and iterate on design decisions before committing to production.
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-[#0B1F2A] text-white'
                    : 'bg-white text-[#6B7C85] border border-gray-200 hover:border-[#00B4D8]/30'
                }`}
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Prototypes Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {filteredPrototypes.map((prototype, index) => (
            <motion.div
              key={prototype.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="bg-white rounded-xl border border-gray-200 p-6 hover:border-[#00B4D8]/50 hover:shadow-lg transition-all duration-300 cursor-pointer"
            >
              <div className="flex items-start justify-between mb-3">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${prototype.accent}15` }}
                >
                  <GitBranch className="w-5 h-5" style={{ color: prototype.accent }} />
                </div>
                <span
                  className="px-3 py-1 rounded-full text-xs font-medium"
                  style={{
                    backgroundColor: `${prototype.accent}15`,
                    color: prototype.accent
                  }}
                >
                  {prototype.status}
                </span>
              </div>

              <h3 className="text-lg mb-2 text-[#0B1F2A] font-medium" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                {prototype.name}
              </h3>

              <p className="text-[#6B7C85] text-sm mb-4 leading-relaxed">
                {prototype.description}
              </p>

              <div className="flex items-center justify-between">
                <span className="text-xs text-[#6B7C85]">
                  Updated {prototype.lastUpdated}
                </span>
                <ExternalLink className="w-4 h-4 text-[#6B7C85]" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Collaboration CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-[#0B1F2A] to-[#051219] rounded-2xl p-8 border border-white/10"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl text-white mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Collaborate With Our Team
            </h3>
            <p className="text-white/70 max-w-2xl mx-auto">
              We believe in building with our users. Share your insights, suggest integrations, or explore partnership opportunities.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="px-6 py-4 bg-white/10 border border-white/20 rounded-lg text-white hover:bg-white/15 transition-all duration-300 flex items-center justify-center gap-2"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              <Figma className="w-5 h-5" />
              <span>View Prototype Library</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="px-6 py-4 bg-[#3EE6B0] text-[#0B1F2A] rounded-lg font-medium hover:bg-[#35D19F] transition-all duration-300 flex items-center justify-center gap-2"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              <Users className="w-5 h-5" />
              <span>Collaborate With Us</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="px-6 py-4 bg-white/10 border border-white/20 rounded-lg text-white hover:bg-white/15 transition-all duration-300 flex items-center justify-center gap-2"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              <Lightbulb className="w-5 h-5" />
              <span>Suggest Integrations</span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

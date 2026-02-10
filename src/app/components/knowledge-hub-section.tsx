import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FileText, Briefcase, Lightbulb, Layers, GitBranch, Code2, ArrowRight } from 'lucide-react';

type Category = 'All' | 'Maps' | 'CRM' | 'Analytics' | 'AI' | 'Developer Tools';

interface KnowledgeCard {
  category: Category;
  type: string;
  title: string;
  description: string;
  readTime: string;
  icon: React.ReactNode;
  tags: string[];
}

interface CardProps {
  card: KnowledgeCard;
  index: number;
}

function KnowledgeCardItem({ card, index }: CardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const getAccentColor = (category: Category) => {
    const colors: Record<Category, string> = {
      'All': '#6B7C85',
      'Maps': '#00B4D8',
      'CRM': '#3EE6B0',
      'Analytics': '#FFB703',
      'AI': '#0B1F2A',
      'Developer Tools': '#6B7C85'
    };
    return colors[category];
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:border-[#00B4D8]/50 transition-all duration-300 hover:shadow-lg cursor-pointer"
    >
      {/* Category Badge Bar */}
      <div className="flex items-center justify-between p-4 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${getAccentColor(card.category)}15` }}>
            <div style={{ color: getAccentColor(card.category) }}>
              {card.icon}
            </div>
          </div>
          <span className="text-xs font-medium text-[#6B7C85]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            {card.type}
          </span>
        </div>
        <span className="text-xs text-[#6B7C85]">{card.readTime}</span>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl mb-3 text-[#0B1F2A] group-hover:text-[#00B4D8] transition-colors duration-300" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          {card.title}
        </h3>
        <p className="text-[#6B7C85] text-sm leading-relaxed mb-4">
          {card.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {card.tags.map((tag, idx) => (
            <span
              key={idx}
              className="px-3 py-1 bg-[#F4F7F8] text-[#6B7C85] text-xs rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Read More Button */}
        <motion.div
          className="flex items-center gap-2 text-[#00B4D8] font-medium text-sm"
          animate={{ x: isHovered ? 5 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <span style={{ fontFamily: 'Montserrat, sans-serif' }}>Read More</span>
          <ArrowRight className="w-4 h-4" />
        </motion.div>
      </div>

      {/* Hover Expansion Effect */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: isHovered ? 1 : 0 }}
        className="h-1 origin-left"
        style={{ backgroundColor: getAccentColor(card.category) }}
      />
    </motion.div>
  );
}

export function KnowledgeHubSection() {
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');

  const categories: Category[] = ['All', 'Maps', 'CRM', 'Analytics', 'AI', 'Developer Tools'];

  const knowledgeCards: KnowledgeCard[] = [
    {
      category: 'Maps',
      type: 'Product Explainer',
      title: 'How Intelligent Plot Maps Transform Inventory Management',
      description: 'Deep dive into the spatial intelligence engine that powers real-time availability tracking, custom overlays, and visual filtering.',
      readTime: '8 min read',
      icon: <FileText className="w-4 h-4" />,
      tags: ['Spatial Data', 'Real-time Sync', 'UX Design']
    },
    {
      category: 'CRM',
      type: 'Case Study',
      title: 'How a 500-Plot Project Eliminated Double Bookings',
      description: 'Learn how live inventory sync and role-based permissions helped a Bangalore developer reduce booking conflicts by 98%.',
      readTime: '6 min read',
      icon: <Briefcase className="w-4 h-4" />,
      tags: ['Customer Story', 'Workflow Automation', 'ROI']
    },
    {
      category: 'Analytics',
      type: 'Industry Insight',
      title: 'The Hidden Patterns in Plot Sales Data',
      description: 'Why location, size, and facing alone don\'t predict sales velocity. What spatial analytics reveal about buyer behavior.',
      readTime: '10 min read',
      icon: <Lightbulb className="w-4 h-4" />,
      tags: ['Data Science', 'Behavioral Insights', 'Pricing']
    },
    {
      category: 'Maps',
      type: 'Feature Deep Dive',
      title: 'Building Custom Map Layers for Plot Attributes',
      description: 'How to create, manage, and toggle custom overlays for amenities, utilities, development phases, and demand zones.',
      readTime: '7 min read',
      icon: <Layers className="w-4 h-4" />,
      tags: ['Configuration', 'Advanced Features', 'Best Practices']
    },
    {
      category: 'AI',
      type: 'Roadmap Preview',
      title: 'Coming Soon: Predictive Lead Scoring',
      description: 'Our AI engine will analyze visitor behavior, budget signals, and plot preferences to rank leads by conversion probability.',
      readTime: '5 min read',
      icon: <GitBranch className="w-4 h-4" />,
      tags: ['Machine Learning', 'Future Release', 'Q2 2026']
    },
    {
      category: 'Developer Tools',
      type: 'Technical Documentation',
      title: 'API Architecture: Webhook Events & Data Models',
      description: 'Preview of upcoming API endpoints for plot status changes, visit verification, and custom integrations.',
      readTime: '12 min read',
      icon: <Code2 className="w-4 h-4" />,
      tags: ['API', 'Webhooks', 'Developer Preview']
    }
  ];

  const filteredCards = selectedCategory === 'All'
    ? knowledgeCards
    : knowledgeCards.filter(card => card.category === selectedCategory);

  return (
    <section id="knowledge-hub" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-block mb-4 px-4 py-2 bg-[#00B4D8]/10 rounded-full">
            <span className="text-[#0B1F2A] text-sm font-medium tracking-wide uppercase">Knowledge Repository</span>
          </div>
          <h2 className="text-4xl md:text-5xl mb-6 text-[#0B1F2A]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Product Knowledge & Insights
          </h2>
          <p className="text-lg text-[#6B7C85] max-w-2xl mx-auto">
            Educational resources, technical deep dives, and real-world case studies to help you understand and maximize PlotSync AI.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2.5 rounded-lg font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-[#0B1F2A] text-white shadow-lg'
                  : 'bg-[#F4F7F8] text-[#6B7C85] hover:bg-[#0B1F2A]/10'
              }`}
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Knowledge Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredCards.map((card, index) => (
              <KnowledgeCardItem key={`${card.title}-${index}`} card={card} index={index} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <p className="text-[#6B7C85] mb-6">
            Looking for something specific? Browse our complete knowledge base.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-3 bg-transparent border-2 border-[#0B1F2A] text-[#0B1F2A] rounded-lg font-medium hover:bg-[#0B1F2A] hover:text-white transition-all duration-300"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            Explore Full Knowledge Base
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
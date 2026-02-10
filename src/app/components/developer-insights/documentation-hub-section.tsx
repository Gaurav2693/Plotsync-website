import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FileText, Code2, Layout, BookOpen, ChevronDown, ExternalLink } from 'lucide-react';

interface DocItem {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  topics: string[];
  lastUpdated: string;
  accent: string;
}

export function DocumentationHubSection() {
  const [expandedDoc, setExpandedDoc] = useState<string | null>(null);

  const docs: DocItem[] = [
    {
      id: 'architecture',
      icon: <Code2 className="w-6 h-6" strokeWidth={1.5} />,
      title: 'Architecture Notes',
      description: 'System design decisions, trade-offs, and rationale behind our technical stack.',
      topics: [
        'Service-oriented architecture overview',
        'Database schema design patterns',
        'Event-driven data flow',
        'Caching strategies and invalidation',
        'Security model and authentication',
        'Deployment architecture'
      ],
      lastUpdated: '3 days ago',
      accent: '#00B4D8'
    },
    {
      id: 'design',
      icon: <Layout className="w-6 h-6" strokeWidth={1.5} />,
      title: 'Product Design Rationale',
      description: 'UX research findings, design principles, and user journey documentation.',
      topics: [
        'Field agent workflow research',
        'Admin dashboard information hierarchy',
        'Mobile-first design constraints',
        'Accessibility guidelines',
        'Component design system',
        'Interaction patterns library'
      ],
      lastUpdated: '1 week ago',
      accent: '#3EE6B0'
    },
    {
      id: 'ux-system',
      icon: <Layout className="w-6 h-6" strokeWidth={1.5} />,
      title: 'UX System Guidelines',
      description: 'Design tokens, component specifications, and interaction patterns for consistent UX.',
      topics: [
        'Color palette and usage guidelines',
        'Typography scale and hierarchy',
        'Spacing and layout grid system',
        'Icon style and illustration principles',
        'Animation timing and easing curves',
        'Responsive breakpoint strategy'
      ],
      lastUpdated: '5 days ago',
      accent: '#FFB703'
    },
    {
      id: 'technical',
      icon: <FileText className="w-6 h-6" strokeWidth={1.5} />,
      title: 'Technical Explainers',
      description: 'Deep dives into specific technical implementations and problem-solving approaches.',
      topics: [
        'Plot boundary coordinate processing',
        'Offline-first data synchronization',
        'GPS accuracy and verification algorithms',
        'Real-time state management patterns',
        'Performance optimization strategies',
        'Error handling and retry logic'
      ],
      lastUpdated: '2 days ago',
      accent: '#6B7C85'
    }
  ];

  const toggleDoc = (id: string) => {
    setExpandedDoc(expandedDoc === id ? null : id);
  };

  return (
    <section className="py-20 px-6 bg-white">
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
            <BookOpen className="w-6 h-6 text-[#0B1F2A]" />
            <h2 className="text-3xl text-[#0B1F2A]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Documentation & Knowledge Repository
            </h2>
          </div>
          <p className="text-[#6B7C85] text-lg max-w-3xl">
            Structured documentation covering architecture decisions, design rationale, and technical implementation details.
          </p>
        </motion.div>

        {/* Documentation Items */}
        <div className="space-y-4 mb-12">
          {docs.map((doc, index) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gradient-to-r from-[#F4F7F8] to-white rounded-xl border border-gray-200 overflow-hidden hover:border-[#00B4D8]/30 transition-all duration-300"
            >
              {/* Header */}
              <button
                onClick={() => toggleDoc(doc.id)}
                className="w-full p-6 flex items-center justify-between text-left hover:bg-white/50 transition-colors duration-200"
              >
                <div className="flex items-center gap-4 flex-1">
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${doc.accent}15` }}
                  >
                    <div style={{ color: doc.accent }}>
                      {doc.icon}
                    </div>
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-lg text-[#0B1F2A] font-medium" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                        {doc.title}
                      </h3>
                      <span className="text-xs text-[#6B7C85]">
                        Updated {doc.lastUpdated}
                      </span>
                    </div>
                    <p className="text-sm text-[#6B7C85]">
                      {doc.description}
                    </p>
                  </div>
                </div>

                <motion.div
                  animate={{ rotate: expandedDoc === doc.id ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0 ml-4"
                >
                  <ChevronDown className="w-5 h-5 text-[#6B7C85]" />
                </motion.div>
              </button>

              {/* Expandable Content */}
              <AnimatePresence>
                {expandedDoc === doc.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.4, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 pt-2 border-t border-gray-200 bg-white">
                      <h4 className="text-sm font-medium text-[#0B1F2A] mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                        Topics Covered
                      </h4>
                      <div className="grid md:grid-cols-2 gap-2">
                        {doc.topics.map((topic, idx) => (
                          <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            className="flex items-start gap-2 text-sm text-[#6B7C85] p-2 rounded-lg hover:bg-[#F4F7F8] transition-colors cursor-pointer group"
                          >
                            <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: doc.accent }} />
                            <span className="group-hover:text-[#0B1F2A] transition-colors">{topic}</span>
                            <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity ml-auto mt-1" />
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Access Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-[#0B1F2A] to-[#051219] rounded-xl p-6 border border-white/10 text-center"
        >
          <h4 className="text-white font-medium mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Request Full Documentation Access
          </h4>
          <p className="text-white/70 text-sm mb-4 max-w-2xl mx-auto">
            Detailed technical documentation is available to approved developers and integration partners. Request access to view complete architecture diagrams, API specifications, and implementation guides.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="px-6 py-3 bg-[#3EE6B0] text-[#0B1F2A] rounded-lg font-medium hover:bg-[#35D19F] transition-colors"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            Request Documentation Access
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}

import { motion } from 'motion/react';
import { Webhook, Plug, Puzzle, Network, ArrowRight } from 'lucide-react';

interface EcosystemItem {
  icon: React.ReactNode;
  title: string;
  description: string;
  timeline: string;
  examples: string[];
  accent: string;
}

export function FutureEcosystemSection() {
  const items: EcosystemItem[] = [
    {
      icon: <Webhook className="w-7 h-7" strokeWidth={1.5} />,
      title: 'API Access',
      description: 'RESTful and GraphQL endpoints providing programmatic access to plot data, visit logs, and analytics.',
      timeline: 'Q3 2026',
      examples: [
        'Query plot availability in real-time',
        'Submit visit logs from external apps',
        'Extract analytics data for custom reporting',
        'Manage team permissions via API'
      ],
      accent: '#00B4D8'
    },
    {
      icon: <Plug className="w-7 h-7" strokeWidth={1.5} />,
      title: 'CRM & PropTech Integrations',
      description: 'Pre-built connectors for popular CRM systems and real estate platforms with bidirectional sync.',
      timeline: 'Q4 2026',
      examples: [
        'Salesforce: Sync leads with plot inventory',
        'HubSpot: Map deals to plot allocations',
        'Zoho CRM: Customer journey with visit tracking',
        'PropTech APIs: MLS integrations, listing syndication'
      ],
      accent: '#3EE6B0'
    },
    {
      icon: <Puzzle className="w-7 h-7" strokeWidth={1.5} />,
      title: 'Analytics Plugins',
      description: 'Embeddable widgets and iframe components for integrating PlotSync analytics into existing dashboards.',
      timeline: 'Q1 2027',
      examples: [
        'Plot sales heatmap widget',
        'Team performance leaderboard embed',
        'Conversion funnel visualization component',
        'Custom report builder with data export'
      ],
      accent: '#FFB703'
    },
    {
      icon: <Network className="w-7 h-7" strokeWidth={1.5} />,
      title: 'Partner Ecosystem',
      description: 'Developer marketplace for third-party extensions, templates, and service providers.',
      timeline: 'Q2 2027',
      examples: [
        'Channel partners offering implementation services',
        'Template marketplace for project configurations',
        'Custom integration consultants directory',
        'Community-built workflow automations'
      ],
      accent: '#6B7C85'
    }
  ];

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
            <Network className="w-6 h-6 text-[#0B1F2A]" />
            <h2 className="text-3xl text-[#0B1F2A]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Future Developer Ecosystem
            </h2>
          </div>
          <p className="text-[#6B7C85] text-lg max-w-3xl">
            Long-term vision for opening PlotSync as a platform, enabling developers to build on top of our infrastructure and extend capabilities.
          </p>
        </motion.div>

        {/* Ecosystem Items */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 border border-gray-200 hover:border-[#00B4D8]/30 hover:shadow-lg transition-all duration-300"
            >
              {/* Icon & Timeline */}
              <div className="flex items-center justify-between mb-4">
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${item.accent}15` }}
                >
                  <div style={{ color: item.accent }}>
                    {item.icon}
                  </div>
                </div>
                <span
                  className="px-3 py-1 rounded-full text-xs font-medium"
                  style={{
                    backgroundColor: `${item.accent}15`,
                    color: item.accent
                  }}
                >
                  {item.timeline}
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="text-xl mb-2 text-[#0B1F2A]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                {item.title}
              </h3>
              <p className="text-[#6B7C85] mb-4 leading-relaxed">
                {item.description}
              </p>

              {/* Examples */}
              <div className="bg-[#F4F7F8] rounded-lg p-4">
                <h4 className="text-sm font-medium text-[#0B1F2A] mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Use Cases
                </h4>
                <ul className="space-y-1">
                  {item.examples.map((example, idx) => (
                    <li key={idx} className="text-xs text-[#6B7C85] flex items-start gap-2">
                      <ArrowRight className="w-3 h-3 flex-shrink-0 mt-0.5" style={{ color: item.accent }} />
                      <span>{example}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Ecosystem Principles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-[#0B1F2A] to-[#051219] rounded-2xl p-8 border border-white/10"
        >
          <h3 className="text-2xl text-white mb-6 text-center" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Our Ecosystem Commitments
          </h3>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-[#00B4D8]/20 rounded-xl flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl text-[#00B4D8]">1</span>
              </div>
              <h4 className="text-white font-medium mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Developer-First
              </h4>
              <p className="text-white/60 text-sm">
                Clear documentation, predictable APIs, and responsive support
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-[#3EE6B0]/20 rounded-xl flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl text-[#3EE6B0]">2</span>
              </div>
              <h4 className="text-white font-medium mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Backward Compatible
              </h4>
              <p className="text-white/60 text-sm">
                API versioning and migration paths for all breaking changes
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-[#FFB703]/20 rounded-xl flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl text-[#FFB703]">3</span>
              </div>
              <h4 className="text-white font-medium mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Community Driven
              </h4>
              <p className="text-white/60 text-sm">
                Feature roadmap influenced by developer feedback and use cases
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

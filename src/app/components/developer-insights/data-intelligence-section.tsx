import { motion } from 'motion/react';
import { Database, Map, ShieldCheck, BarChart3 } from 'lucide-react';

interface DataConcept {
  icon: React.ReactNode;
  title: string;
  description: string;
  technicalDetails: string[];
  accent: string;
}

export function DataIntelligenceSection() {
  const concepts: DataConcept[] = [
    {
      icon: <Database className="w-7 h-7" strokeWidth={1.5} />,
      title: 'Plot Inventory Modeling',
      description: 'Data model designed around plot-centric state machines with transactional history and allocation tracking.',
      technicalDetails: [
        'Normalized schema: plots, projects, allocations, transactions',
        'State machine: available → blocked → reserved → sold',
        'Temporal tracking with audit trails for compliance',
        'Composite indexing on location + status for fast queries'
      ],
      accent: '#00B4D8'
    },
    {
      icon: <Map className="w-7 h-7" strokeWidth={1.5} />,
      title: 'Geo Visualization Strategy',
      description: 'Vector tile rendering with custom boundary algorithms for precise plot representation and interactive mapping.',
      technicalDetails: [
        'GeoJSON boundary encoding with coordinate precision',
        'Vector tiles for efficient rendering at multiple zoom levels',
        'Canvas-based overlay for dynamic plot state visualization',
        'Spatial indexing (R-tree) for proximity queries'
      ],
      accent: '#3EE6B0'
    },
    {
      icon: <ShieldCheck className="w-7 h-7" strokeWidth={1.5} />,
      title: 'Visit Verification Pipeline',
      description: 'Multi-factor verification system combining GPS coordinates, timestamps, photo metadata, and behavioral patterns.',
      technicalDetails: [
        'GPS accuracy thresholds with configurable geofencing',
        'EXIF metadata extraction from visit photos',
        'Anomaly detection: impossible travel times, duplicate locations',
        'Confidence scoring algorithm for verification reliability'
      ],
      accent: '#FFB703'
    },
    {
      icon: <BarChart3 className="w-7 h-7" strokeWidth={1.5} />,
      title: 'Analytics Framework Direction',
      description: 'Event-driven analytics pipeline with aggregation layers for real-time dashboards and historical trend analysis.',
      technicalDetails: [
        'Event stream processing for real-time metrics',
        'Time-series aggregation with configurable granularity',
        'Dimensional modeling: facts (visits, sales) + dimensions (time, agent, plot)',
        'Materialized views for complex query optimization'
      ],
      accent: '#6B7C85'
    }
  ];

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
            <Database className="w-6 h-6 text-[#0B1F2A]" />
            <h2 className="text-3xl text-[#0B1F2A]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Data & Map Intelligence
            </h2>
          </div>
          <p className="text-[#6B7C85] text-lg max-w-3xl">
            Conceptual overview of how PlotSync structures, processes, and visualizes spatial and transactional data.
          </p>
        </motion.div>

        {/* Concepts Grid */}
        <div className="space-y-8">
          {concepts.map((concept, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gradient-to-br from-[#F4F7F8] to-white rounded-xl p-8 border border-gray-200"
            >
              <div className="flex items-start gap-6">
                {/* Icon */}
                <div
                  className="w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ 
                    backgroundColor: `${concept.accent}15`,
                    border: `2px solid ${concept.accent}30`
                  }}
                >
                  <div style={{ color: concept.accent }}>
                    {concept.icon}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-xl mb-3 text-[#0B1F2A]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    {concept.title}
                  </h3>

                  <p className="text-[#6B7C85] mb-4 leading-relaxed">
                    {concept.description}
                  </p>

                  {/* Technical Details */}
                  <div className="bg-white rounded-lg p-4 border border-gray-200">
                    <h4 className="text-sm font-medium text-[#0B1F2A] mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      Technical Implementation
                    </h4>
                    <ul className="space-y-2">
                      {concept.technicalDetails.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-[#6B7C85]">
                          <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: concept.accent }} />
                          <span className="font-mono text-xs leading-relaxed">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Design Philosophy Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 bg-[#0B1F2A] rounded-xl p-6 border border-[#00B4D8]/20"
        >
          <h4 className="text-white font-medium mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Design Philosophy
          </h4>
          <p className="text-white/70 text-sm leading-relaxed mb-4">
            Our data architecture prioritizes consistency, auditability, and performance. Every design decision reflects real-world operational constraints in plot sales: unreliable connectivity, complex transaction states, and the need for spatial precision.
          </p>
          <p className="text-white/50 text-xs italic">
            "Data models should reflect business reality, not force business to adapt to technical limitations."
          </p>
        </motion.div>
      </div>
    </section>
  );
}

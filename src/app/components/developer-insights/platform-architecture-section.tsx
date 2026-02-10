import { motion } from 'motion/react';
import { Smartphone, Map, Database, Monitor, Webhook, Layers } from 'lucide-react';

interface ArchitectureLayer {
  id: string;
  icon: React.ReactNode;
  name: string;
  description: string;
  technologies: string[];
  status: 'Live' | 'Beta' | 'Planned';
  accent: string;
}

export function PlatformArchitectureSection() {
  const layers: ArchitectureLayer[] = [
    {
      id: 'mobile',
      icon: <Smartphone className="w-8 h-8" strokeWidth={1.5} />,
      name: 'Field Sales Mobile App',
      description: 'React Native application for field agents with offline-first architecture, geolocation services, and real-time sync capabilities.',
      technologies: ['React Native', 'Redux', 'Geolocation API', 'SQLite'],
      status: 'Live',
      accent: '#3EE6B0'
    },
    {
      id: 'map',
      icon: <Map className="w-8 h-8" strokeWidth={1.5} />,
      name: 'Map Intelligence Engine',
      description: 'Spatial data processing layer built on vector tile rendering, custom plot boundary algorithms, and visual state management.',
      technologies: ['Mapbox GL', 'GeoJSON', 'Turf.js', 'Canvas API'],
      status: 'Live',
      accent: '#00B4D8'
    },
    {
      id: 'data',
      icon: <Database className="w-8 h-8" strokeWidth={1.5} />,
      name: 'Inventory Data Layer',
      description: 'Normalized relational database design with plot-centric schema, transaction history, and real-time availability state machine.',
      technologies: ['PostgreSQL', 'Redis Cache', 'Event Sourcing', 'GraphQL'],
      status: 'Live',
      accent: '#FFB703'
    },
    {
      id: 'admin',
      icon: <Monitor className="w-8 h-8" strokeWidth={1.5} />,
      name: 'Admin Desktop Portal',
      description: 'React-based dashboard with server-side rendering, advanced analytics visualization, and bulk operation handling.',
      technologies: ['React', 'Next.js', 'Recharts', 'Tailwind CSS'],
      status: 'Beta',
      accent: '#0B1F2A'
    },
    {
      id: 'api',
      icon: <Webhook className="w-8 h-8" strokeWidth={1.5} />,
      name: 'Future API Layer',
      description: 'RESTful and GraphQL endpoints for third-party integrations, webhook system, and developer authentication infrastructure.',
      technologies: ['Node.js', 'Express', 'OAuth 2.0', 'OpenAPI Spec'],
      status: 'Planned',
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
            <Layers className="w-6 h-6 text-[#0B1F2A]" />
            <h2 className="text-3xl text-[#0B1F2A]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Platform Architecture Overview
            </h2>
          </div>
          <p className="text-[#6B7C85] text-lg max-w-3xl">
            PlotSync is built as a multi-layer system where each component handles specific domain concerns while maintaining clear interfaces for communication.
          </p>
        </motion.div>

        {/* Architecture Diagram */}
        <div className="space-y-6 mb-12">
          {layers.map((layer, index) => (
            <motion.div
              key={layer.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              <div className="flex gap-6 items-start bg-gradient-to-r from-[#F4F7F8] to-white rounded-xl p-6 border border-gray-200 hover:border-[#00B4D8]/30 transition-all duration-300">
                {/* Icon & Connector */}
                <div className="flex flex-col items-center flex-shrink-0">
                  <div
                    className="w-16 h-16 rounded-xl flex items-center justify-center border-2"
                    style={{ 
                      borderColor: layer.accent,
                      backgroundColor: `${layer.accent}10`
                    }}
                  >
                    <div style={{ color: layer.accent }}>
                      {layer.icon}
                    </div>
                  </div>
                  {index < layers.length - 1 && (
                    <div className="w-0.5 h-12 mt-4" style={{ backgroundColor: `${layer.accent}30` }} />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl text-[#0B1F2A]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      {layer.name}
                    </h3>
                    <span
                      className="px-3 py-1 rounded-full text-xs font-medium"
                      style={{
                        backgroundColor: `${layer.accent}15`,
                        color: layer.accent
                      }}
                    >
                      {layer.status}
                    </span>
                  </div>

                  <p className="text-[#6B7C85] mb-4 leading-relaxed">
                    {layer.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {layer.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-white rounded-md text-sm text-[#6B7C85] border border-gray-200 font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* System Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-[#0B1F2A] rounded-xl p-6 border border-[#00B4D8]/20"
        >
          <h4 className="text-white font-medium mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Architecture Principles
          </h4>
          <ul className="text-white/70 text-sm space-y-2">
            <li className="flex items-start gap-2">
              <span className="text-[#3EE6B0] mt-1">•</span>
              <span>Separation of concerns: Each layer has a single, well-defined responsibility</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#3EE6B0] mt-1">•</span>
              <span>Data consistency: Event-driven architecture ensures state synchronization across layers</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#3EE6B0] mt-1">•</span>
              <span>Scalability first: Designed for horizontal scaling with stateless service patterns</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#3EE6B0] mt-1">•</span>
              <span>Developer experience: Clear interfaces, comprehensive documentation, predictable behavior</span>
            </li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

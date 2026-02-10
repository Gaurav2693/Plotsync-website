import { Brain, MessageSquareText, Map, Plug, Code, Sparkles } from 'lucide-react';

const roadmapData = [
  {
    icon: Brain,
    title: "AI Demand Prediction",
    status: "In Development",
    statusColor: "#00b4d8",
    statusBg: "rgba(0,180,216,0.08)",
    description: "Machine learning models that analyze historical sales, market trends, and buyer behavior to predict which plots will sell fastest and at what price points.",
    timeline: "Q3 2026",
    timelineColor: "#00b4d8",
    borderColor: "#00b4d8",
    dotBg: "#00b4d8",
    lineColor: "rgba(0,180,216,0.19)"
  },
  {
    icon: MessageSquareText,
    title: "Automated Sales Insights",
    status: "In Development",
    statusColor: "#3ee6b0",
    statusBg: "rgba(62,230,176,0.08)",
    description: "Natural language insights generated automatically from your sales data: \"Corner plots near the park are selling 40% faster this month\" — delivered proactively.",
    timeline: "Q4 2026",
    timelineColor: "#3ee6b0",
    borderColor: "#3ee6b0",
    dotBg: "#3ee6b0",
    lineColor: "rgba(62,230,176,0.19)"
  },
  {
    icon: Map,
    title: "Geo-Intelligence Analytics",
    status: "Planned",
    statusColor: "#123530",
    statusBg: "#3ee6b0",
    description: "Advanced spatial analytics layer that identifies micro-market patterns, proximity value drivers, and competitive positioning across multiple projects.",
    timeline: "Q1 2027",
    timelineColor: "#ffb703",
    borderColor: "#ffb703",
    dotBg: "#ffb703",
    lineColor: "rgba(255,183,3,0.19)"
  },
  {
    icon: Plug,
    title: "CRM Intelligence Layer",
    status: "Planned",
    statusColor: "#123530",
    statusBg: "#ffb703",
    description: "Deep integration with existing CRMs (Salesforce, HubSpot, Zoho) while adding spatial context and plot-specific intelligence to every customer interaction.",
    timeline: "Q2 2027",
    timelineColor: "#6b7c85",
    borderColor: "#6b7c85",
    dotBg: "#6b7c85",
    lineColor: "rgba(107,124,133,0.19)"
  },
  {
    icon: Code,
    title: "Developer Ecosystem",
    status: "Planned",
    statusColor: "#123530",
    statusBg: "#6b7c85",
    description: "Full API platform with SDKs, webhooks, and marketplace integrations that let developers build custom workflows and extensions on top of PlotSync.",
    timeline: "Q3 2027",
    timelineColor: "#6b7c85",
    borderColor: "#6b7c85",
    dotBg: "#6b7c85",
    lineColor: "rgba(107,124,133,0.19)"
  },
  {
    icon: Sparkles,
    title: "Autonomous Sales WorkDesk",
    status: "Planned",
    statusColor: "#123530",
    statusBg: "#6b7c85",
    description: "AI agents that handle routine tasks: lead qualification, follow-up scheduling, price negotiation support, and document preparation — all context-aware.",
    timeline: "Q4 2027",
    timelineColor: "#6b7c85",
    borderColor: "#6b7c85",
    dotBg: "#6b7c85",
    lineColor: "rgba(107,124,133,0.19)"
  }
];

export function RoadmapItems() {
  return (
    <div className="relative w-full">
      {roadmapData.map((item, index) => {
        const Icon = item.icon;
        const isLast = index === roadmapData.length - 1;
        
        return (
          <div 
            key={index} 
            className="relative pb-12 md:pb-16 lg:pb-20 last:pb-0 w-full"
          >
            {/* Mobile and Desktop Layout */}
            <div className="flex gap-4 md:gap-6">
              {/* Icon Container with connecting line */}
              <div className="flex-shrink-0 w-12 relative">
                {/* Vertical Line */}
                {!isLast && (
                  <div 
                    className="absolute w-0.5 left-[23px] top-16 bottom-0" 
                    style={{ backgroundColor: item.lineColor }}
                  />
                )}
                
                {/* Icon Circle */}
                <div className="bg-white rounded-full w-12 h-12 shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1),0px_2px_4px_0px_rgba(0,0,0,0.1)] relative">
                  <div 
                    className="absolute border-2 border-solid rounded-full w-12 h-12"
                    style={{ borderColor: item.borderColor, backgroundColor: 'rgba(255,255,255,0)' }}
                  />
                  <div className="absolute left-3 top-3 w-6 h-6 flex items-center justify-center">
                    <Icon 
                      className="w-6 h-6" 
                      style={{ stroke: item.borderColor }}
                      strokeWidth={1.5}
                    />
                  </div>
                </div>
              </div>
              
              {/* Content Container */}
              <div className="flex-1 min-w-0">
                {/* Title and Status */}
                <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-3">
                  <h3 className="font-['Montserrat:Medium',sans-serif] font-medium leading-tight text-lg md:text-xl text-white">
                    {item.title}
                  </h3>
                  <div 
                    className="h-6 rounded-full px-3 py-1 flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: item.statusBg }}
                  >
                    <p 
                      className="font-['Inter:Medium',sans-serif] font-medium leading-4 text-xs"
                      style={{ color: item.statusColor }}
                    >
                      {item.status}
                    </p>
                  </div>
                </div>
                
                {/* Description */}
                <p className="font-['Inter:Regular',sans-serif] font-normal leading-relaxed text-[#6b7c85] text-sm md:text-base mb-3">
                  {item.description}
                </p>
                
                {/* Timeline */}
                <div className="flex items-center gap-2">
                  <div 
                    className="rounded-full w-1.5 h-1.5" 
                    style={{ backgroundColor: item.dotBg }}
                  />
                  <p 
                    className="font-['Inter:Regular',sans-serif] font-normal leading-5 text-sm"
                    style={{ color: item.timelineColor }}
                  >
                    {item.timeline}
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
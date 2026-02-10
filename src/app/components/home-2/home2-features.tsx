import { Heading, Paragraph, Badge, FeatureCard, SectionContainer } from './ui-library';
import { Cpu, TrendingUp, Globe, Database, Layers, Workflow } from 'lucide-react';

export function Home2Features() {
  return (
    <SectionContainer background="dark" className="!pt-32">
      {/* Section Header */}
      <div className="flex flex-col items-center gap-6 mb-16">
        <Badge variant="roadmap">Product Roadmap</Badge>
        
        <Heading level={2} color="white" className="text-center max-w-[835px]">
          Building the Operating System for Plotted Developments
        </Heading>

        <Paragraph size="large" color="gray" className="text-center max-w-[760px]">
          PlotSync AI is more than a product — it's a platform vision. We're building the intelligence layer that sits between your data and your decisions, continuously learning and evolving.
        </Paragraph>
      </div>

      {/* Feature Cards */}
      <div className="flex flex-col gap-0 mt-16">
        <FeatureCard
          icon={<Cpu className="w-6 h-6 text-[#00B4D8]" strokeWidth={1.5} />}
          iconColor="cyan"
          title="AI Demand Prediction"
          badge={<Badge variant="development">In Development</Badge>}
          description="Machine learning models that analyze historical sales, market trends, and buyer behavior to predict which plots will sell fastest and at what price points."
          timeline="Q3 2026"
          timelineColor="cyan"
          connectorColor="cyan"
        />

        <FeatureCard
          icon={<TrendingUp className="w-6 h-6 text-[#3EE6B0]" strokeWidth={1.5} />}
          iconColor="mint"
          title="Automated Sales Insights"
          badge={<Badge variant="development">In Development</Badge>}
          description={`Natural language insights generated automatically from your sales data: "Corner plots near the park are selling 40% faster this month" — delivered proactively.`}
          timeline="Q4 2026"
          timelineColor="mint"
          connectorColor="mint"
        />

        <FeatureCard
          icon={<Globe className="w-6 h-6 text-[#FFB703]" strokeWidth={1.5} />}
          iconColor="amber"
          title="Geo-Intelligence Analytics"
          badge={<Badge variant="planned">Planned</Badge>}
          description="Advanced spatial analytics layer that identifies micro-market patterns, proximity value drivers, and competitive positioning across multiple projects."
          timeline="Q1 2027"
          timelineColor="amber"
          connectorColor="amber"
        />

        <FeatureCard
          icon={<Database className="w-6 h-6 text-[#123530]" strokeWidth={1.5} />}
          iconColor="dark"
          title="CRM Intelligence Layer"
          badge={<Badge variant="planned">Planned</Badge>}
          description="Deep integration with existing CRMs (Salesforce, HubSpot, Zoho) while adding spatial context and plot-specific intelligence to every customer interaction."
          timeline="Q2 2027"
          timelineColor="white"
          connectorColor="dark"
        />

        <FeatureCard
          icon={<Layers className="w-6 h-6 text-[#6B7C85]" strokeWidth={1.5} />}
          iconColor="gray"
          title="Developer Ecosystem"
          badge={<Badge variant="coming">Coming</Badge>}
          description="Open API platform enabling third-party integrations, custom workflow automations, and partner-built extensions on top of PlotSync infrastructure."
          timeline="Q3 2027"
          timelineColor="white"
          connectorColor="gray"
        />

        <FeatureCard
          icon={<Workflow className="w-6 h-6 text-[#00B4D8]" strokeWidth={1.5} />}
          iconColor="cyan"
          title="Autonomous Sales Workflows"
          badge={<Badge variant="coming">Coming</Badge>}
          description="AI agents that handle routine follow-ups, schedule site visits, update lead statuses, and coordinate between field teams and admin dashboards automatically."
          timeline="Q4 2027"
          timelineColor="white"
          connectorColor="cyan"
        />
      </div>
    </SectionContainer>
  );
}

import { Navigation } from '../components/navigation';
import { DevHeroSection } from '../components/developer-insights/dev-hero-section';
import { PlatformArchitectureSection } from '../components/developer-insights/platform-architecture-section';
import { PrototypeCollaborationSection } from '../components/developer-insights/prototype-collaboration-section';
import { DataIntelligenceSection } from '../components/developer-insights/data-intelligence-section';
import { FutureEcosystemSection } from '../components/developer-insights/future-ecosystem-section';
import { DocumentationHubSection } from '../components/developer-insights/documentation-hub-section';
import { Footer } from '../components/footer';
import { SmoothScroll } from '../components/smooth-scroll';
import { Link } from 'react-router';
import { ArrowLeft, Home, Users } from 'lucide-react';
import { motion } from 'motion/react';

function BackToMainNav() {
  return (
    <div className="bg-[#F4F7F8] border-b border-gray-200 py-3 px-6">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link 
            to="/" 
            className="flex items-center gap-2 text-[#0B1F2A] hover:text-[#00B4D8] transition-colors text-sm font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Product Overview</span>
          </Link>

          <span className="text-gray-300">|</span>

          <Link 
            to="/#features" 
            className="flex items-center gap-2 text-[#6B7C85] hover:text-[#00B4D8] transition-colors text-sm"
          >
            <Home className="w-4 h-4" />
            <span>Sales Features</span>
          </Link>

          <Link 
            to="/#cta" 
            className="flex items-center gap-2 text-[#6B7C85] hover:text-[#00B4D8] transition-colors text-sm"
          >
            <Users className="w-4 h-4" />
            <span>Contact / Demo</span>
          </Link>
        </div>

        <div className="text-xs text-[#6B7C85]">
          Developer Platform
        </div>
      </div>
    </div>
  );
}

export function DeveloperInsightsPage() {
  return (
    <div className="min-h-screen bg-white">
      <SmoothScroll />
      <Navigation />
      <BackToMainNav />
      <DevHeroSection />
      <PlatformArchitectureSection />
      <PrototypeCollaborationSection />
      <DataIntelligenceSection />
      <FutureEcosystemSection />
      <DocumentationHubSection />
      <Footer />
    </div>
  );
}
